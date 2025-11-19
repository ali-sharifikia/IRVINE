# backend/scripts/generate_compare_mode.py
import json, sys
from pathlib import Path
from collections import defaultdict

FDA = Path("frontend/data/Main_missing_analysis.json")                    # OpenFDA
CAN = Path("frontend/data/Main_missing_CanadaVigilance_analysis.json")    # Canada Vig
OUT = Path("frontend/data/compare_mode.json")

# Shared category sets
SHARED_SQ = ["Physician","Pharmacist","Other HP","Lawyer","Consumer/Other Non-HP"]
SHARED_RT = ["Spontaneous","Study","Other","Unknown"]
ARC_GROUPS = ["Treatment Duration", "Drug Indication", "Dosage", "Drug Route"]

# OpenFDA code → label maps (adjust if yours differ)
FDA_SQ_MAP = {"1":"Physician","2":"Pharmacist","3":"Other HP","4":"Lawyer","5":"Consumer/Other Non-HP"}
FDA_RT_MAP = {"1":"Spontaneous","2":"Study","3":"Other","4":"Unknown"}

# Canada Vig labels to shared (normalize)
CAN_SQ_MAP = {
    "Physician":"Physician",
    "Pharmacist":"Pharmacist",
    "Other health professional":"Other HP",
    "Nurse":"Other HP",
    "Lawyer":"Lawyer",
    "Consumer/other non-health professional":"Consumer/Other Non-HP",
}
CAN_RT_MAP = {
    "Spontaneous":"Spontaneous",
    "Study":"Study",
    "Published":"Other",
    "Other":"Other",
    "Unknown":"Unknown",
}

def load(p): 
    with open(p, "r", encoding="utf-8") as f: 
        return json.load(f)

def _rows(raw):
    # Convert columnar JSON (your schema) → list of row dicts for simpler grouping
    keys = list(raw["Feature"].keys())
    for k in keys:
        yield {
            "Feature": raw["Feature"][k],
            "Class Type": raw["Class Type"][k],
            "Class Value": raw["Class Value"][k],
            "Country": raw["Country"][k],
            "Total Values": raw["Total Values"][k],
            "Total Missing Values": raw["Total Missing Values"][k],
            "Total Missing Percentage": raw["Total Missing Percentage"][k],
            "Total Values in Class": raw["Total Values in Class"][k],
            "Missing Values in Class": raw["Missing Values in Class"][k],
            "Missing Percentage in Class": raw["Missing Percentage in Class"][k],
            "Age Distribution": raw["Age Distribution"].get(k, {}),
            "Seriousness Distribution": raw["Seriousness Distribution"].get(k, {}),
            "Sex Distribution": raw["Sex Distribution"].get(k, {}),
        }

def _only_overall(rows):
    return [r for r in rows if r["Country"] == "Overall"]

def pct(n, d):
    return float(n) / d if d else 0.0

def build_overall(rows):
    # Center total + 3 radials (Sex/Age/Weight) from your “Total Missing Percentage” per feature
    total_values = sum(r["Total Values"] for r in rows if r["Feature"] == "Total")
    total_missing = sum(r["Total Missing Values"] for r in rows if r["Feature"] == "Total")
    overall = {
        "total": {
            "values": int(total_values),
            "missing": int(total_missing),
            "pct_missing": pct(total_missing, total_values) * 100.0
        },
        "sex": {}, "age": {}, "weight": {}
    }

    # Radials expect a single % for each feature (missing%). Pull from your rows:
    def pull(feature_name):
        # aggregate across classes of that feature (weighted by Total Values in Class)
        vals = [(r["Missing Percentage in Class"], r["Total Values in Class"]) 
                for r in rows if r["Feature"] == feature_name]
        num = sum(p * tv for (p, tv) in vals)
        den = sum(tv for (_, tv) in vals)
        return (num/den) if den else 0.0

    overall["sex"]    = {"missing_pct": pull("Patient Sex")}
    overall["age"]    = {"missing_pct": pull("Patient Age")}
    overall["weight"] = {"missing_pct": pull("Patient Weight")}

    return overall

def dist_by_group(rows, feature_name):
    """Return distribution across classes of an ARC group based on share of values (or use missing%)."""
    # Using share of records in class (Total Values in Class) → sums to 1.0 after normalization
    agg = defaultdict(float)
    total = 0.0
    for r in rows:
        if r["Feature"] == feature_name:
            v = float(r["Total Values in Class"])
            agg[str(r["Class Value"])] += v
            total += v
    if total == 0:
        return {}
    return {k: v/total for k, v in agg.items()}

def cells_missing_pct(rows, feature_name, value_map, allowed):
    """Return cell heat values (% missing in class) for Source Qualification / Report Type,
       mapped to shared labels and restricted to 'allowed' order."""
    buckets = {k: {"num":0.0, "den":0.0} for k in allowed}
    for r in rows:
        if r["Feature"] == feature_name:
            lbl = value_map.get(str(r["Class Value"]).strip(), None)
            if not lbl:  # might already be literal label for CAN
                lbl = value_map.get(str(r["Class Value"]), None) \
                      or value_map.get(r["Class Value"], None)
            if lbl in buckets:
                # weight by class size to get a weighted missing%
                m = float(r["Missing Values in Class"])
                t = float(r["Total Values in Class"])
                buckets[lbl]["num"] += m
                buckets[lbl]["den"] += t
    out = {}
    for k in allowed:
        num, den = buckets[k]["num"], buckets[k]["den"]
        out[k] = pct(num, den) * 100.0
    return out

def build_dataset(raw, mode):
    rows = list(_only_overall(_rows(raw)))

    if mode == "fda":
        sq_map = FDA_SQ_MAP
        rt_map = FDA_RT_MAP
        sq_feat = "Source Qualification"
        rt_feat = "Report Type"
    else:
        sq_map = CAN_SQ_MAP
        rt_map = CAN_RT_MAP
        sq_feat = "Source Qualification"
        rt_feat = "Report Type"

    overall = build_overall(rows)

    arcs = {}
    for group in ARC_GROUPS:
        arcs[group] = dist_by_group(rows, group)

    # Heat “cells” = weighted % missing in class
    sq_cells = cells_missing_pct(rows, sq_feat, sq_map, SHARED_SQ)
    rt_cells = cells_missing_pct(rows, rt_feat, rt_map, SHARED_RT)

    return {
        "overall": overall,
        "arcs": arcs,
        "cells": {
            "source_qualification": sq_cells,
            "report_type": rt_cells
        }
    }

def main():
    fda_raw = load(FDA)
    can_raw = load(CAN)
    data = {
        "version": "2025-09-14",
        "shared": {
            "arc_groups": ARC_GROUPS,
            "source_qualification": SHARED_SQ,
            "report_type": SHARED_RT,
            "radials": ["sex","age","weight"]
        },
        "datasets": {
            "fda": build_dataset(fda_raw, "fda"),
            "can": build_dataset(can_raw, "can")
        }
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

if __name__ == "__main__":
    main()
