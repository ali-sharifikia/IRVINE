import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import re
from collections import defaultdict
import json
from collections import defaultdict

country_dict = {
    'AF': 'Afghanistan',
    'AX': 'Aland Islands',
    'AL': 'Albania',
    'DZ': 'Algeria',
    'AS': 'American Samoa',
    'AD': 'Andorra',
    'AO': 'Angola',
    'AI': 'Anguilla',
    'AQ': 'Antarctica',
    'AG': 'Antigua and Barbuda',
    'AR': 'Argentina',
    'AM': 'Armenia',
    'AW': 'Aruba',
    'AU': 'Australia',
    'AT': 'Austria',
    'AZ': 'Azerbaijan',
    'BS': 'Bahamas',
    'BH': 'Bahrain',
    'BD': 'Bangladesh',
    'BB': 'Barbados',
    'BY': 'Belarus',
    'BE': 'Belgium',
    'BZ': 'Belize',
    'BJ': 'Benin',
    'BM': 'Bermuda',
    'BT': 'Bhutan',
    'BO': 'Bolivia',
    'BQ': 'Bonaire, Sint Eustatius and Saba',
    'BA': 'Bosnia and Herzegovina',
    'BW': 'Botswana',
    'BV': 'Bouvet Island',
    'BR': 'Brazil',
    'IO': 'British Indian Ocean Territory',
    'BN': 'Brunei Darussalam',
    'BG': 'Bulgaria',
    'BF': 'Burkina Faso',
    'BI': 'Burundi',
    'CV': 'Cabo Verde',
    'KH': 'Cambodia',
    'CM': 'Cameroon',
    'CA': 'Canada',
    'KY': 'Cayman Islands',
    'CF': 'Central African Republic',
    'TD': 'Chad',
    'CL': 'Chile',
    'CN': 'China',
    'CX': 'Christmas Island',
    'CC': 'Cocos (Keeling) Islands',
    'CO': 'Colombia',
    'KM': 'Comoros',
    'CG': 'Congo',
    'CD': 'Congo, Democratic Republic of the',
    'CK': 'Cook Islands',
    'CR': 'Costa Rica',
    'CI': 'Cote d\'Ivoire',
    'HR': 'Croatia',
    'CU': 'Cuba',
    'CW': 'Curacao',
    'CY': 'Cyprus',
    'CZ': 'Czech Republic',
    'DK': 'Denmark',
    'DJ': 'Djibouti',
    'DM': 'Dominica',
    'DO': 'Dominican Republic',
    'EC': 'Ecuador',
    'EG': 'Egypt',
    'SV': 'El Salvador',
    'GQ': 'Equatorial Guinea',
    'ER': 'Eritrea',
    'EE': 'Estonia',
    'ET': 'Ethiopia',
    'FK': 'Falkland Islands (Malvinas)',
    'FO': 'Faroe Islands',
    'FJ': 'Fiji',
    'FI': 'Finland',
    'FR': 'France',
    'GF': 'French Guiana',
    'PF': 'French Polynesia',
    'TF': 'French Southern Territories',
    'GA': 'Gabon',
    'GM': 'Gambia',
    'GE': 'Georgia',
    'DE': 'Germany',
    'GH': 'Ghana',
    'GI': 'Gibraltar',
    'GR': 'Greece',
    'GL': 'Greenland',
    'GD': 'Grenada',
    'GP': 'Guadeloupe',
    'GU': 'Guam',
    'GT': 'Guatemala',
    'GG': 'Guernsey',
    'GN': 'Guinea',
    'GW': 'Guinea-Bissau',
    'GY': 'Guyana',
    'HT': 'Haiti',
    'HM': 'Heard Island and McDonald Islands',
    'VA': 'Holy See',
    'HN': 'Honduras',
    'HK': 'Hong Kong',
    'HU': 'Hungary',
    'IS': 'Iceland',
    'IN': 'India',
    'ID': 'Indonesia',
    'IR': 'Iran, Islamic Republic of',
    'IQ': 'Iraq',
    'IE': 'Ireland',
    'IM': 'Isle of Man',
    'IL': 'Israel',
    'IT': 'Italy',
    'JM': 'Jamaica',
    'JP': 'Japan',
    'JE': 'Jersey',
    'JO': 'Jordan',
    'KZ': 'Kazakhstan',
    'KE': 'Kenya',
    'KI': 'Kiribati',
    'KP': 'Korea, Democratic People\'s Republic of',
    'KR': 'South Korea',
    'KW': 'Kuwait',
    'KG': 'Kyrgyzstan',
    'LA': 'Lao People\'s Democratic Republic',
    'LV': 'Latvia',
    'LB': 'Lebanon',
    'LS': 'Lesotho',
    'LR': 'Liberia',
    'LY': 'Libya',
    'LI': 'Liechtenstein',
    'LT': 'Lithuania',
    'LU': 'Luxembourg',
    'MO': 'Macao',
    'MG': 'Madagascar',
    'MW': 'Malawi',
    'MY': 'Malaysia',
    'MV': 'Maldives',
    'ML': 'Mali',
    'MT': 'Malta',
    'MH': 'Marshall Islands',
    'MQ': 'Martinique',
    'MR': 'Mauritania',
    'MU': 'Mauritius',
    'YT': 'Mayotte',
    'MX': 'Mexico',
    'FM': 'Micronesia, Federated States of',
    'MD': 'Moldova, Republic of',
    'MC': 'Monaco',
    'MN': 'Mongolia',
    'ME': 'Montenegro',
    'MS': 'Montserrat',
    'MA': 'Morocco',
    'MZ': 'Mozambique',
    'MM': 'Myanmar',
    'NA': 'Namibia',
    'NR': 'Nauru',
    'NP': 'Nepal',
    'NL': 'Netherlands',
    'NC': 'New Caledonia',
    'NZ': 'New Zealand',
    'NI': 'Nicaragua',
    'NE': 'Niger',
    'NG': 'Nigeria',
    'NU': 'Niue',
    'NF': 'Norfolk Island',
    'MK': 'North Macedonia',
    'MP': 'Northern Mariana Islands',
    'NO': 'Norway',
    'OM': 'Oman',
    'PK': 'Pakistan',
    'PW': 'Palau',
    'PS': 'Palestine, State of',
    'PA': 'Panama',
    'PG': 'Papua New Guinea',
    'PY': 'Paraguay',
    'PE': 'Peru',
    'PH': 'Philippines',
    'PN': 'Pitcairn',
    'PL': 'Poland',
    'PT': 'Portugal',
    'PR': 'Puerto Rico',
    'QA': 'Qatar',
    'RE': 'Reunion',
    'RO': 'Romania',
    'RU': 'Russia',
    'RW': 'Rwanda',
    'BL': 'Saint Barthelemy',
    'SH': 'Saint Helena, Ascension and Tristan da Cunha',
    'KN': 'Saint Kitts and Nevis',
    'LC': 'Saint Lucia',
    'MF': 'Saint Martin (French part)',
    'PM': 'Saint Pierre and Miquelon',
    'VC': 'Saint Vincent and the Grenadines',
    'WS': 'Samoa',
    'SM': 'San Marino',
    'ST': 'Sao Tome and Principe',
    'SA': 'Saudi Arabia',
    'SN': 'Senegal',
    'RS': 'Serbia',
    'SC': 'Seychelles',
    'SL': 'Sierra Leone',
    'SG': 'Singapore',
    'SX': 'Sint Maarten (Dutch part)',
    'SK': 'Slovakia',
    'SI': 'Slovenia',
    'SB': 'Solomon Islands',
    'SO': 'Somalia',
    'ZA': 'South Africa',
    'GS': 'South Georgia and the South Sandwich Islands',
    'SS': 'South Sudan',
    'ES': 'Spain',
    'LK': 'Sri Lanka',
    'SD': 'Sudan',
    'SR': 'Suriname',
    'SJ': 'Svalbard and Jan Mayen',
    'SE': 'Sweden',
    'CH': 'Switzerland',
    'SY': 'Syrian Arab Republic',
    'TW': 'Taiwan',
    'TJ': 'Tajikistan',
    'TZ': 'Tanzania, United Republic of',
    'TH': 'Thailand',
    'TL': 'Timor-Leste',
    'TG': 'Togo',
    'TK': 'Tokelau',
    'TO': 'Tonga',
    'TT': 'Trinidad and Tobago',
    'TN': 'Tunisia',
    'TR': 'Turkey',
    'TM': 'Turkmenistan',
    'TC': 'Turks and Caicos Islands',
    'TV': 'Tuvalu',
    'UG': 'Uganda',
    'UA': 'Ukraine',
    'AE': 'United Arab Emirates',
    'GB': 'United Kingdom',
    'US': 'USA',
    'UM': 'United States Minor Outlying Islands',
    'UY': 'Uruguay',
    'UZ': 'Uzbekistan',
    'VU': 'Vanuatu',
    'VE': 'Venezuela, Bolivarian Republic of',
    'VN': 'Vietnam',
    'VG': 'Virgin Islands, British',
    'VI': 'Virgin Islands, U.S.',
    'WF': 'Wallis and Futuna',
    'EH': 'Western Sahara',
    'YE': 'Yemen',
    'ZM': 'Zambia',
    'ZW': 'Zimbabwe'
}


columns_to_read = ['Safetyreport ID', 'Receive date (the date when the report was received by the FDA)', 'Primary Source Qualification', 'Serious', 'Outcome', 'Patient Age', 'Patient Weight', 'Patient Sex', 
                  'Reactions', 'Medicinalproduct','Generic Name', 'Drug Characterization', 'Drug Indication', 'Brand Name', 'Dosage Text', 'Dosage', 'Dosage Unit', 'Start Date', 'Start Date Format', 
                   'End Date', 'End Date Format', 'Treatment Duration', 'Primary Source Country', 'reporttype', 'Drug Route']    
dataset = pd.read_csv("backend/input/DOACS_Final_OpenFDA.csv", usecols=columns_to_read)

# Load selected countries
with open("backend/data/selected_countries.json", "r") as f:
    filter_data = json.load(f)
selected_names = filter_data.get("countries", [])

# Reverse the country_dict to map full names → ISO codes
name_to_code = {v: k for k, v in country_dict.items()}

# Convert names to ISO codes and apply filter
selected_codes = [name_to_code[name] for name in selected_names if name in name_to_code]
dataset = dataset[dataset["Primary Source Country"].isin(selected_codes)]

def has_more_than_two_words(value):
    if isinstance(value, str):
        return len(value.strip().split()) > 2
    return False

def remove_strings_keep_numerics(value):
    if isinstance(value, str):
        if value == "1" or value == "2" or value == "3" or value =="4":
            return False
        else:
            return True
    return False

dataset['Primary Source Country'] = dataset['Primary Source Country'].apply(lambda x: np.nan if has_more_than_two_words(x) else x) 
dataset['reporttype'] = dataset['reporttype'].apply(lambda x: np.nan if remove_strings_keep_numerics(x) else x)   
dataset['reporttype'] = dataset['reporttype'].astype(float)

def process_item(item):
    if isinstance(item, str) and '|' in item:
        values = item.split('|')
        # Remove empty strings and spaces
        values = [v.strip() for v in values if v.strip()]
        # Check if all elements in values are the same
        if len(set(values)) == 1:
            return try_convert_to_float(values[0])
        else:
            return try_convert_to_float(values[0])  # Return the first value if they are not all the same
    return item

def try_convert_to_float(value):
    try:
        return float(value)
    except ValueError:
        return value

dataset['Serious'] = dataset['Serious'].apply(lambda x: process_item(x))
dataset['Serious'] = dataset['Serious'].astype(float)
dataset['Primary Source Qualification'] = dataset['Primary Source Qualification'].apply(lambda x: process_item(x))
dataset['Primary Source Qualification'] = dataset['Primary Source Qualification'].astype(float)
dataset['Patient Sex'] = dataset['Patient Sex'].apply(lambda x: process_item(x))
dataset['Patient Sex'] = dataset['Patient Sex'].astype(float)
dataset['Patient Age'] = dataset['Patient Age'].apply(lambda x: process_item(x))
dataset['Patient Age'] = dataset['Patient Age'].astype(float)
dataset['Patient Weight'] = dataset['Patient Weight'].apply(lambda x: process_item(x))
dataset['Patient Weight'] = dataset['Patient Weight'].astype(float)

def isOutOfRange(item):
    if item<110:
        return False
    else:
        return True

dataset['Patient Age'] = dataset["Patient Age"].apply(lambda x: np.nan if isOutOfRange(x) else x)
dataset['Patient Sex'] = dataset['Patient Sex'].apply(lambda x: np.nan if x == 0 else x)

normal_features = ['Primary Source Qualification', 'Primary Source Country','Serious', 'reporttype', 'Patient Age', 'Patient Weight', 'Patient Sex']      
pipe_separated_features = ['Reactions', 'Generic Name',  'Outcome', 'Drug Characterization', 'Drug Indication', 'Brand Name', 'Dosage Text', 'Dosage', 'Dosage Unit', 'Start Date', 'Start Date Format', 'End Date', 'End Date Format', 'Treatment Duration', 'Drug Route']  

result_df = []
total_records = len(dataset)

missing_masks = {feature: dataset[feature].isna() for feature in normal_features}

# Global distributions
for feature in normal_features:
    feature_missing = missing_masks[feature]
    
    age_dist = dataset[feature_missing]['Patient Age'].value_counts().to_dict()
    seriousness_dist = dataset[feature_missing]['Serious'].value_counts().to_dict()
    sex_dist = dataset[feature_missing]['Patient Sex'].value_counts().to_dict()
    
    result_df.append({
        "Feature": feature,
        "Country": "Overall",
        "Total Values": total_records,
        "Total Missing Values": feature_missing.sum(),
        "Total Missing Percentage": (feature_missing.sum() / total_records) * 100,
        "Class Type": "Overall",
        "Class Value": "All",
        "Missing Values in Class": feature_missing.sum(),
        "Total Values in Class": total_records,
        "Missing Percentage in Class": (feature_missing.sum() / total_records) * 100,
        "Age Distribution": age_dist,
        "Seriousness Distribution": seriousness_dist,
        "Sex Distribution": sex_dist
    })

# Category & Country Groupings
group_columns = ["Primary Source Country", "Primary Source Qualification", "Serious", "reporttype"]

# Precompute all combinations once
grouped = dataset.groupby(group_columns)

# Loop over features
for feature in normal_features:
    feature_missing = missing_masks[feature]
    
    # Distribution over categories (ignoring country)
    for cat in ["Primary Source Qualification", "Serious", "reporttype"]:
        for cat_value, class_data in dataset.groupby(cat):
            total_class = len(class_data)
            class_missing = class_data[feature].isna()
            
            missing_count = class_missing.sum()
            if missing_count == 0:
                continue

            class_data_missing = class_data[class_missing]
            age_dist = class_data_missing['Patient Age'].value_counts().to_dict()
            seriousness_dist = class_data_missing['Serious'].value_counts().to_dict()
            sex_dist = class_data_missing['Patient Sex'].value_counts().to_dict()
            
            result_df.append({
                "Feature": feature,
                "Country": "Overall",
                "Total Values": total_records,
                "Total Missing Values": feature_missing.sum(),
                "Total Missing Percentage": (feature_missing.sum() / total_records) * 100,
                "Class Type": cat,
                "Class Value": cat_value,
                "Missing Values in Class": missing_count,
                "Total Values in Class": total_class,
                "Missing Percentage in Class": (missing_count / total_class) * 100,
                "Age Distribution": age_dist,
                "Seriousness Distribution": seriousness_dist,
                "Sex Distribution": sex_dist
            })

    # Country-wise grouping
    for country, country_data in dataset.groupby("Primary Source Country"):
        country_total = len(country_data)
        country_missing = country_data[feature].isna()
        
        # Add country overall
        missing_count = country_missing.sum()
        age_dist = country_data[country_missing]['Patient Age'].value_counts().to_dict()
        seriousness_dist = country_data[country_missing]['Serious'].value_counts().to_dict()
        sex_dist = country_data[country_missing]['Patient Sex'].value_counts().to_dict()

        result_df.append({
            "Feature": feature,
            "Country": country,
            "Total Values": country_total,
            "Total Missing Values": missing_count,
            "Total Missing Percentage": (missing_count / country_total) * 100,
            "Class Type": "Overall",
            "Class Value": "All",
            "Missing Values in Class": missing_count,
            "Total Values in Class": country_total,
            "Missing Percentage in Class": (missing_count / country_total) * 100,
            "Age Distribution": age_dist,
            "Seriousness Distribution": seriousness_dist,
            "Sex Distribution": sex_dist
        })

        # Now sub-group by each category within the country
        for cat in ["Primary Source Qualification", "Serious", "reporttype"]:
            for cat_value, class_data in country_data.groupby(cat):
                total_class = len(class_data)
                class_missing = class_data[feature].isna()
                missing_count = class_missing.sum()
                
                if missing_count == 0:
                    continue

                class_data_missing = class_data[class_missing]
                age_dist = class_data_missing['Patient Age'].value_counts().to_dict()
                seriousness_dist = class_data_missing['Serious'].value_counts().to_dict()
                sex_dist = class_data_missing['Patient Sex'].value_counts().to_dict()

                result_df.append({
                    "Feature": feature,
                    "Country": country,
                    "Total Values": country_total,
                    "Total Missing Values": country_missing.sum(),
                    "Total Missing Percentage": (country_missing.sum() / country_total) * 100,
                    "Class Type": cat,
                    "Class Value": cat_value,
                    "Missing Values in Class": missing_count,
                    "Total Values in Class": total_class,
                    "Missing Percentage in Class": (missing_count / total_class) * 100,
                    "Age Distribution": age_dist,
                    "Seriousness Distribution": seriousness_dist,
                    "Sex Distribution": sex_dist
                })

result_df = pd.DataFrame(result_df)

# Preprocess and cache all split features
def preprocess_split_features(df, features):
    return {feat: df[feat].astype(str).str.split('|') for feat in features}

# Compute adjusted missing values
def compute_adjusted_missing(parsed_feature, parsed_reference):
    feature_len = parsed_feature.str.len()
    reference_len = parsed_reference.str.len()
    missing_counts = parsed_feature.apply(lambda lst: lst.count(''))
    adjusted = reference_len - (feature_len - missing_counts)
    return adjusted.clip(lower=0)

# Group-wise distribution
def groupwise_missing_distribution(df, adjusted_missing, group_col):
    df_temp = df.copy()
    df_temp['missing'] = adjusted_missing
    return df_temp.groupby(group_col)['missing'].sum().to_dict()

# Main aggregation logic
def analyze_missing_distributions(df, pipe_separated_features, reference_feature):
    result_sp_df = []
    parsed = preprocess_split_features(df, pipe_separated_features + [reference_feature])
    ref_split = parsed[reference_feature]
    total_ref_count = ref_split.str.len().sum()

    def compute_distributions(subset, sp_feature):
        parsed_sp = parsed[sp_feature].loc[subset.index]
        parsed_ref = ref_split.loc[subset.index]
        adjusted_missing = compute_adjusted_missing(parsed_sp, parsed_ref)
        total_miss = adjusted_missing.sum()
        total_vals = parsed_ref.str.len().sum()

        age_dist = groupwise_missing_distribution(subset, adjusted_missing, "Patient Age")
        sex_dist = groupwise_missing_distribution(subset, adjusted_missing, "Patient Sex")
        serious_dist = groupwise_missing_distribution(subset, adjusted_missing, "Serious")

        return total_miss, total_vals, age_dist, sex_dist, serious_dist

    for sp_feature in pipe_separated_features:
        # Overall (no class/category/country filter)
        total_miss, _, age_dist, sex_dist, serious_dist = compute_distributions(df, sp_feature)
        result_sp_df.append({
            "Feature": sp_feature,
            "Country": "Overall",
            "Total Values": total_ref_count,
            "Total Missing Values": total_miss,
            "Total Missing Percentage": (total_miss / total_ref_count) * 100,
            "Class Type": "Overall",
            "Class Value": "All",
            "Missing Values in Class": total_miss,
            "Total Values in Class": total_ref_count,
            "Missing Percentage in Class": (total_miss / total_ref_count) * 100,
            "Age Distribution": age_dist,
            "Seriousness Distribution": serious_dist,
            "Sex Distribution": sex_dist
        })

        for category in ["Primary Source Qualification", "Serious", "reporttype"]:
            for cat_value in df[category].dropna().unique():
                subset = df[df[category] == cat_value]
                total_miss, total_vals, age_dist, sex_dist, serious_dist = compute_distributions(subset, sp_feature)
                result_sp_df.append({
                    "Feature": sp_feature,
                    "Country": "Overall",
                    "Total Values": total_ref_count,
                    "Total Missing Values": total_miss,
                    "Total Missing Percentage": (total_miss / total_ref_count) * 100,
                    "Class Type": category,
                    "Class Value": cat_value,
                    "Missing Values in Class": total_miss,
                    "Total Values in Class": total_vals,
                    "Missing Percentage in Class": (total_miss / total_vals) * 100 if total_vals > 0 else 0,
                    "Age Distribution": age_dist,
                    "Seriousness Distribution": serious_dist,
                    "Sex Distribution": sex_dist
                })

        for country in df["Primary Source Country"].dropna().unique():
            country_subset = df[df["Primary Source Country"] == country]
            parsed_ref_country = ref_split.loc[country_subset.index]
            ref_count_country = parsed_ref_country.str.len().sum()

            # Overall per country
            total_miss, _, age_dist, sex_dist, serious_dist = compute_distributions(country_subset, sp_feature)
            result_sp_df.append({
                "Feature": sp_feature,
                "Country": country,
                "Total Values": ref_count_country,
                "Total Missing Values": total_miss,
                "Total Missing Percentage": (total_miss / ref_count_country) * 100 if ref_count_country > 0 else 0,
                "Class Type": "Overall",
                "Class Value": "All",
                "Missing Values in Class": total_miss,
                "Total Values in Class": ref_count_country,
                "Missing Percentage in Class": (total_miss / ref_count_country) * 100 if ref_count_country > 0 else 0,
                "Age Distribution": age_dist,
                "Seriousness Distribution": serious_dist,
                "Sex Distribution": sex_dist
            })

            for category in ["Primary Source Qualification", "Serious", "reporttype"]:
                for cat_value in country_subset[category].dropna().unique():
                    subset = country_subset[country_subset[category] == cat_value]
                    total_miss, total_vals, age_dist, sex_dist, serious_dist = compute_distributions(subset, sp_feature)
                    result_sp_df.append({
                        "Feature": sp_feature,
                        "Country": country,
                        "Total Values": ref_count_country,
                        "Total Missing Values": total_miss,
                        "Total Missing Percentage": (total_miss / ref_count_country) * 100 if ref_count_country > 0 else 0,
                        "Class Type": category,
                        "Class Value": cat_value,
                        "Missing Values in Class": total_miss,
                        "Total Values in Class": total_vals,
                        "Missing Percentage in Class": (total_miss / total_vals) * 100 if total_vals > 0 else 0,
                        "Age Distribution": age_dist,
                        "Seriousness Distribution": serious_dist,
                        "Sex Distribution": sex_dist
                    })

    return result_sp_df


result_sp_df = analyze_missing_distributions(dataset, pipe_separated_features, "Medicinalproduct")
result_sp_df = pd.DataFrame(result_sp_df)

final_result_df = pd.concat([result_df, result_sp_df], ignore_index=True)

final_result_df.drop(final_result_df[final_result_df['Feature'] == 'Primary Source Qualification'].index, inplace=True) 
final_result_df.drop(final_result_df[final_result_df['Feature'] == 'Serious'].index, inplace=True)
final_result_df.drop(final_result_df[final_result_df['Feature'] == 'reporttype'].index, inplace=True)

def generate_total_feature_rows_by_country(dataset, normal_features, pipe_separated_features, reference_feature):

    def parse_pipe_field(series):
        return series.fillna("").astype(str).apply(lambda x: [i for i in x.split('|') if i.strip()])

    parsed_ref = parse_pipe_field(dataset[reference_feature])
    parsed_pipes = {f: parse_pipe_field(dataset[f]) for f in pipe_separated_features}
    ref_lengths = parsed_ref.apply(len)

    def adjusted_pipe_missing(parsed_feature, ref_lengths):
        return [max(ref_len - len(feat), 0) for feat, ref_len in zip(parsed_feature, ref_lengths)]

    def compute_distribution(subset, weights, col):
        dist = defaultdict(int)
        for val, w in zip(subset[col], weights):
            if pd.notna(val):
                dist[str(val)] += w
        return dict(dist)

    results = []
    class_types = ["Overall", "Primary Source Qualification", "Serious", "reporttype"]
    all_countries = ["Overall"] + sorted(dataset["Primary Source Country"].dropna().unique())

    for country in all_countries:
        if country == "Overall":
            country_subset = dataset
            country_ref_lengths = ref_lengths
        else:
            country_subset = dataset[dataset["Primary Source Country"] == country]
            if country_subset.empty:
                continue
            country_ref_lengths = ref_lengths.loc[country_subset.index]

        for class_type in class_types:
            class_values = ["All"] if class_type == "Overall" else country_subset[class_type].dropna().unique()
            for class_value in class_values:
                if class_type == "Overall":
                    subset = country_subset
                else:
                    subset = country_subset[country_subset[class_type] == class_value]

                if subset.empty:
                    continue

                # Compute totals
                n_rows = len(subset)
                total_normal = n_rows * len(normal_features)
                missing_normal = sum(subset[f].isna().sum() for f in normal_features)

                ref_lengths_sub = country_ref_lengths.loc[subset.index]
                total_ref = ref_lengths_sub.sum()
                total_pipe = total_ref * len(pipe_separated_features)

                missing_pipe = 0
                for feat in pipe_separated_features:
                    parsed_feat = parsed_pipes[feat].loc[subset.index]
                    ref_lengths_sub = country_ref_lengths.loc[subset.index]  # already just integers
                    missing_counts = adjusted_pipe_missing(parsed_feat, ref_lengths_sub)
                    missing_pipe += sum(missing_counts)

                total_values = total_normal + total_pipe
                total_missing = missing_normal + missing_pipe

                age_dist = compute_distribution(subset, ref_lengths_sub, "Patient Age")
                sex_dist = compute_distribution(subset, ref_lengths_sub, "Patient Sex")
                serious_dist = compute_distribution(subset, ref_lengths_sub, "Serious")

                results.append({
                    "Feature": "Total",
                    "Country": country,
                    "Total Values": total_values,
                    "Total Missing Values": total_missing,
                    "Total Missing Percentage": (total_missing / total_values) * 100 if total_values > 0 else 0,
                    "Class Type": class_type,
                    "Class Value": class_value,
                    "Missing Values in Class": total_missing,
                    "Total Values in Class": total_values,
                    "Missing Percentage in Class": (total_missing / total_values) * 100 if total_values > 0 else 0,
                    "Age Distribution": age_dist,
                    "Seriousness Distribution": serious_dist,
                    "Sex Distribution": sex_dist
                })

    return pd.DataFrame(results)

total_feature_df = generate_total_feature_rows_by_country(
    dataset,
    normal_features,
    pipe_separated_features,
    reference_feature="Medicinalproduct"
)

final_result_df = pd.concat([final_result_df, total_feature_df], ignore_index=True)

final_result_df.to_json("backend/data/Main_missing_analysis.json")