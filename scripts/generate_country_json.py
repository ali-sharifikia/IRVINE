import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

columns_to_read = ['Safetyreport ID', 'Receive date (the date when the report was received by the FDA)', 'Primary Source Qualification', 'Serious', 'Outcome', 'Patient Age', 'Patient Weight', 'reporttype', 'Patient Sex', 
                  'Reactions', 'Medicinalproduct','Generic Name', 'Drug Characterization', 'Drug Indication', 'Brand Name', 'Dosage Text', 'Dosage', 'Dosage Unit', 'Start Date', 'Start Date Format', 
                   'End Date', 'End Date Format', 'Treatment Duration', 'Primary Source Country', 'Drug Route'] 
dataset = pd.read_csv("backend/input/DOACS_Final_OpenFDA.csv", usecols=columns_to_read)

def has_more_than_two_words(value):
    if isinstance(value, str):
        return len(value.split()) > 2
    return False

dataset['Primary Source Country'] = dataset['Primary Source Country'].apply(lambda x: np.nan if has_more_than_two_words(x) else x)

normal_features = ['Safetyreport ID', 'Primary Source Qualification', 'Serious', 'Outcome', 'Patient Age', 'Patient Weight', 'Patient Sex', 'reporttype']      
pipe_separated_features = ['Reactions', 'Generic Name', 'Drug Characterization', 'Drug Indication', 'Brand Name', 'Dosage Text', 'Dosage', 'Dosage Unit', 'Start Date', 'Start Date Format', 'End Date', 'End Date Format', 'Treatment Duration', 'Drug Route'] 

dataset['Medicinalproduct'] = dataset['Medicinalproduct'].astype(str)
dataset[pipe_separated_features] = dataset[pipe_separated_features].astype(str)
dataset[normal_features] = dataset[normal_features].astype(str)

# Function to count total and missing data for features with items separated by "|"
def count_items_and_missing(row, feature):
    items = row[feature].split('|')
    reference_length = len(row['Medicinalproduct'].split('|'))
    total_count = len([i for i in items if i.strip()])
    missing_count = len([i for i in items if not i.strip()])
    return total_count, min(missing_count, reference_length)

# Function to count total and missing data for normal features
def count_normal_data(series):
    total_count = series.apply(lambda x: 1 if pd.notna(x) and x != '' else 0).sum()
    missing_count = series.apply(lambda x: 1 if pd.isna(x) or x == '' else 0).sum()
    return total_count, missing_count

# Initialize a results dictionary
results = {'Country': [], 'Total Data': [], 'Missing Data': []}

# Process each country
countries = dataset['Primary Source Country'].unique()
for country in countries:
    # Filter the DataFrame for the current country
    country_data = dataset[dataset['Primary Source Country'] == country]
    
    if country_data.empty:
        continue
    
    # Initialize counters
    total_data = 0
    missing_data = 0
    
    # Process pipe-separated features
    for index, row in country_data.iterrows():
        reference_length = len(row['Medicinalproduct'].split('|'))
        total_data += reference_length * len(pipe_separated_features)
        for feature in pipe_separated_features:
            total, missing = count_items_and_missing(row, feature)
            total_data += total
            missing_data += missing
    
    # Process normal features
    for feature in normal_features:
        total, missing = count_normal_data(country_data[feature])
        total_data += total
        missing_data += missing
    
    # Append results
    results['Country'].append(country)
    results['Total Data'].append(total_data)
    results['Missing Data'].append(missing_data)

# Create a summary DataFrame
summary_df = pd.DataFrame(results)

summary_df["Missing_percentage"] = (summary_df["Missing Data"] * 100) / summary_df["Total Data"]

summary_df.rename(columns={'Total Data': 'Total_contribution', 'Missing Data': 'Missing_value_count'}, inplace= True)

summary_df.index = summary_df["Country"]

print("The script has been run completely")

summary_df.to_json("backend/data/Missing_rate_country.json")