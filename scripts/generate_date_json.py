import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import json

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

columns_to_read = ['Safetyreport ID', 'Receive date (the date when the report was received by the FDA)', 'Primary Source Qualification', 'Serious', 'Outcome', 'Patient Age', 'Patient Weight', 'reporttype', 'Patient Sex', 
                  'Reactions', 'Medicinalproduct','Generic Name', 'Drug Characterization', 'Drug Indication', 'Brand Name', 'Dosage Text', 'Dosage', 'Dosage Unit', 'Start Date', 'Start Date Format', 
                   'End Date', 'End Date Format', 'Treatment Duration', 'Primary Source Country', 'Drug Route']    
dataset = pd.read_csv("backend/input/DOACS_Final_OpenFDA.csv", usecols=columns_to_read)

# Load selected countries
with open("backend/data/selected_countries.json", "r") as f:
    filter_data = json.load(f)
selected_names = filter_data.get("countries", [])

name_to_code = {v: k for k, v in country_dict.items()}
selected_codes = [name_to_code[name] for name in selected_names if name in name_to_code]
dataset = dataset[dataset["Primary Source Country"].isin(selected_codes)]

def has_more_than_two_words(value):
    if isinstance(value, str):
        return len(value.split()) > 2
    return False

dataset['Primary Source Country'] = dataset['Primary Source Country'].apply(
    lambda x: np.nan if has_more_than_two_words(x) else x
)

normal_features = ['Primary Source Qualification', 'Serious', 'Outcome', 'Patient Age',
                   'Patient Weight', 'Patient Sex', 'reporttype']
pipe_separated_features = ['Reactions', 'Generic Name', 'Drug Characterization', 'Drug Indication',
                           'Brand Name', 'Dosage Text', 'Dosage', 'Dosage Unit', 'Start Date',
                           'Start Date Format', 'End Date', 'End Date Format', 'Treatment Duration',
                           'Drug Route']

dataset['Medicinalproduct'] = dataset['Medicinalproduct'].astype(str)
dataset[pipe_separated_features] = dataset[pipe_separated_features].astype(str)
dataset[normal_features] = dataset[normal_features].astype(str)

# YearMonth
dataset['YearMonth'] = pd.to_datetime(
    dataset['Receive date (the date when the report was received by the FDA)'],
    format='%Y%m%d'
).dt.to_period('M')
dataset.drop("Receive date (the date when the report was received by the FDA)", axis=1, inplace=True)

# Normalize PSQ to readable labels (OpenFDA codes 1-5 commonly map as below)
psq_map = {
    '1.0': 'Physician',
    '2.0': 'Pharmacist',
    '3.0': 'Other health professional',
    '4.0': 'Lawyer',
    '5.0': 'Consumer/other non health professional'
}
dataset['PSQ_Label'] = dataset['Primary Source Qualification'].astype(str).map(psq_map)
dataset['PSQ_Label'] = dataset['PSQ_Label'].fillna('Unknown')

def ref_len(s):
    if pd.isna(s) or s == '':
        return 0
    return sum(1 for i in str(s).split('|') if i.strip())

def total_and_missing_for_subset(df_subset: pd.DataFrame):
    # --- Normal features ---
    n_rows = len(df_subset)
    total_normal = n_rows * len(normal_features)
    # count missing across normal features
    missing_normal = df_subset[normal_features].isna().sum().sum() + (df_subset[normal_features] == '').sum().sum()

    # --- Pipe-separated features ---
    ref_lengths = df_subset['Medicinalproduct'].fillna("").apply(ref_len)
    total_pipe = ref_lengths.sum() * len(pipe_separated_features)

    missing_pipe = 0
    for feat in pipe_separated_features:
        parsed_counts = df_subset[feat].fillna("").apply(ref_len)
        # if a row has fewer entries than Medicinalproduct count, the shortfall is missing
        # cap at zero
        missing_counts = (ref_lengths - parsed_counts).clip(lower=0)
        missing_pipe += int(missing_counts.sum())

    total_data = int(total_normal + total_pipe)
    missing_data = int(missing_normal + missing_pipe)
    return total_data, missing_data

# Results now include breakdown & category
results = {'Country': [], 'YearMonth': [], 'Breakdown': [], 'Category': [],
           'Total Data': [], 'Missing Data': []}

def append_row(country_code, year_month_str, breakdown, category, total_data, missing_data):
    results['Country'].append(country_code)
    results['YearMonth'].append(year_month_str)
    results['Breakdown'].append(breakdown)
    results['Category'].append(category)
    results['Total Data'].append(total_data)
    results['Missing Data'].append(missing_data)

# --- Per-country + PSQ breakdown ---
for country_code in selected_codes:
    cdf = dataset[dataset['Primary Source Country'] == country_code]
    for ym in cdf['YearMonth'].unique():
        sub = cdf[cdf['YearMonth'] == ym]
        if sub.empty:
            continue

        ym_str = str(ym)

        # 1) TOTAL for this country+month
        tot, miss = total_and_missing_for_subset(sub)
        append_row(country_code, ym_str, 'Total', 'Total', tot, miss)

        # 2) PSQ breakdown rows
        for psq_label, psq_df in sub.groupby('PSQ_Label', dropna=False):
            t2, m2 = total_and_missing_for_subset(psq_df)
            append_row(country_code, ym_str, 'Source Qualification', psq_label, t2, m2)

# --- OVERALL (across selected countries) + PSQ breakdown ---
for ym in dataset['YearMonth'].unique():
    sub = dataset[dataset['YearMonth'] == ym]
    if sub.empty:
        continue

    ym_str = str(ym)

    # Overall total
    tot, miss = total_and_missing_for_subset(sub)
    append_row('Overall', ym_str, 'Total', 'Total', tot, miss)

    # Overall PSQ breakdown
    for psq_label, psq_df in sub.groupby('PSQ_Label', dropna=False):
        t2, m2 = total_and_missing_for_subset(psq_df)
        append_row('Overall', ym_str, 'Source Qualification', psq_label, t2, m2)

# Build DataFrame and finalize
summary_df = pd.DataFrame(results)
summary_df["YearMonth"] = summary_df["YearMonth"].astype(str)
summary_df["Missing Rate"] = summary_df["Missing Data"] / summary_df["Total Data"]

# Write out (same file name; now includes total + PSQ rows)
summary_df.to_json("backend/data/Missing_rate_date.json")