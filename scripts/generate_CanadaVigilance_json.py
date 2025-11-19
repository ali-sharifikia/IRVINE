import pandas as pd
import numpy as np
from collections import defaultdict

columns_to_read = ['Latest Received Date', 'Gender', 'Age', 'Weight (KG)', 'Height (CM)', 
                   'Outcome_eng', 'Seriousness_eng', 'Reporter_Type_eng', 'Report Type', 'Source_eng', 'Brand name', 
                   'Indications', 'Drug role', 'Dosage', 'Dosage Form', 'Frequency', 
                   'Route of Administration', 'Treatment Duration']

dataset = pd.read_csv("backend/input/DOACS_Canada_Consolidated.csv", usecols=columns_to_read)

def isOutOfRange(item):
    if item<110:
        return False
    else:
        return True

dataset['Age'] = dataset["Age"].apply(lambda x: np.nan if isOutOfRange(x) else x)
dataset["Latest Received Date"] = dataset["Latest Received Date"].str.replace("-", "", regex=False)
dataset["Gender"] = dataset["Gender"].replace({"Female": "2", "Male": "1"})

dataset = dataset.rename(columns={"Gender": "Patient Sex",
                                 "Age": "Patient Age",
                                 "Weight (KG)" : "Patient Weight", 
                                 "Height (CM)" : "Patient Height",
                                 "Outcome_eng" : "Outcome",
                                 "Seriousness_eng" : "Serious",
                                 "Reporter_Type_eng" : "Primary Source Qualification",
                                 "Report Type" : "reporttype",
                                 "Indications" : "Drug Indication",
                                 "Brand name" : "Brand Name",
                                 "Dosage Form" : "Dosage Form",
                                 "Frequency" : "Drug Use Frequency", 
                                 "Route of Administration" : "Drug Route",
                                 "Treatment Duration" : "Treatment Duration"})



normal_features = ['Latest Received Date', 'Patient Sex', 'Patient Age', 'Patient Weight', 'Patient Height', 
                   'Outcome', 'Serious', 'reporttype', 'Primary Source Qualification']
pipe_separated_features = ['Brand Name', 'Drug Indication', 'Drug role', 'Dosage', 
                           'Dosage Form', 'Drug Use Frequency', 'Drug Route', 'Treatment Duration'] 


def split_and_take_first_if_mixed(s: pd.Series) -> pd.Series:
    s = s.astype(str)
    s = s.where(~s.str.contains(r'\|', na=False), s.str.split('|').str[0])
    s = s.str.strip().replace({'': np.nan, 'nan': np.nan, 'NaN': np.nan})
    return s

def to_num(s: pd.Series) -> pd.Series:
    return pd.to_numeric(s, errors='coerce')

def vc_to_str_dict(s: pd.Series) -> dict:
    vc = s.value_counts(dropna=True)
    return {str(k): int(v) for k, v in vc.items()}

def parse_pipe_series(s: pd.Series) -> pd.Series:
    return (
        s.fillna('')
         .astype(str)
         .str.split('|')
         .apply(lambda lst: [v.strip() for v in lst if v and v.strip().lower() not in {'nan','none','null'}])
    )


serious_map = {'Serious': 1, 'Not Serious': 2}
dataset['Serious'] = dataset['Serious'].replace(serious_map)
dataset['Serious'] = to_num(split_and_take_first_if_mixed(dataset['Serious']))

for c in ['reporttype', 'Primary Source Qualification', 'Serious']:
    dataset[c] = dataset[c].astype('category')

result_rows = []
total_records = len(dataset)
missing_masks = {f: dataset[f].isna() for f in normal_features}
class_cols = ['Primary Source Qualification','Serious','reporttype']

# Overall for each normal feature
for feat in normal_features:
    miss = missing_masks[feat]
    age_dist  = vc_to_str_dict(dataset.loc[miss, 'Patient Age'])
    sex_dist  = vc_to_str_dict(dataset.loc[miss, 'Patient Sex'])
    ser_dist  = vc_to_str_dict(dataset.loc[miss, 'Serious'])
    result_rows.append({
        "Feature": feat,
        "Country": "Overall",                     # kept for schema compatibility
        "Total Values": total_records,
        "Total Missing Values": int(miss.sum()),
        "Total Missing Percentage": (miss.mean()*100) if total_records else 0,
        "Class Type": "Overall",
        "Class Value": "All",
        "Missing Values in Class": int(miss.sum()),
        "Total Values in Class": total_records,
        "Missing Percentage in Class": (miss.mean()*100) if total_records else 0,
        "Age Distribution": age_dist,
        "Seriousness Distribution": ser_dist,
        "Sex Distribution": sex_dist
    })

# By class (no country)
for feat in normal_features:
    miss_overall = missing_masks[feat]
    for cls in class_cols:
        for cls_val, sub in dataset.groupby(cls, dropna=True):
            cls_miss = sub[feat].isna()
            if not cls_miss.any():
                continue
            age_dist = vc_to_str_dict(sub.loc[cls_miss, 'Patient Age'])
            sex_dist = vc_to_str_dict(sub.loc[cls_miss, 'Patient Sex'])
            ser_dist = vc_to_str_dict(sub.loc[cls_miss, 'Serious'])
            result_rows.append({
                "Feature": feat,
                "Country": "Overall",
                "Total Values": total_records,
                "Total Missing Values": int(miss_overall.sum()),
                "Total Missing Percentage": (miss_overall.mean()*100) if total_records else 0,
                "Class Type": cls,
                "Class Value": cls_val,
                "Missing Values in Class": int(cls_miss.sum()),
                "Total Values in Class": len(sub),
                "Missing Percentage in Class": (cls_miss.mean()*100),
                "Age Distribution": age_dist,
                "Seriousness Distribution": ser_dist,
                "Sex Distribution": sex_dist
            })

result_df = pd.DataFrame(result_rows)

def preprocess_split_features(df, features):
    """
    Split on '|' and KEEP empty tokens ('') so we can count them as missing
    in pipe features. We do NOT coerce NaN -> 'nan' strings.
    """
    out = {}
    for feat in features:
        s = df[feat]
        # Keep NaN as NaN; replace only real strings; split safely
        out[feat] = s.apply(
            lambda x: (str(x).split('|') if isinstance(x, str) else ([] if pd.isna(x) else [x]))
        )
    return out

def nonempty_len(lst):
    """Count only non-empty, non-whitespace tokens."""
    return sum(1 for v in lst if isinstance(v, str) and v.strip() != '')

def empty_count(lst):
    """Count empty-string tokens (whitespace-only treated as empty)."""
    return sum(1 for v in lst if isinstance(v, str) and v.strip() == '')

def compute_adjusted_missing(parsed_feature, ref_nonempty_len):
    """
    adjusted_missing = ref_nonempty_len - (feature_len - empty_tokens_in_feature)
    where (feature_len - empty_tokens) == #non-empty tokens in feature.
    Floor at 0.
    """
    feat_len = parsed_feature.apply(len)
    miss_tokens = parsed_feature.apply(empty_count)
    nonempty_feat = feat_len - miss_tokens
    adjusted = ref_nonempty_len - nonempty_feat
    return adjusted.clip(lower=0)

def groupwise_missing_distribution(df, adjusted_missing, group_col):
    df_temp = df[[group_col]].copy()
    df_temp['missing'] = adjusted_missing.values  # align by index
    df_temp = df_temp[pd.notna(df_temp[group_col])]
    agg = df_temp.groupby(group_col, dropna=True)['missing'].sum().to_dict()
    return {str(k): int(v) for k, v in agg.items()}

def analyze_missing_distributions_canada(df, pipe_separated_features, reference_feature,
                                         class_cols=("Primary Source Qualification", "Serious", "reporttype")):
    rows = []

    parsed = preprocess_split_features(df, list(pipe_separated_features) + [reference_feature])
    ref_split = parsed[reference_feature]

    # Reference "expected" = NON-EMPTY token counts only
    ref_nonempty = ref_split.apply(nonempty_len)
    total_ref_count = int(ref_nonempty.sum())

    def compute_distributions(subset, sp_feature):
        parsed_sp = parsed[sp_feature].loc[subset.index]
        ref_nonempty_sub = ref_nonempty.loc[subset.index]

        adj_miss = compute_adjusted_missing(parsed_sp, ref_nonempty_sub)
        total_miss = int(adj_miss.sum())
        total_vals = int(ref_nonempty_sub.sum())

        age_dist = groupwise_missing_distribution(subset, adj_miss, "Patient Age")
        sex_dist = groupwise_missing_distribution(subset, adj_miss, "Patient Sex")
        serious_dist = groupwise_missing_distribution(subset, adj_miss, "Serious")

        return total_miss, total_vals, age_dist, sex_dist, serious_dist

    for sp_feature in pipe_separated_features:
        # ---- Overall
        total_miss, _, age_dist, sex_dist, serious_dist = compute_distributions(df, sp_feature)
        rows.append({
            "Feature": sp_feature,
            "Country": "Overall",
            "Total Values": total_ref_count,
            "Total Missing Values": total_miss,
            "Total Missing Percentage": (total_miss / total_ref_count * 100) if total_ref_count else 0,
            "Class Type": "Overall",
            "Class Value": "All",
            "Missing Values in Class": total_miss,
            "Total Values in Class": total_ref_count,
            "Missing Percentage in Class": (total_miss / total_ref_count * 100) if total_ref_count else 0,
            "Age Distribution": age_dist,
            "Seriousness Distribution": serious_dist,
            "Sex Distribution": sex_dist
        })

        # ---- By class
        for category in class_cols:
            for cat_value in df[category].dropna().unique():
                subset = df[df[category] == cat_value]
                tot_miss_c, tot_vals_c, age_dist, sex_dist, serious_dist = compute_distributions(subset, sp_feature)
                rows.append({
                    "Feature": sp_feature,
                    "Country": "Overall",
                    "Total Values": total_ref_count,            # keep global totals for parity
                    "Total Missing Values": total_miss,          # global feature missing
                    "Total Missing Percentage": (total_miss / total_ref_count * 100) if total_ref_count else 0,
                    "Class Type": category,
                    "Class Value": cat_value,
                    "Missing Values in Class": tot_miss_c,       # class-specific
                    "Total Values in Class": tot_vals_c,         # class-specific
                    "Missing Percentage in Class": (tot_miss_c / tot_vals_c * 100) if tot_vals_c else 0,
                    "Age Distribution": age_dist,
                    "Seriousness Distribution": serious_dist,
                    "Sex Distribution": sex_dist
                })

    return pd.DataFrame(rows)

# Build the Canada pipe-missing table with "Brand Name" as reference
result_sp_df = analyze_missing_distributions_canada(
    dataset,
    pipe_separated_features,
    reference_feature="Brand Name",
    class_cols=("Primary Source Qualification", "Serious", "reporttype")
)

def build_total_rows(df_normal, df_pipe):
    def sum_dicts(dicts):
        acc = defaultdict(int)
        for d in dicts:
            for k, v in d.items():
                acc[str(k)] += int(v)
        return dict(acc)

    def agg_overall_dists(df_n, df_p):
        # Only rows where Class Type == 'Overall'
        n = df_n[df_n['Class Type'] == 'Overall']
        p = df_p[df_p['Class Type'] == 'Overall']
        age = sum_dicts(list(n['Age Distribution']) + list(p['Age Distribution']))
        sex = sum_dicts(list(n['Sex Distribution']) + list(p['Sex Distribution']))
        ser = sum_dicts(list(n['Seriousness Distribution']) + list(p['Seriousness Distribution']))
        return age, sex, ser

    def agg_class_dists(df_n, df_p, cls, cls_val):
        n = df_n[(df_n['Class Type'] == cls) & (df_n['Class Value'] == cls_val)]
        p = df_p[(df_p['Class Type'] == cls) & (df_p['Class Value'] == cls_val)]
        age = sum_dicts(list(n['Age Distribution']) + list(p['Age Distribution']))
        sex = sum_dicts(list(n['Sex Distribution']) + list(p['Sex Distribution']))
        ser = sum_dicts(list(n['Seriousness Distribution']) + list(p['Seriousness Distribution']))
        return age, sex, ser

    out = []

    # Totals computed as you had
    tot_vals_overall = int(
        df_normal.loc[df_normal['Class Type'] == 'Overall', 'Total Values'].sum() +
        df_pipe.loc[df_pipe['Class Type'] == 'Overall', 'Total Values'].sum()
    )
    tot_miss_overall = int(
        df_normal.loc[df_normal['Class Type'] == 'Overall', 'Total Missing Values'].sum() +
        df_pipe.loc[df_pipe['Class Type'] == 'Overall', 'Total Missing Values'].sum()
    )

    # --- Overall "Total" row with aggregated distributions ---
    age_all, sex_all, ser_all = agg_overall_dists(df_normal, df_pipe)
    out.append({
        "Feature": "Total",
        "Country": "Overall",
        "Total Values": tot_vals_overall,
        "Total Missing Values": tot_miss_overall,
        "Total Missing Percentage": (tot_miss_overall / tot_vals_overall * 100) if tot_vals_overall else 0,
        "Class Type": "Overall",
        "Class Value": "All",
        "Missing Values in Class": tot_miss_overall,
        "Total Values in Class": tot_vals_overall,
        "Missing Percentage in Class": (tot_miss_overall / tot_vals_overall * 100) if tot_vals_overall else 0,
        "Age Distribution": age_all,
        "Seriousness Distribution": ser_all,
        "Sex Distribution": sex_all
    })

    # --- Per-class "Total" rows with class-specific aggregated distributions ---
    for cls in ("Primary Source Qualification", "Serious", "reporttype"):
        for cls_val in dataset[cls].dropna().unique():
            tot_vals = int(
                df_normal.loc[(df_normal['Class Type'] == cls) & (df_normal['Class Value'] == cls_val), 'Total Values in Class'].sum() +
                df_pipe.loc[(df_pipe['Class Type'] == cls) & (df_pipe['Class Value'] == cls_val), 'Total Values in Class'].sum()
            )
            tot_miss = int(
                df_normal.loc[(df_normal['Class Type'] == cls) & (df_normal['Class Value'] == cls_val), 'Missing Values in Class'].sum() +
                df_pipe.loc[(df_pipe['Class Type'] == cls) & (df_pipe['Class Value'] == cls_val), 'Missing Values in Class'].sum()
            )
            age_c, sex_c, ser_c = agg_class_dists(df_normal, df_pipe, cls, cls_val)
            out.append({
                "Feature": "Total",
                "Country": "Overall",
                "Total Values": tot_vals_overall,   # keep global totals for consistency with your schema
                "Total Missing Values": tot_miss_overall,
                "Total Missing Percentage": (tot_miss_overall / tot_vals_overall * 100) if tot_vals_overall else 0,
                "Class Type": cls,
                "Class Value": cls_val,
                "Missing Values in Class": tot_miss,
                "Total Values in Class": tot_vals,
                "Missing Percentage in Class": (tot_miss / tot_vals * 100) if tot_vals else 0,
                "Age Distribution": age_c,
                "Seriousness Distribution": ser_c,
                "Sex Distribution": sex_c
            })

    return pd.DataFrame(out)

total_feature_df = build_total_rows(result_df, result_sp_df)

final_result_df = pd.concat([result_df, result_sp_df, total_feature_df], ignore_index=True)
final_result_df.to_json("backend/data/Main_missing_CanadaVigilance_analysis.json")


################################################################################  Time Trend Analysis ############################################################

def preprocess_split_features(df, features):
    out = {}
    for feat in features:
        s = df[feat]
        out[feat] = s.apply(
            lambda x: (str(x).split('|') if isinstance(x, str)
                       else ([] if pd.isna(x) else [x]))
        )
    return out

def nonempty_len(lst):
    return sum(1 for v in lst if isinstance(v, str) and v.strip() != '')

def empty_count(lst):
    return sum(1 for v in lst if isinstance(v, str) and v.strip() == '')

def compute_adjusted_missing(parsed_feature, ref_nonempty_len):
    feat_len = parsed_feature.apply(len)
    miss_tokens = parsed_feature.apply(empty_count)
    nonempty_feat = feat_len - miss_tokens
    adjusted = ref_nonempty_len - nonempty_feat
    return adjusted.clip(lower=0)

# --- your existing prep (unchanged) ---
dataset['Latest Received Date'] = dataset['Latest Received Date'].astype(str).str.replace('-', '', regex=False)
dataset['YearMonth'] = pd.to_datetime(dataset['Latest Received Date'], format='%Y%m%d', errors='coerce').dt.to_period('M')
reference_feature = 'Brand Name'

# === NEW: use raw PSQ strings as categories ===
VALID_PSQ = {
    'Physician',
    'Pharmacist',
    'Other health professional',
    'Nurse',
    'Lawyer',
    'Consumer/other non-health professional',
}
# (optional tidy: strip surrounding whitespace without changing the labels)
dataset['PSQ_Key'] = dataset['Primary Source Qualification'].astype(str).str.strip()

def totals_for_subset(df_sub):
    # Normal features: NaN only counts as missing (as in your code)
    n_rows = len(df_sub)
    total_normal = n_rows * len(normal_features)
    missing_normal = int(df_sub[normal_features].isna().sum().sum())

    # Pipe features: adjusted missing against reference_feature
    parsed = preprocess_split_features(df_sub, pipe_separated_features + [reference_feature])
    ref_nonempty = parsed[reference_feature].apply(nonempty_len)

    total_pipe = int(ref_nonempty.sum() * len(pipe_separated_features))
    missing_pipe = 0
    for feat in pipe_separated_features:
        adj_miss = compute_adjusted_missing(parsed[feat], ref_nonempty)
        missing_pipe += int(adj_miss.sum())

    total_data = int(total_normal + total_pipe)
    missing_data = int(missing_normal + missing_pipe)
    return total_data, missing_data

# === results now include Breakdown + Category ===
results = {
    'Country': [], 'YearMonth': [], 'Breakdown': [], 'Category': [],
    'Total Data': [], 'Missing Data': []
}

def append_row(country, ym_str, breakdown, category, total_data, missing_data):
    results['Country'].append(country)
    results['YearMonth'].append(ym_str)
    results['Breakdown'].append(breakdown)
    results['Category'].append(category)
    results['Total Data'].append(total_data)
    results['Missing Data'].append(missing_data)

# Canada Vigilance: overall only
for ym, ym_data in dataset.groupby('YearMonth', dropna=True):
    if ym_data.empty:
        continue
    ym_str = str(ym)

    # 1) TOTAL
    tot, miss = totals_for_subset(ym_data)
    append_row('Overall', ym_str, 'Total', 'Total', tot, miss)

    # 2) PSQ breakdown (only the six valid categories)
    for psq_key, psq_df in ym_data.groupby('PSQ_Key', dropna=False):
        if psq_key not in VALID_PSQ:
            continue
        t2, m2 = totals_for_subset(psq_df)
        append_row('Overall', ym_str, 'Source Qualification', psq_key, t2, m2)

summary_df = pd.DataFrame(results)
summary_df['Missing Rate'] = summary_df['Missing Data'] / summary_df['Total Data']

# D3-friendly output
summary_df.to_json("backend/data/Missing_rate_date_CanadaVigilance_.json")
# --------------------------------------------------------------------
