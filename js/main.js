//Color Palate
const rootStyles = getComputedStyle(document.documentElement);
BtnBackgroundColor = rootStyles.getPropertyValue('--Btn-Background').trim();
BtnBackgroundHoverColor = rootStyles.getPropertyValue('--Btn-Background-Hover').trim();
BtnTextColor = rootStyles.getPropertyValue('--Btn-TextColor').trim();
HeaderTitleBackgroundColor = rootStyles.getPropertyValue('--Header-Title-Background').trim();
HeaderTitleTextColor = rootStyles.getPropertyValue('--Header-Title-TextColor').trim();
CountrySelectorBackground = rootStyles.getPropertyValue('--Country-Selector-Background').trim();
CountrySelectorBackgroundHover = rootStyles.getPropertyValue('--Country-Selector-Background-Hover').trim();
CountrySelectorBackgroundSelected = rootStyles.getPropertyValue('--Country-Selector-Background-Selected').trim();
CountrySelectorBackgroundSelectedHover = rootStyles.getPropertyValue('--Country-Selector-Background-Selected-Hover').trim();
RadialTotalColor = rootStyles.getPropertyValue('--Radial-Total-Color').trim();
SourceQualificationBackground = rootStyles.getPropertyValue('--Source-Qulification-Background-Color').trim();
ReportTypeBackground = rootStyles.getPropertyValue('--Report-Type-Background-Color').trim();

const urlParams = new URLSearchParams(window.location.search);
const isCanadaMode =
  urlParams.get("source") === "canvig" || window.location.pathname.includes("/analysis/canada");


const country_dict = {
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
    'KR': 'Korea, Republic of',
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
    'TW': 'Taiwan, Province of China',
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
    'VN': 'Viet Nam',
    'VG': 'Virgin Islands, British',
    'VI': 'Virgin Islands, U.S.',
    'WF': 'Wallis and Futuna',
    'EH': 'Western Sahara',
    'YE': 'Yemen',
    'ZM': 'Zambia',
    'ZW': 'Zimbabwe'
}

// Load the JSON file with selected countries
function loadSelectedCountries() {
  if (isCanadaMode) {
    return Promise.resolve({ countries: "All" });
  }
  return d3.json("/data/selected_countries.json");
}

// Load and transform the initial dataset containing total and missing values
function loadDataset() {
  if (isCanadaMode) {
    return Promise.resolve([
      { countryCode: "CA", countryName: "Canada", total: 1, missing: 0 }
    ]);
  }
  return d3.json("/data/Missing_rate_country.json").then(data => transformData(data));
}

// Transform the dataset into an array of objects
function transformData(data) {
    const countries = Object.keys(data.Country);
    return countries.map(code => ({
        countryCode: code,
        countryName: country_dict[code] || code, // Map to name, default to code if not found
        total: data.Total_contribution[code],
        missing: data.Missing_value_count[code]
    }));
}

let chosenCountries

function createMissingPercentageGraph(selectedCountries, dataset) {
    const container = document.getElementById('chart');
    container.innerHTML = ''; 
    const svgWidth = container.clientWidth;
    const maxBarHeight = 30;
    const minSvgHeight = 300;
    const filteredData = selectedCountries === "All"
    ? dataset
    : dataset.filter(d => selectedCountries.includes(d.countryName));

    const barCount = filteredData.length;
    const svgHeight = Math.max(minSvgHeight, barCount * maxBarHeight);

    const svg = d3.select("#chart")
        .append("svg")
        .attr("width", "100%")
        .attr("height", svgHeight)
        .attr("viewBox", `0 0 ${svgWidth} ${svgHeight}`)
        .attr("preserveAspectRatio", "xMinYMin meet");

    const margin = { top: 20, right: 20, bottom: 20, left: 10 };
    const width = svgWidth - margin.left - margin.right;
    const height = svgHeight - margin.top - margin.bottom;

    const chartArea = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const dataWithPercentage = filteredData.map(d => ({
        countryName: d.countryName,
        missingPercentage: (d.missing / d.total) * 100
    }));

    dataWithPercentage.sort((a, b) => b.missingPercentage - a.missingPercentage);

    const maxPercentage = d3.max(dataWithPercentage, d => d.missingPercentage);

    const yScale = d3.scaleBand()
        .domain(dataWithPercentage.map(d => d.countryName))
        .range([0, height])
        .paddingInner(0.3);

    const xScale = d3.scaleLinear()
        .domain([0, maxPercentage])
        .range([0, width - 30]); // leave room for checkbox

    // Track selected countries
    const selectedSet = new Set();
    const barOffsetX = 30; // 20 for checkbox + 10px padding

    const groups = chartArea.selectAll(".bar-group")
        .data(dataWithPercentage)
        .enter()
        .append("g")
        .attr("class", "bar-group")
        .attr("transform", d => `translate(0, ${yScale(d.countryName)})`)
        .style("cursor", "pointer")
        .on("click", function (event, d) {
            const checkbox = document.getElementById(`check-${d.countryName.replace(/\s/g, '-')}`);
            checkbox.checked = !checkbox.checked;
            toggleSelection(d.countryName, checkbox.checked);
        
            const rect = d3.select(this).select("rect");
            if (checkbox.checked) {
                rect.attr("fill", CountrySelectorBackgroundSelected)
                    .classed("selected", true);
            } else {
                rect.attr("fill", CountrySelectorBackground)
                    .classed("selected", false);
            }
        })

    groups.append("foreignObject")
        .attr("x", 5)  // keep checkbox on the left
        .attr("y", 0)
        .attr("width", 20)
        .attr("height", 20)
        .html(d => `<input type="checkbox" id="check-${d.countryName.replace(/\s/g, '-')}" />`)
        .on("click", function(event) {
            event.stopPropagation();
        });

    groups.append("text")
        .attr("x", barOffsetX + 5)
        .attr("y", Math.min(yScale.bandwidth(), maxBarHeight) / 2 + 1)
        .text(d => `${d.countryName}: ${d.missingPercentage.toFixed(1)}%`)
        .attr("dy", ".35em")
        .style("fill", "#000")
        .style("font-size", "12px")
        .attr("class","country-bar-text");

    function toggleSelection(country, isSelected) {
        if (isSelected) {
            selectedSet.add(country);
        } else {
            selectedSet.delete(country);
        }
        const selectedCountries = [...selectedSet];
        chosenCountries = selectedCountries
        console.log("selectedCountries", selectedCountries)
        processFilteredData(selectedCountries);
        processFilteredTimeData(selectedCountries);
        updateAvailableDateRange(selectedCountries);
    }
}



// Main function to load data and create chart
function main() {
    Promise.all([loadSelectedCountries(), loadDataset()])
        .then(([selectedData, dataset]) => {
            const selectedCountries = selectedData.countries === "All" ? "All" : selectedData.countries;
            createMissingPercentageGraph(selectedCountries, dataset);
        })
        .catch(error => console.error('Error loading data:', error));
}

// Run main function on page load
window.onload = main;

////////////////////////////////////////////////////////////////////////////   Stacked Line Chart //////////////////////////////////////////////////////////////////////////////////////////////
const IncreaseColor = "#f58a8a";   // increase in missing%
const DecreaseColor = "#C3EB78";   // decrease in missing%
const ConnectorColor = "#999";

let originalData;

d3.json(
  isCanadaMode
    ? "/data/Missing_rate_date_CanadaVigilance_.json"
    : "/data/Missing_rate_date.json"
).then(data => {
    console.log("Loaded data:", data);
    originalData = data; 

    processFilteredTimeData([]); 
    updateAvailableDateRange([]);
}).catch(error => {
    console.error("❌ Error loading the JSON file:", error);
});

let currentViewMode = "annual";   
let drillYear = null;            
let sqBreakdownEnabled = false;
let originalSQData = null;
let sqLensEnabled = false;   
let sqLensIndex = 0;       


const SQ_KEYS_FDA = [
  "Physician",
  "Pharmacist",
  "Other health professional",
  "Lawyer",
  "Consumer/other non health professional"
];

const SQ_KEYS_CAN = [
  "Physician",
  "Pharmacist",
  "Other health professional",
  "Nurse",
  "Lawyer",
  "Consumer/other non health professional"
];

const SQ_LABELS = isCanadaMode
  ? {
      "Physician":"Physician",
      "Pharmacist":"Pharmacist",
      "Other health professional":"Other health professional",
      "Nurse":"Nurse",
      "Lawyer":"Lawyer",
      "Consumer/other non health professional":"Consumer / non-health"
    }
  : {
      "Physician":"Physician",
      "Pharmacist":"Pharmacist",
      "Other health professional":"Other health professional",
      "Lawyer":"Lawyer",
      "Consumer/other non health professional":"Consumer / non-health"
    };

const SQ_COLOR_MAP = {
    "Physician":"#d8ecc0ff",
    "Pharmacist":"#e0b7dbff",
    "Other health professional":"#eb9a9aff",
    "Nurse":"#b5e9e4ff",
    "Lawyer":"#F9EAC8",
    "Consumer/other non health professional":"#b9c4f3ff"
  };
const SQ_DEFAULT_COLOR = "#c7a7ff";
const getSQColor = (k) => SQ_COLOR_MAP[k] || SQ_DEFAULT_COLOR;

function getThreshold() {
  const v = parseFloat(document.getElementById("threshold-input").value);
  return isNaN(v) ? 5 : v;
}

const isUnknownCategory = (k) => {
  if (!k) return true;
  const s = String(k).trim();
  return (
    s.length === 0 ||
    /^unknown$/i.test(s) ||
    /^na$|^n\/a$/i.test(s) ||
    /^(not\s+reported|not\s+available)$/i.test(s)
  );
};

// Build [{key, pct}] from the aggregated object you already compute
function toPctSeries(filteredData) {
  const out = [];
  for (let i = 0; i < filteredData.YearMonth.length; i++) {
    const key = filteredData.YearMonth[i];               // 'YYYY' or 'YYYY-MM'
    const total = filteredData["Total Data"][i] || 0;
    const missing = filteredData["Missing Data"][i] || 0;
    const pct = total > 0 ? (missing / total) * 100 : 0;
    out.push({ key, pct, total, missing });
  }
  // sort by time
  out.sort((a,b) => new Date(a.key) - new Date(b.key));
  return out;
}

function normalizeSelectedCountries(sc) {
  if (!sc) return [];

  // Already an array
  if (Array.isArray(sc)) return sc;

  // A Set of country names
  if (sc instanceof Set) return Array.from(sc);

  // A single string (e.g., "Canada")
  if (typeof sc === "string") return sc.trim() ? [sc.trim()] : [];

  // An object like {Canada: true, US: false}
  if (typeof sc === "object") {
    const out = [];
    for (const [k, v] of Object.entries(sc)) {
      if (v) out.push(k);
    }
    return out;
  }

  return [];
}


// Compute deltas vs previous point and keep only signals over threshold
function buildSignals(series, threshold) {
  const signals = [];
  for (let i = 1; i < series.length; i++) {
    const prev = series[i-1];
    const curr = series[i];
    const delta = curr.pct - prev.pct;              // full change, e.g., +20.0
    if (Math.abs(delta) >= threshold) {
      signals.push({
        fromKey: prev.key,
        toKey: curr.key,
        fromPct: prev.pct,
        toPct: curr.pct,
        delta,                                      // ← keep full delta
        dir: delta >= 0 ? "up" : "down",
      });
    }
  }
  return signals;
}

function getContainerDims() {
  const el = document.getElementById('line-chart-container');
  if (!el) return { width: 800, height: 320 };

  const rect = el.getBoundingClientRect();
  let width = Math.round(rect.width);
  let height = Math.round(rect.height);

  // Fallback if the container has no explicit height yet
  if (!height || height < 1) {
    const cs = getComputedStyle(el);
    height = Math.round(parseFloat(cs.height)) || 320; // sensible default
  }
  return { width: Math.max(1, width), height: Math.max(1, height) };
}

function clearChangeBlockTooltips() {
  document.querySelectorAll('.tooltip-changeblocks').forEach(el => el.remove());
}


function drillToMonthly(year) {
  clearChangeBlockTooltips();          // ⬅️ kill any lingering yearly tooltip
  currentViewMode = "monthly";
  drillYear = +year;
  processFilteredTimeData(chosenCountries || [], { drillYear });
  const backBtn = document.getElementById('back-to-yearly');
  if (backBtn) backBtn.style.display = 'inline-block';
}

function backToYearly() {
  clearChangeBlockTooltips();          // ⬅️ kill any lingering monthly tooltip
  currentViewMode = "annual";
  drillYear = null;
  processFilteredTimeData(chosenCountries || []);
  const backBtn = document.getElementById('back-to-yearly');
  if (backBtn) backBtn.style.display = 'none';
}

function getSQBreakdownForKey(timeKey, selectedCountries){
  // Use your existing builder
  const sqMap = buildSQByTime(selectedCountries || [], Number.isInteger(drillYear) ? { drillYear } : {});
  const bucket = sqMap.get(timeKey) || {};
  const order  = isCanadaMode ? SQ_KEYS_CAN : SQ_KEYS_FDA;

  return order.map(sq => {
    const b = bucket[sq] || { total: 0, missing: 0 };
    const pct = b.total > 0 ? (b.missing / b.total) * 100 : 0;
    return { sq, label: (SQ_LABELS[sq] || sq), total: b.total, missing: b.missing, pct };
  }).filter(r => r.total > 0 || r.missing > 0);
}

function getTopBottomAcrossKeys(keys, selectedCountries){
  const acc = new Map(); // sq -> { total, missing, label }
  for (const k of keys){
    const arr = getSQBreakdownForKey(k, selectedCountries);
    for (const r of arr){
      const cur = acc.get(r.sq) || { total: 0, missing: 0, label: r.label };
      cur.total   += r.total;
      cur.missing += r.missing;
      acc.set(r.sq, cur);
    }
  }
  if (!acc.size) return null;

  let maxItem = null, minItem = null;
  for (const [sq, v] of acc.entries()){
    const pct = v.total > 0 ? (v.missing / v.total) * 100 : 0;
    const item = { sq, label: v.label, pct };
    if (!maxItem || pct > maxItem.pct) maxItem = item;
    if (!minItem || pct < minItem.pct) minItem = item;
  }
  return { maxItem, minItem };
}

function updateSignalChart(filteredData, ctx = { isDrill: false, drillYear: null, prevAnnualPct: 0 }) {
  // ---------- config ----------
  const MAX_BAR_W = 42;
  const MIN_BAR_W = 6;
  const GAP = 6;
  const LABEL_PAD = -16;
  const IncreaseColor = "#f58a8a";
  const DecreaseColor = "#b9df8b"; // soft green
  const thresholdUI = getThreshold();

  // ---------- prep SVG ----------
  clearChangeBlockTooltips?.(); // ensure no lingering tooltip
  const svg = d3.select("#line-chart");
  svg.selectAll("*").remove();

  d3.select("#line-chart-container").selectAll(".sq-lens-popover").remove();

  // size to container
  const box = document.getElementById("line-chart-container");
  const W = Math.max(1, Math.round(box?.clientWidth || box?.getBoundingClientRect().width || 800)) - 10;
  const H = Math.max(1, Math.round(box?.clientHeight || 320)) - 10;
  svg.attr("width", W).attr("height", H)
     .attr("viewBox", `0 0 ${W} ${H}`)
     .attr("preserveAspectRatio", "xMinYMin meet")
     .style("width", W + "px")
     .style("height", H + "px");

  // ---------- helpers ----------
  const parseY  = d3.timeParse("%Y");
  const parseYM = d3.timeParse("%Y-%m");
  const fmtY    = d3.timeFormat("%Y");
  const fmtMon  = d3.timeFormat("%b");
  const keyToDate = k => (k.length === 4 ? parseY(k) : parseYM(k));

  // build series [{key, total, missing, pct}]
  const series = [];
  for (let i = 0; i < filteredData.YearMonth.length; i++) {
    const key = filteredData.YearMonth[i];
    const total = filteredData["Total Data"][i] || 0;
    const missing = filteredData["Missing Data"][i] || 0;
    const pct = total > 0 ? (missing / total) * 100 : 0;
    series.push({ key, total, missing, pct });
  }
  series.sort((a,b) => keyToDate(a.key) - keyToDate(b.key));

  // ---------- yearly vs monthly points ----------
  let domainKeys = [];
  let points     = []; // { toKey, delta, dir, total, pct } (pct = month pct for tooltip)

  if (!ctx.isDrill) {
    // YEARLY: deltas between consecutive years; keep only |delta| >= threshold
    domainKeys = series.map(d => d.key); // all years on the x-axis
    for (let i = 1; i < series.length; i++) {
      const prev = series[i-1], curr = series[i];
      const delta = curr.pct - prev.pct;
      if (Math.abs(delta) >= thresholdUI) {
        points.push({
          toKey: curr.key,
          delta,
          dir: delta >= 0 ? "up" : "down",
          total: curr.total,
          pct: curr.pct
        });
      }
    }
  } else {
    // MONTHLY DRILL: YoY attribution by month so sum == AnnualPct(Y) - AnnualPct(Y-1).
    // - domain = months of Y (Jan..Dec present in filteredData)
    // - contributions c_m = A_m - A_{m-1}, where:
    //      A_0 = prevAnnualPct (annual % of previous year),
    //      A_m = (cumMissing(1..m) / cumTotal(1..m)) * 100
    const prevAnnualPct = +ctx.prevAnnualPct || 0;

    domainKeys = series.map(d => d.key); // these are the months of Y, in order

    let cumT = 0, cumM = 0, A_prev = prevAnnualPct;
    for (const d of series) {
      cumT += d.total;
      cumM += d.missing;
      if (cumT <= 0) continue; // guard
      const A = (cumM / cumT) * 100;
      const contrib = A - A_prev;       // monthly contribution
      A_prev = A;

      // push even if tiny; filter visually with a small epsilon if you want
      points.push({
        toKey: d.key,
        delta: contrib,
        dir: contrib >= 0 ? "up" : "down",
        total: d.total,           // month total for tooltip
        pct: d.total > 0 ? (d.missing / d.total) * 100 : 0 // month missing % for tooltip
      });
    }

    // summary text (total must match yearly delta)
    const totalDelta = points.reduce((s,p) => s + p.delta, 0);
    const monthsUsed = points
      .filter(p => Math.abs(p.delta) > 0) // or > eps like 0.01
      .map(p => fmtMon(parseYM(p.toKey)))
      .join(", ");
    svg.append("g")
      .attr("transform", "translate(10,18)")
      .append("text")
      .style("font-size","12px")
      .style("fill","#333")
      .text(`Year ${ctx.drillYear}: total Δ ${totalDelta >= 0 ? "+" : ""}${totalDelta.toFixed(1)}% (months: ${monthsUsed || "—"})`);
  }

  if (!sqLensEnabled && !points.length) {
    const g0 = svg.append("g").attr("transform","translate(16,22)");
    g0.append("text").text(!ctx.isDrill ? `No yearly changes ≥ ${thresholdUI}%` : `No monthly contribution detected for ${ctx.drillYear}`).style("font-size","13px");
    return;
  }

  // ---------- layout & scales ----------
  const margin = { top: 34, right: 28, bottom: 36, left: 60 };
  const innerW = Math.max(0, W - margin.left - margin.right);
  const innerH = Math.max(0, H - margin.top - margin.bottom);
  const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const x = d3.scalePoint()
    .domain(domainKeys.map(keyToDate))
    .range([0, innerW])
    .padding(0.5);

  const step = typeof x.step === "function" ? x.step() : (innerW / Math.max(1, domainKeys.length));
  const barW = Math.min(MAX_BAR_W, Math.max(MIN_BAR_W, step - GAP));

  const maxAbs = d3.max(points, p => Math.abs(p.delta)) || 1;
  const y = d3.scaleLinear().domain([-maxAbs, maxAbs]).range([innerH, 0]).nice();
  const baselineY = y(0);

  const xAxis = d3.axisBottom(x)
    .tickValues(domainKeys.map(keyToDate))
    .tickFormat(d => ctx.isDrill ? fmtMon(d) : fmtY(d));
  const yAxis = d3.axisLeft(y).ticks(5).tickFormat(d => `${d.toFixed(0)}%`);

  g.append("g").attr("transform", `translate(0,${innerH})`).call(xAxis);
  g.append("g").call(yAxis);

  g.append("line")
    .attr("x1",0).attr("x2",innerW)
    .attr("y1",baselineY).attr("y2",baselineY)
    .attr("stroke","#bbb");

  // blocks
  const blocks = g.selectAll(".block")
    .data(points)
    .enter()
    .append("rect")
    .attr("class","block")
    .attr("x", p => (x(keyToDate(p.toKey)) ?? 0) - barW/2)
    .attr("width", barW)
    .attr("y", p => p.delta >= 0 ? y(p.delta) : baselineY)
    .attr("height", p => Math.max(2, Math.abs(y(p.delta) - baselineY)))
    .attr("rx",4).attr("ry",4)
    .attr("fill", p => p.dir === "up" ? IncreaseColor : DecreaseColor)
    .style("cursor", ctx.isDrill ? "default" : "pointer")
    .on("click", (ev, p) => {
      if (ctx.isDrill) return;
      clearChangeBlockTooltips?.();
      const yr = +p.toKey;
      if (yr) drillToMonthly(yr);
    });

  // labels pinned to baseline (start of block)
  g.selectAll(".block-label")
    .data(points)
    .enter()
    .append("text")
    .attr("class","block-label")
    .attr("x", p => (x(keyToDate(p.toKey)) ?? 0))
    .attr("y", p => p.delta >= 0 ? (baselineY - LABEL_PAD) : (baselineY + LABEL_PAD))
    .attr("text-anchor","middle")
    .style("dominant-baseline", p => p.delta >= 0 ? "alphabetic" : "hanging")
    .style("font-size","11px")
    .style("fill","#333")
    .text(p => `${p.delta >= 0 ? "+" : ""}${p.delta.toFixed(1)}%`);

  if (sqLensEnabled) {
    renderMagicLens({
        svg,
        g,
        W,
        innerW,
        innerH,
        x,
        keyToDate,
        domainKeys,
        barW,
        ctx,
        margin
    });
  }

  // tooltip (yearly vs monthly content)
  const tip = (typeof getChangeBlocksTooltip === "function")
    ? getChangeBlocksTooltip()
    : d3.select("body").append("div")
        .attr("class","tooltip-changeblocks")
        .style("position","absolute")
        .style("background","white")
        .style("border","1px solid #ccc")
        .style("padding","6px 8px")
        .style("border-radius","6px")
        .style("font-size","12px")
        .style("pointer-events","none")
        .style("display","none")
        .style("z-index","9999");

  svg.on("mousemove", ev => {
    tip.style("left", `${ev.pageX + 12}px`).style("top", `${ev.pageY - 28}px`);
  });

  blocks.on("mouseover", (ev, p) => {
      if (!ctx.isDrill) {
        tip.style("display","block")
           .html(
             `<b>Year:</b> ${p.toKey}<br/>
              <b>Δ Missing%:</b> ${p.delta >= 0 ? "+" : ""}${p.delta.toFixed(2)}%`
           );
      } else {
        const d = keyToDate(p.toKey);
        tip.style("display","block")
           .html(
             `<b>Month:</b> ${fmtMon(d)} ${ctx.drillYear}<br/>
              <b>Total:</b> ${p.total.toLocaleString()}<br/>
              <b>Missing%:</b> ${p.pct.toFixed(2)}%<br/>
              <b>Monthly contribution to YoY:</b> ${p.delta >= 0 ? "+" : ""}${p.delta.toFixed(2)}%`
           );
      }
    })
    .on("mouseout", () => tip.style("display","none"));
}


function processFilteredTimeData(selectedCountries, opts = {}) {
  if (!originalData) return;

  // 1) Build combined raw rows (your code, unchanged)
  const countryObj = originalData.Country;
  const yearMonthObj = originalData.YearMonth;
  const totalDataObj = originalData["Total Data"];
  const missingDataObj = originalData["Missing Data"];

  const rows = [];
  Object.keys(countryObj).forEach(k => {
    rows.push({
      country: countryObj[k],
      ym: yearMonthObj[k],       // 'YYYY-MM'
      total: totalDataObj[k],
      missing: missingDataObj[k],
    });
  });

  // 2) Country filtering (your logic)
  const filteredByCountry = (selectedCountries?.length ?? 0) === 0
    ? rows.filter(r => r.country === "Overall")
    : rows.filter(r => selectedCountries.includes(country_dict[r.country] || r.country));

  // 3) Drill override?
  const isDrill = Number.isInteger(opts.drillYear);
  const viewUI = document.querySelector('input[name="view"]:checked')?.value || "annual";
  const view = isDrill ? "monthly" : viewUI;

  // 4) Time filtering + aggregation
  let out = { YearMonth: [], "Total Data": [], "Missing Data": [] };

  if (isDrill) {
    const Y = +opts.drillYear;

    // --- aggregate by month for the drill year (Jan..Dec) ---
    const monthKeys = ["01","02","03","04","05","06","07","08","09","10","11","12"]
        .map(m => `${Y}-${m}`);

    const monthAgg = new Map();
    for (const r of filteredByCountry) {
        if (!r.ym.startsWith(`${Y}-`)) continue;
        const a = monthAgg.get(r.ym) || { total: 0, missing: 0 };
        a.total += r.total; a.missing += r.missing;
        monthAgg.set(r.ym, a);
    }

    // --- aggregate FULL previous year for baseline AnnualPct(Y-1) ---
    let prevTotal = 0, prevMissing = 0;
    for (const r of filteredByCountry) {
        if (r.ym.startsWith(`${Y-1}-`)) {
        prevTotal   += r.total;
        prevMissing += r.missing;
        }
    }
    const prevAnnualPct = prevTotal > 0 ? (prevMissing / prevTotal) * 100 : 0;

    // --- build output ONLY for months of Y (in order) ---
    const out = { YearMonth: [], "Total Data": [], "Missing Data": [] };
    for (const ym of monthKeys) {
        if (!monthAgg.has(ym)) continue;  // skip months truly absent
        const a = monthAgg.get(ym);
        out.YearMonth.push(ym);
        out["Total Data"].push(a.total);
        out["Missing Data"].push(a.missing);
    }

    // render with YoY baseline for attribution
    updateSignalChart(out, { isDrill: true, drillYear: Y, prevAnnualPct });
    return;
  }
 else if (view === "monthly") {
    // your existing monthly range logic (unchanged) ...
    const startYear = document.getElementById('start-year').value;
    const endYear   = document.getElementById('end-year').value;
    const startMonth = document.getElementById('Smonth-select').value;
    const endMonth   = document.getElementById('Emonth-select').value;

    const startDate = (startYear && startMonth) ? new Date(startYear, startMonth - 1) : null;
    const endDate   = (endYear && endMonth) ? new Date(endYear, endMonth - 1) : null;

    const kept = filteredByCountry.filter(r => {
      const [y,m] = r.ym.split("-").map(Number);
      const d = new Date(y, m - 1);
      return (!startDate || d >= startDate) && (!endDate || d <= endDate);
    });

    // aggregate by month
    const map = new Map();
    for (const r of kept) {
      const a = map.get(r.ym) || { total: 0, missing: 0 };
      a.total += r.total; a.missing += r.missing;
      map.set(r.ym, a);
    }
    const keys = Array.from(map.keys()).sort();
    for (const k of keys) {
      out.YearMonth.push(k);
      out["Total Data"].push(map.get(k).total);
      out["Missing Data"].push(map.get(k).missing);
    }
  } else {
    // annual aggregation (your original)
    const yearly = {};
    for (const r of filteredByCountry) {
      const yr = r.ym.split("-")[0];
      if (!yearly[yr]) yearly[yr] = { total: 0, missing: 0 };
      yearly[yr].total += r.total; yearly[yr].missing += r.missing;
    }
    const startYear = document.getElementById('start-year').value;
    const endYear   = document.getElementById('end-year').value;

    Object.keys(yearly).sort().forEach(yr => {
      if ((startYear && yr < startYear) || (endYear && yr > endYear)) return;
      out.YearMonth.push(yr);
      out["Total Data"].push(yearly[yr].total);
      out["Missing Data"].push(yearly[yr].missing);
    });
  }

  // 5) Render with change blocks
  updateSignalChart(out, { isDrill, drillYear: isDrill ? +opts.drillYear : null });
}

function toArr(obj){ if(!obj||typeof obj!=="object") return []; const n=Object.keys(obj).length; const a=new Array(n); for(let i=0;i<n;i++) a[i]=obj[i]; return a; }

function buildSQByTime(selectedCountries, opts = {}) {
  if (!originalData) return new Map();

  const sc = normalizeSelectedCountries(selectedCountries);

  const wanted = sc.length === 0
    ? new Set(["Overall"])
    : new Set(sc.map(n => n));

  const drill = Number.isInteger(opts.drillYear);
  const YY = drill ? String(opts.drillYear) : null;

  const CountryA = toArr(originalData.Country);
  const YMA      = toArr(originalData.YearMonth);
  const BrkA     = toArr(originalData.Breakdown);
  const CatA     = toArr(originalData.Category);
  const TotA     = toArr(originalData["Total Data"]);
  const MisA     = toArr(originalData["Missing Data"]);

  const out = new Map();

  for (let i=0;i<YMA.length;i++){
    if (BrkA[i] !== "Source Qualification") continue;

    const cname = country_dict[CountryA[i]] || CountryA[i];
    if (!wanted.has(cname)) continue;

    const ym = String(YMA[i]);
    const timeKey = drill ? (ym.startsWith(`${YY}-`) ? ym : null) : ym.split("-")[0];
    if (!timeKey) continue;

    const sqKey = String(CatA[i] ?? "");
    if (isUnknownCategory(sqKey)) continue;

    if (!out.has(timeKey)) out.set(timeKey, {});
    const bucket = out.get(timeKey);
    if (!bucket[sqKey]) bucket[sqKey] = { total: 0, missing: 0 };
    bucket[sqKey].total   += (+TotA[i] || 0);
    bucket[sqKey].missing += (+MisA[i] || 0);
  }
  return out;
}


function updateChart(filteredData) {
    console.log("Final Time Data:", filteredData);

    // Build cumulative data
    const cumulativeData = [];
    let totalSum = 0;
    let missingSum = 0;
    for (let i = 0; i < filteredData.YearMonth.length; i++) {
        totalSum += filteredData["Total Data"][i];
        missingSum += filteredData["Missing Data"][i];
        cumulativeData.push({
            date: filteredData.YearMonth[i],
            total: totalSum,
            missing: missingSum
        });
    }

    const view = document.querySelector('input[name="view"]:checked').value;
    const minTickSpacing = view === "monthly" ? 400 : 300;
    const numTicks = cumulativeData.length;
    const requiredWidth = numTicks * minTickSpacing;

    const svg = d3.select("#line-chart")
        .attr("width", requiredWidth + 100);

    const margin = { top: 20, right: 20, bottom: 30, left: 50 };
    const width = requiredWidth - margin.left - margin.right;
    const height = parseInt(svg.style("height")) - margin.top - margin.bottom;

    svg.selectAll("*").remove(); // Clear old chart

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleTime().range([0, width]);
    const y = d3.scaleLinear().range([height, 0]);

    const parseTime = view === "monthly" ? d3.timeParse("%Y-%m") : d3.timeParse("%Y");

    cumulativeData.forEach(d => {
        d.date = parseTime(d.date);
    });

    x.domain(d3.extent(cumulativeData, d => d.date));
    y.domain([0, d3.max(cumulativeData, d => Math.max(d.total, d.missing))]);

    const xAxisFormat = view === "monthly" ? d3.timeFormat("%b %Y") : d3.timeFormat("%Y");
    const xAxisTicks = view === "monthly" ? d3.timeMonth.every(1) : d3.timeYear.every(1);

    // X and Y axis
    g.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(x).tickFormat(xAxisFormat).ticks(xAxisTicks));

    g.append("g")
        .call(d3.axisLeft(y).tickFormat(d3.format(".2s")));

    // Stack the areas
    const stack = d3.stack().keys(["missing", "total"]);
    const area = d3.area()
        .x(d => x(d.data.date))
        .y0(d => y(d[0]))
        .y1(d => y(d[1]));

    const series = stack(cumulativeData.map(d => ({
        date: d.date,
        missing: d.missing,
        total: d.total - d.missing
    })));

    g.selectAll(".area")
        .data(series)
        .enter().append("path")
        .attr("class", "area")
        .attr("d", area)
        .style("fill", (d, i) => i === 0 ? "red" : "steelblue");

    // Tooltip and mouse interactions
    const focusGroup = g.append("g").style("display", "none");

    const lineFollow = focusGroup.append("line")
        .attr("stroke", "black")
        .attr("stroke-width", 1)
        .attr("y1", 0)
        .attr("y2", height);

    const tooltip = d3.select("#line-chart-container")
        .append("div")
        .attr("class", "tooltip-linechart")
        .style("position", "absolute")
        .style("background", "white")
        .style("border", "1px solid black")
        .style("padding", "8px")
        .style("border-radius", "5px")
        .style("font-size", "12px")
        .style("pointer-events", "none")
        .style("z-index", "9999")
        .style("display", "none");

    g.append("rect")
        .attr("class", "overlay")
        .attr("width", width)
        .attr("height", height)
        .style("fill", "none")
        .style("pointer-events", "all")
        .on("mouseover", () => {
            focusGroup.style("display", null);
            tooltip.style("display", "block");
        })
        .on("mouseout", () => {
            focusGroup.style("display", "none");
            tooltip.style("display", "none");
        })
        .on("mousemove", function(event) {
            const [mouseX] = d3.pointer(event);
            const dateX = x.invert(mouseX);

            const bisectDate = d3.bisector(d => d.date).left;
            const index = bisectDate(cumulativeData, dateX, 1);
            const d0 = cumulativeData[index - 1];
            const d1 = cumulativeData[index];
            const d = d1 && (dateX - d0.date > d1.date - dateX) ? d1 : d0;

            lineFollow.attr("x1", x(d.date)).attr("x2", x(d.date));

            tooltip
                .html(`<strong>Date:</strong> ${d3.timeFormat("%b %Y")(d.date)}<br>
                       <strong>Missing Percentage:</strong> ${((d.missing*100)/d.total).toFixed(2)}%<br>
                       <strong>Total:</strong> ${d.total}<br>
                       <strong>Missing:</strong> ${d.missing}`)
                .style("left", `${event.pageX + 15}px`)
                .style("top", `${event.pageY - 40}px`);
        });
}

function updateAvailableDateRange(selectedCountries) {
    if (!originalData) return;

    const countryObj = originalData.Country;
    const yearMonthObj = originalData.YearMonth;

    const combinedData = [];

    // Build combined raw data
    Object.keys(countryObj).forEach(key => {
        combinedData.push({
            country: countryObj[key],
            date: yearMonthObj[key]
        });
    });

    console.log("combinedData : ",combinedData)

    // Filter based on selected countries
    let filtered;
    if (selectedCountries.length === 0) {
        filtered = combinedData.filter(d => d.country === "Overall");
    } else {
        filtered = combinedData.filter(d => selectedCountries.includes(country_dict[d.country] || d.country));
    }

    const dates = filtered.map(d => d.date);

    if (dates.length > 0) {
        const sortedDates = dates.slice().sort((a, b) => new Date(a) - new Date(b));

        const parseTimeRaw = d3.timeParse("%Y-%m");
        const formatTimeDisplay = d3.timeFormat("%b %Y");

        const firstDate = parseTimeRaw(sortedDates[0]);
        const lastDate = parseTimeRaw(sortedDates[sortedDates.length - 1]);

        if (firstDate && lastDate) {
            document.getElementById("date-range-text").textContent =
                `Data available from ${formatTimeDisplay(firstDate)} to ${formatTimeDisplay(lastDate)}`;
        } else {
            document.getElementById("date-range-text").textContent = "Data available range could not be determined.";
        }
    } else {
        document.getElementById("date-range-text").textContent = "No data available.";
    }
}


function refreshLineChart() {
    processFilteredTimeData(chosenCountries || []);
}


function filterAndAggregateData(data, view, startYear, endYear, startMonth, endMonth) {
    
    let filteredData = {
        YearMonth: [],
        "Total Data": [],
        "Missing Data": []
    };

    
    const yearMonths = Object.values(data.YearMonth);
    console.log("yearMonths:", yearMonths);
    const totalData = Object.values(data["Total Data"]);
    const missingData = Object.values(data["Missing Data"]);
    
    if (view === "monthly") {
        yearMonths.forEach((date, index) => {
            
            const year = parseInt(date.split("-")[0]);
            const month = parseInt(date.split("-")[1]);
            const startDate = (startYear && startMonth) ? new Date(startYear, startMonth - 1) : null;
            const endDate = (endYear && endMonth) ? new Date(endYear, endMonth - 1) : null;
            const currentDate = new Date(year, month - 1);

            if ((!startDate || currentDate >= startDate) &&
                (!endDate || currentDate <= endDate)) {
                filteredData.YearMonth.push(date);
                filteredData["Total Data"].push(totalData[index]);
                filteredData["Missing Data"].push(missingData[index]);
            }
        });
    } else if (view === "annual") {
        const yearlyData = {};
        yearMonths.forEach((date, index) => {
            const year = date.split("-")[0];
            if (!yearlyData[year]) {
                yearlyData[year] = { total: 0, missing: 0 };
            }
            yearlyData[year].total += totalData[index];
            yearlyData[year].missing += missingData[index];
        });
        
        for (const year in yearlyData) {
            if ((!startYear || year >= startYear) && 
                (!endYear || year <= endYear)) {
                filteredData.YearMonth.push(year);
                filteredData["Total Data"].push(yearlyData[year].total);
                filteredData["Missing Data"].push(yearlyData[year].missing);
            }
        }
    }

    console.log("Filtered Time Data : ", filteredData)

    return filteredData;
}


function toggleFilterHeight(btnId, containerId) {
    const btn = document.getElementById(btnId);
    const container = document.getElementById(containerId);

    btn.addEventListener("click", () => {
        if (container.style.height === "0px" || container.style.height === "") {
            container.style.height = container.scrollHeight + "px";
        } else {
            container.style.height = "0";
        }
    });
}

function getSQYearBuckets(yearKey, selectedCountries) {
  // Uses your existing yearly aggregator
  const map = buildSQByTime(selectedCountries || [], {}); // yearly mode
  const bucket = map.get(String(yearKey)) || {};
  // normalize missing totals/safety
  const out = {};
  for (const sq of Object.keys(bucket)) {
    const b = bucket[sq] || { total:0, missing:0 };
    out[sq] = { total: +b.total || 0, missing: +b.missing || 0 };
  }
  return out;
}

function getSQMonthlyCumulativeBuckets(year, month01, selectedCountries) {
  const YY = String(year);
  const wanted = (selectedCountries?.length ?? 0) === 0
    ? new Set(["Overall"])
    : new Set(selectedCountries.map(n => n));

  const CountryA = toArr(originalData.Country);
  const YMA      = toArr(originalData.YearMonth);
  const BrkA     = toArr(originalData.Breakdown);
  const CatA     = toArr(originalData.Category);
  const TotA     = toArr(originalData["Total Data"]);
  const MisA     = toArr(originalData["Missing Data"]);

  const acc = {};
  for (let i=0;i<YMA.length;i++){
    if (BrkA[i] !== "Source Qualification") continue;
    const cname = country_dict[CountryA[i]] || CountryA[i];
    if (!wanted.has(cname)) continue;

    const ym = String(YMA[i]);
    if (!ym.startsWith(YY + "-")) continue;
    const mm = +(ym.split("-")[1] || "0");
    if (mm < 1 || mm > +month01) continue;

    const sq = String(CatA[i] ?? "");
    if (isUnknownCategory(sq)) continue;      // ← exclude Unknown here

    if (!acc[sq]) acc[sq] = { total:0, missing:0 };
    acc[sq].total   += (+TotA[i] || 0);
    acc[sq].missing += (+MisA[i] || 0);
  }
  return acc;
}


function shapleyContrib(prevBuckets, currBuckets) {
  const keys = Array.from(new Set([...Object.keys(prevBuckets), ...Object.keys(currBuckets)]));
  const n = keys.length;

  function pct(state) {
    let M = 0, T = 0;
    for (const k of keys) {
      const b = state[k];
      if (!b) continue;
      M += b.missing || 0;
      T += b.total   || 0;
    }
    return T > 0 ? (100 * M / T) : 0;
  }

  // make deep copies of prev/curr maps with defaults
  function snapPrev() {
    const s = {};
    for (const k of keys) {
      const p = prevBuckets[k] || { total:0, missing:0 };
      s[k] = { total:+p.total||0, missing:+p.missing||0 };
    }
    return s;
  }

  // all permutations (n ≤ 6 is fine)
  const perms = [];
  (function gen(arr, l=0) {
    if (l === arr.length) { perms.push(arr.slice()); return; }
    for (let i=l;i<arr.length;i++){
      [arr[l],arr[i]] = [arr[i],arr[l]];
      gen(arr, l+1);
      [arr[l],arr[i]] = [arr[i],arr[l]];
    }
  })(keys.slice());

  const contrib = {};
  for (const k of keys) contrib[k] = 0;

  for (const order of perms) {
    const state = snapPrev();
    let prevP = pct(state);
    for (const k of order) {
      const c = currBuckets[k] || { total:0, missing:0 };
      state[k] = { total:+c.total||0, missing:+c.missing||0 };
      const newP = pct(state);
      contrib[k] += (newP - prevP);
      prevP = newP;
    }
  }

  const avg = {};
  const denom = perms.length || 1;
  for (const k of keys) avg[k] = contrib[k] / denom; // percentage points
  return keys.map(k => ({ sq:k, deltaPct: avg[k] || 0 }));
}

// YEARLY: distribution of YoYΔ at yearKey
function getSQContribSharesForYear(yearKey, selectedCountries) {
  const y = +yearKey;
  const prev = getSQYearBuckets(String(y-1), selectedCountries);
  const curr = getSQYearBuckets(String(y),   selectedCountries);
  return normalizeDriversToShares(shapleyContrib(prev, curr));
}

// MONTHLY DRILL: distribution of monthly contribution (A_m − A_{m-1})
function getSQContribSharesForMonth(ymKey, selectedCountries) {
  const [Y, M] = ymKey.split("-").map(Number);
  const prevCum = getSQMonthlyCumulativeBuckets(Y, M-1, selectedCountries);
  const currCum = getSQMonthlyCumulativeBuckets(Y, M,   selectedCountries);
  return normalizeDriversToShares(shapleyContrib(prevCum, currCum));
}

// Normalize to 100% of the net change direction (drivers only)
// returns { rows:[{sq,label,pp,share,color}], overallDelta }
function normalizeDriversToShares(perSq) {
  const overallDelta = perSq.reduce((s,d)=> s + d.deltaPct, 0);
  const sign = Math.sign(overallDelta) || 1;
  const drivers = perSq.filter(d => Math.sign(d.deltaPct) === sign && Math.abs(d.deltaPct) > 1e-9);
  const pool = drivers.length ? drivers : perSq;
  const denom = pool.reduce((s,d)=> s + Math.abs(d.deltaPct), 0) || 1;

  const rows = pool.map(d => ({
    sq: d.sq,
    label: (SQ_LABELS[d.sq] || d.sq),
    pp: d.deltaPct,                                 // ±pp contribution
    share: Math.abs(d.deltaPct) * 100 / denom,      // area percent
    color: getSQColor(d.sq)                         // ← CATEGORY COLOR
  })).sort((a,b)=> b.share - a.share);

  return { rows, overallDelta };
}



const MIN_TEXT_W = 70; 
const MIN_TEXT_H = 18;  
const MIN_TEXT_AREA = 1400; 

function renderMagicLens({ svg, g, W, innerW, innerH, x, keyToDate, domainKeys, barW, ctx, margin }) {

  const POPOVER_W = 650;
  const POPOVER_H = 220;

  const PAD = 5;
  const TITLE_H = 16;

  const pop = d3.select("body")
    .selectAll(".sq-lens-popover")
    .data([0])
    .join("div")
    .attr("class", "sq-lens-popover")
    .style("position", "fixed")
    .style("width",  POPOVER_W + "px")
    .style("height", POPOVER_H + "px")
    .style("background", "white")
    .style("border", "1px solid #999")
    .style("border-radius", "10px")
    .style("box-shadow", "0 8px 20px rgba(0,0,0,.18)")
    .style("box-sizing", "border-box")  
    .style("padding", PAD + "px")       
    .style("pointer-events", "auto")
    .style("z-index", "2147483647"); // max it out at top level


  const legendHost = d3.select("body")
    .selectAll(".sq-legend-host")
    .data([0])
    .join("div")
    .attr("class","sq-legend-host")
    .style("position","fixed")
    .style("z-index","2147483647")     // stay above
    .style("pointer-events","auto")
    .style("display","none");

  function renderLegend(legendData) {
    legendHost.style("display","block");

    const legend = legendHost
        .selectAll(".sq-legend")
        .data([0])
        .join("div")
        .attr("class","sq-legend")
        .style("position","relative")
        .style("font-size","12px")
        .style("user-select","none");

    // Handle
    const handle = legend.selectAll(".sq-legend-handle")
        .data([0])
        .join("div")
        .attr("class","sq-legend-handle")
        .text("Legend ▾")
        .style("padding","4px 8px")
        .style("border","1px solid #ddd")
        .style("border-radius","6px")
        .style("background","#fff")
        .style("box-shadow","0 2px 6px rgba(0,0,0,.08)")
        .style("display","inline-block")
        .style("cursor","default");

    // Drop panel
    const panel = legend.selectAll(".sq-legend-panel")
        .data([0])
        .join("div")
        .attr("class","sq-legend-panel")
        .style("position","absolute")
        .style("top","28px")
        .style("right","0px")
        .style("padding","8px")
        .style("border","1px solid #ddd")
        .style("border-radius","8px")
        .style("background","#fff")
        .style("box-shadow","0 8px 24px rgba(0,0,0,.12)")
        .style("display","none");

    // Open/close on hover
    legend
        .on("mouseenter", () => panel.style("display","block"))
        .on("mouseleave", () => panel.style("display","none"));

    // Items (checkbox-like)
    const items = panel.selectAll(".legend-item")
        .data(legendData, d => d.sq);

    const enter = items.enter().append("div")
        .attr("class","legend-item")
        .style("display","flex")
        .style("align-items","center")
        .style("gap","8px")
        .style("margin","4px 0");

    enter.append("span")
        .style("display","inline-block")
        .style("width","14px")
        .style("height","14px")
        .style("border","1px solid #999")
        .style("border-radius","3px")
        .style("background", d => d.color);

    enter.append("span").text(d => d.label);

    items.exit().remove();
  }

    
  const popSvg = pop.selectAll("svg")
    .data([0])
    .join("svg")
    .attr("width",  "100%")                               // NEW
    .attr("height", "100%")                               // NEW
    .attr("viewBox", `0 0 ${POPOVER_W} ${POPOVER_H}`)     // NEW (scale nicely)
    .style("display","block");                            // avoid extra inline gap

  // Summary text (top-right of the main SVG stays as you already have it)
  const summary = svg.selectAll(".sq-summary").data([0]);
  summary.enter().append("text")
    .attr("class", "sq-summary")
    .attr("x", W - 12)
    .attr("y", 16)
    .attr("text-anchor","end")
    .style("font-size","12px")
    .style("fill","#333");

  let monthlyStaticSummary = null;
  if (ctx.isDrill) {
    const stats = getTopBottomAcrossKeys(domainKeys, chosenCountries || []);
    const yearLabel = ctx.drillYear;
    monthlyStaticSummary = stats
        ? `(${yearLabel}) Highest missing%: ${stats.maxItem.label} (${stats.maxItem.pct.toFixed(1)}%) • Lowest: ${stats.minItem.label} (${stats.minItem.pct.toFixed(1)}%)`
        : `(${yearLabel}) No source data in range`;
    svg.select(".sq-summary").text(monthlyStaticSummary);
  }




  function getSelectedRangeLabel(domainKeys) {
    if (!domainKeys || !domainKeys.length) return "";
    const first = domainKeys[0];
    const last  = domainKeys[domainKeys.length - 1];
    // domainKeys are already filtered by the UI; this reflects the selected range
    return first === last ? `${first}` : `${first}–${last}`;
  }


  function updateSummary(focusKey) {
    if (!ctx.isDrill) {
    const stats = getTopBottomAcrossKeys(domainKeys, chosenCountries || []);
    const rangeLabel = getSelectedRangeLabel(domainKeys);
    svg.select(".sq-summary").text(
        stats
        ? `(${rangeLabel}) Highest missing%: ${stats.maxItem.label} (${stats.maxItem.pct.toFixed(1)}%) • Lowest: ${stats.minItem.label} (${stats.minItem.pct.toFixed(1)}%)`
        : `(${rangeLabel}) No source data in range`
    );
    } else {
    // keep your existing monthly branch as-is here
    const arr = getSQBreakdownForKey(focusKey, chosenCountries || []);
    if (!arr.length) { svg.select(".sq-summary").text(`No data for ${focusKey}`); return; }
    let max = arr[0], min = arr[0];
    for (const r of arr) { if (r.pct > max.pct) max = r; if (r.pct < min.pct) min = r; }
    svg.select(".sq-summary").text(
        `${focusKey}: Highest missing% ${max.label} (${max.pct.toFixed(1)}%), Lowest ${min.label} (${min.pct.toFixed(1)}%)`
    );
    }
  }

  function updateSummaryFromArr(focusKey, arr) {
    const valid = (arr || []).filter(d => d.total > 0);  // ignore empty bins

    if (!ctx.isDrill) {
        // YEARLY: include the selected range label (same text as updateSummary)
        const stats = getTopBottomAcrossKeys(domainKeys, chosenCountries || []);
        const rangeLabel = getSelectedRangeLabel(domainKeys);
        const s = stats
        ? `(${rangeLabel}) Highest missing%: ${stats.maxItem.label} (${stats.maxItem.pct.toFixed(1)}%) • Lowest: ${stats.minItem.label} (${stats.minItem.pct.toFixed(1)}%)`
        : `(${rangeLabel}) No source data in range`;
        svg.select(".sq-summary").text(s);
        return;
    }

    // MONTHLY DRILL: compute directly from the same arr the treemap used
    const yearLabel = ctx?.drillYear ?? String(focusKey).slice(0, 4);

    if (!valid.length) {
        svg.select(".sq-summary").text(`(${yearLabel}) No source data in range`);
        return;
    }

    let max = valid[0], min = valid[0];
    for (const r of valid) {
        if (r.pct > max.pct) max = r;
        if (r.pct < min.pct) min = r;
    }
    svg.select(".sq-summary").text(
        `(${yearLabel}) Highest missing%: ${max.label} (${max.pct.toFixed(1)}%) • Lowest: ${min.label} (${min.pct.toFixed(1)}%)`
    );
  }


  function positionLegendOutsidePopover() {
    if (!pop.node() || !legendHost.node()) return;

    const pad = 8;
    const r = pop.node().getBoundingClientRect();

    // width of the legend host (after it has content)
    const hostW = legendHost.node().offsetWidth || 160;

    // default: to the RIGHT of the popover, aligned to top
    let left = r.right + pad;
    let top  = r.top;

    // flip to LEFT if it would overflow viewport
    if (left + hostW > window.innerWidth - 4) {
        left = r.left - hostW - pad;
    }

    // vertical clamp
    top = Math.max(4, Math.min(top, window.innerHeight - 40));

    legendHost
        .style("left", `${Math.round(left)}px`)
        .style("top",  `${Math.round(top)}px`);
  }


  // Helper: nearest tick
  function nearestIndex(mouseX) {
    let bestI = 0, bestD = Infinity;
    for (let i=0;i<domainKeys.length;i++){
      const xi = x(keyToDate(domainKeys[i])) ?? 0;
      const d  = Math.abs(mouseX - xi);
      if (d < bestD) { bestD = d; bestI = i; }
    }
    return bestI;
  }

  // Lens frame in the plot area
  if (sqLensIndex == null) sqLensIndex = Math.max(0, domainKeys.length - 1);
  const frame = g.append("rect")
    .attr("class","sq-lens-frame")
    .attr("y", 0).attr("height", innerH)
    .attr("rx",6).attr("ry",6)
    .attr("fill","none")
    .attr("stroke","#7e57c2")
    .attr("stroke-width",2);

  // Drag anywhere to move the lens
  g.append("rect")
    .attr("class","sq-lens-drag")
    .attr("x",0).attr("y",0)
    .attr("width", innerW).attr("height", innerH)
    .style("fill","transparent").style("cursor","ew-resize")
    .call(d3.drag().on("drag", (event) => {
      const [mx] = d3.pointer(event, g.node());
      sqLensIndex = nearestIndex(mx);
      updateLens();
    }));

  // Draw / update the treemap inside the popover SVG
  function drawTreemapInto(svg, rows, meta) {
    // rows: [{sq,label,pp,share,color}]  (share sums ~100 for both modes)
    svg.selectAll("*").remove();
    const boxW = pop.node().clientWidth;
    const boxH = pop.node().clientHeight;

    const g = svg.append("g").attr("transform", `translate(${PAD},${PAD})`);
    g.append("text")
        .text(meta?.title || "Source Qualifications")
        .attr("x",0).attr("y",12)
        .style("font-size","12px").style("fill","#333");

    if (!rows || !rows.length){
        g.append("text").text("No SQ data").attr("x",0).attr("y",32);
        return;
    }

    const innerW = boxW - 2*PAD;
    const innerH = boxH - 2*PAD - TITLE_H;

    const root = d3.hierarchy({
        children: rows.map(d => ({
        sq: d.sq,
        name: d.label,
        area: Math.max(1e-6, d.share),  // sums to 100
        labelMain: d.label,
        labelSub: `${d.share.toFixed(1)}% • ${d.pp >= 0 ? "+" : ""}${d.pp.toFixed(1)}pp`,
        fill: d.color
        }))
    }).sum(d => d.area).sort((a,b)=> b.value - a.value);

    d3.treemap().size([innerW, innerH]).padding(4)(root);

    const cells = g.append("g")
        .attr("transform", `translate(0,${TITLE_H})`)
        .selectAll(".cell")
        .data(root.leaves(), d => d.data.sq)
        .enter().append("g")
        .attr("class","cell")
        .attr("transform", d => `translate(${d.x0},${d.y0})`);

    cells.append("rect")
        .attr("width",  d => d.x1 - d.x0)
        .attr("height", d => d.y1 - d.y0)
        .attr("fill",   d => d.data.fill)
        .attr("stroke", "#999");

    // top-left label (name)
    cells.append("text")
        .attr("x", 4).attr("y", 14)
        .style("font-size","11px").style("fill","#222")
        .text(d => {
        const w = d.x1 - d.x0, h = d.y1 - d.y0;
        const show = (w >= MIN_TEXT_W && h >= MIN_TEXT_H && (w*h) >= MIN_TEXT_AREA);
        return show ? (d.data.name.length > 22 ? d.data.name.slice(0,22)+"…" : d.data.name) : "";
        });

    // centered label (share% • ±pp)
    cells.append("text")
        .attr("x", d => (d.x1 - d.x0) / 2)
        .attr("y", d => (d.y1 - d.y0) / 2)
        .attr("text-anchor", "middle")
        .style("dominant-baseline", "middle")
        .style("font-size", "11px")
        .style("font-weight", "600")
        .style("fill", "#111")
        .text(d => {
        const w = d.x1 - d.x0, h = d.y1 - d.y0;
        const show = (w >= MIN_TEXT_W && h >= MIN_TEXT_H && (w*h) >= MIN_TEXT_AREA);
        return show ? d.data.labelSub : "";
        });

    const tip = pop
    .selectAll(".tooltip-sqtreemap")
    .data([0])
    .join("div")
    .attr("class", "tooltip-sqtreemap")
    .style("position", "absolute")
    .style("background", "white")
    .style("border", "1px solid #ccc")
    .style("padding", "6px 8px")
    .style("border-radius", "6px")
    .style("font-size", "12px")
    .style("pointer-events", "none")
    .style("display", "none")
    .style("z-index", "1"); // above SVG tiles inside the same popover

    const hoverHTML = d => `<b>${d.data.name}</b><br/>${d.data.labelSub}`;

    cells
    .style("cursor","default")
    .on("mousemove", (ev, d) => {
        // coords relative to the popover box
        const [mx, my] = d3.pointer(ev, pop.node());
        const tw = tip.node()?.offsetWidth || 160;
        tip
        .style("left", `${mx - tw - 12}px`)   // left of the cursor
        .style("top",  `${my - 28}px`);
    })
    .on("mouseover", (ev, d) => {
        tip.style("display","block").html(hoverHTML(d));
    })
    .on("mouseout", () => tip.style("display","none"));

    // Legend (uses tile colors: red = increase driver, green = decrease driver)
    const legendData = rows
        .map(d => ({ sq:d.sq, label:d.label, color:d.color }))
        .filter((d,i,a)=> a.findIndex(x=>x.sq===d.sq)===i);

    renderLegend(legendData);
    legendHost.raise?.();
    requestAnimationFrame(() => positionLegendOutsidePopover());
  }






  // Position frame + popover and render treemap
  function updateLens(){
  const key = domainKeys[sqLensIndex];
  const xi  = (x(keyToDate(key)) ?? 0);

  // move the frame inside the plot
  frame.attr("x", xi - (barW/2) - 4).attr("width", barW + 8);

  let viewRows, shareMeta;

  if (!ctx.isDrill) {
    // YEARLY lens: distribution of YoY Δ at that year
    const { rows, overallDelta } = getSQContribSharesForYear(key, chosenCountries || []);
    viewRows = rows;
    shareMeta = { title: `${key} • Source Qualifications • Distribution of ${overallDelta >= 0 ? "+" : ""}${overallDelta.toFixed(1)}pp YoY` };
  } else {
    // MONTHLY lens: distribution of that month’s contribution to YoY
    const { rows, overallDelta } = getSQContribSharesForMonth(key, chosenCountries || []);
    const monthLbl = d3.timeFormat("%b")(keyToDate(key));
    viewRows = rows;
    shareMeta = { title: `${monthLbl} ${ctx.drillYear} • Source Qualifications • Distribution of ${overallDelta >= 0 ? "+" : ""}${overallDelta.toFixed(1)}pp` };
  }

  drawTreemapInto(popSvg, viewRows, shareMeta);

  // summary text behavior
  if (ctx.isDrill) {
    if (monthlyStaticSummary) svg.select(".sq-summary").text(monthlyStaticSummary);
  } else {
    updateSummary(key);
  }

  requestAnimationFrame(() => {
    const f = frame.node().getBoundingClientRect();
    const pad = 8, pw = pop.node().offsetWidth, ph = pop.node().offsetHeight;
    let left = Math.round(f.left + f.width/2 - pw/2);
    let top  = Math.round(f.top  - ph - pad);
    left = Math.max(pad, Math.min(left, window.innerWidth  - pw - pad));
    top  = Math.max(pad, Math.min(top,  window.innerHeight - ph - pad));
    pop.style("left", left + "px").style("top", top + "px");
    positionLegendOutsidePopover();
  });
  }

  // initial position
  updateLens();
  if (!ctx.isDrill) updateSummary(domainKeys[sqLensIndex]);

  const relayout = () => {
    requestAnimationFrame(() => {
      updateLens();                   // moves popover
      positionLegendOutsidePopover(); // moves legend with it
    });
  };
  window.addEventListener("resize", relayout);
  window.addEventListener("scroll", relayout, { passive: true });

  // (optional) store so you can remove when lens is turned off
  window.__sqLensRelayout = relayout;
}




document.getElementById('threshold-input').addEventListener('input', () => {
  // Re-render with new threshold using your same pipeline
  processFilteredTimeData(chosenCountries || []);
});

document.getElementById('back-to-yearly').addEventListener('click', backToYearly);

const sqBtn = document.querySelector(".SourceQ-breakdown-btn");
sqBtn?.addEventListener("click", () => {
  sqLensEnabled = !sqLensEnabled;

  // visual state
  sqBtn.classList.toggle("active", sqLensEnabled);
  sqBtn.textContent = sqLensEnabled ? "Turn off Magic Lens" : "Activate Magic Lens";

  if (!sqLensEnabled) {
    d3.select(".sq-lens-popover").remove();
    d3.select(".sq-legend-host").style("display","none").selectAll("*").remove();
  }
  processFilteredTimeData(chosenCountries || [], drillYear !== null ? { drillYear } : {});
});

////////////////////////////////////////////////////////////////////////////   Radial Chart /////////////////////////////////////////////////////////////////////////////////////////////////////

const fileName = isCanadaMode
  ? "/data/Main_missing_CanadaVigilance_analysis.json"
  : "/data/Main_missing_analysis.json";

const width = 500;
const height = 500;
const innerRadius = 100;
const outerRadius = 150;
const arcPathCache = {};

const svg = d3.select("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("preserveAspectRatio", "xMidYMid meet");

const g = svg.append("g")
    .attr("transform", `translate(${width / 2}, ${height / 2})`);

// Define default zoom level
const defaultScale = 0.75; // Zoom in 2×
const defaultX = width / 2; // Adjust X position
const defaultY = height / 2; // Adjust Y position

// Initialize zoom behavior
const zoom = d3.zoom()
    .scaleExtent([0.5, 5]) // Set zoom limits
    .on("zoom", (event) => {
        const fixedTransform = d3.zoomIdentity
            .translate(defaultX, defaultY)
            .scale(event.transform.k);
        g.attr("transform", fixedTransform);
    });

svg.call(zoom);


svg.transition().duration(1) 
    .call(zoom.transform, d3.zoomIdentity.translate(defaultX, defaultY).scale(defaultScale));


function processFilteredData(selectedCountries) {
    d3.json(fileName).then(rawData => {
        const filteredKeys = Object.keys(rawData.Feature).filter(key => {
            const code = rawData.Country[key];
            const name = country_dict[code] || code;
            return selectedCountries.length === 0
                ? code === "Overall"
                : selectedCountries.includes(name);
        });

        const aggregatedData = {};
        const keyMap = {};
        let newKeyIndex = 0;

        function initAggKeyIfNeeded(aggKey) {
            const numericFields = [
                "Total Values", "Total Missing Values",
                "Total Values in Class", "Missing Values in Class"
            ];
            numericFields.forEach(field => {
                if (!aggregatedData[field]) aggregatedData[field] = {};
                if (aggregatedData[field][aggKey] == null) aggregatedData[field][aggKey] = 0;
            });

            const textFields = ["Feature", "Class Type", "Class Value", "Country"];
            textFields.forEach(field => {
                if (!aggregatedData[field]) aggregatedData[field] = {};
            });

            const distFields = [
                "Age Distribution", "Seriousness Distribution", "Sex Distribution"
            ];
            distFields.forEach(field => {
                if (!aggregatedData[field]) aggregatedData[field] = {};
                if (!aggregatedData[field][aggKey]) aggregatedData[field][aggKey] = {};
            });

            if (!aggregatedData["Total Missing Percentage"]) aggregatedData["Total Missing Percentage"] = {};
            if (!aggregatedData["Missing Percentage in Class"]) aggregatedData["Missing Percentage in Class"] = {};
        }

        filteredKeys.forEach(key => {
            const feature = rawData.Feature[key];
            const classType = rawData["Class Type"][key];
            const classValue = rawData["Class Value"][key];
            const compositeKey = `${feature}|${classType}|${classValue}`;

            if (!(compositeKey in keyMap)) {
                keyMap[compositeKey] = `agg_${newKeyIndex++}`;
            }

            const aggKey = keyMap[compositeKey];
            initAggKeyIfNeeded(aggKey);

            aggregatedData["Feature"][aggKey] = feature;
            aggregatedData["Class Type"][aggKey] = classType;
            aggregatedData["Class Value"][aggKey] = classValue;
            aggregatedData["Country"][aggKey] = "Aggregated";

            aggregatedData["Total Values"][aggKey] += rawData["Total Values"][key];
            aggregatedData["Total Missing Values"][aggKey] += rawData["Total Missing Values"][key];
            aggregatedData["Total Values in Class"][aggKey] += rawData["Total Values in Class"][key];
            aggregatedData["Missing Values in Class"][aggKey] += rawData["Missing Values in Class"][key];

            ["Age Distribution", "Seriousness Distribution", "Sex Distribution"].forEach(distKey => {
                const dist = rawData[distKey][key] || {};
                const target = aggregatedData[distKey][aggKey];

                let expectedKeys = [];
                if (distKey === "Seriousness Distribution" || distKey === "Sex Distribution") {
                    expectedKeys = ["1.0", "2.0"];
                } else if (distKey === "Age Distribution") {
                    expectedKeys = Object.keys(dist);
                }

                expectedKeys.forEach(k => {
                    if (target[k] == null) target[k] = 0;
                });

                for (let k in dist) {
                    const value = Number(dist[k]) || 0;
                    if (!target[k]) target[k] = 0;
                    target[k] += value;
                }
            });
        });

        for (let key in aggregatedData["Total Values"]) {
            const total = aggregatedData["Total Values"][key];
            const missing = aggregatedData["Total Missing Values"][key];
            const classTotal = aggregatedData["Total Values in Class"][key];
            const classMissing = aggregatedData["Missing Values in Class"][key];

            aggregatedData["Total Missing Percentage"][key] = total > 0 ? (missing / total) * 100 : 0;
            aggregatedData["Missing Percentage in Class"][key] = classTotal > 0 ? (classMissing / classTotal) * 100 : 0;
        }

        const selectedItems = Array.from(document.querySelectorAll(".detail-text")).map(p => {
            const classList = Array.from(p.classList);
            const arcClass = classList.find(c => c.startsWith("arc-detail-"));
            if (!arcClass) return null;

            const svgParts = arcClass.replace("arc-detail-", "").split("-");
            const arcSelector = svgParts.slice(0, 4).join('-'); // e.g., arc-cell-qualification-3
            const catName = svgParts.slice(4).join('-'); // e.g., GenericName or TreatmentDuration

            const text = p.textContent; // Format is: "Generic Name > Source Qualification 3"
            const [category, cls] = text.split(" > ");
            if (!category || !cls) return null;

            const sanitizedCat = category.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
            const svgClass = arcClass; // already includes arc type + sanitizedCat
            const selector = svgClass.replace("arc-detail-", "").replace(`-${sanitizedCat}`, '');

            return {
                category,
                class: cls,
                selector,
                fill: null // will get filled after match
            };
        }).filter(d => d !== null);

        renderAllArcsAndSVGs(aggregatedData);

        const container = document.querySelector(".detail-container");
        container.innerHTML = "";

        selectedItems.forEach(sel => {
            const selector = `.${sel.selector}`;
            const matched = g.selectAll(selector)
                .filter(d => d.category === sel.category && d.class === sel.class);

            matched.each(function(d) {
                d3.select(this).classed("selected", true);

                const sanitizedCatclass = sel.category.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
                const svgClass = `arc-detail-${sel.selector}-${sanitizedCatclass}`;
                sel.fill = d3.select(this).attr("fill");
                const unitContainer = document.createElement("div");
                unitContainer.classList.add("Detail-wrapper");

                const wrapperDiv = document.createElement("div");
                wrapperDiv.classList.add("detail-header", svgClass);

                const categoryDiv = document.createElement("div");
                categoryDiv.classList.add("category-text");

                const titleText = document.createElement("p");
                titleText.textContent = `${d.category} > ${d.class}`;
                titleText.classList.add("detail-text", svgClass);
                categoryDiv.appendChild(titleText);

                const compareBtnDiv = document.createElement("div");
                const compareKey = `${chosenCountries}|${d.category}|${d.class}`;
                const alreadyCompared = comparedItems.has(compareKey);
                const sanitizedCat = d.category.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
                const sanitizedType = d.class.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
                compareBtnDiv.classList.add(`${sanitizedCat}-${sanitizedType}-compare-btn`, "compare-btn");

                compareBtnDiv.textContent = alreadyCompared ? "✔ Added" : "Add to Compare";
                if (alreadyCompared) {
                    compareBtnDiv.classList.add("added-to-compare");
                    compareBtnDiv.style.cursor = "default";
                }

                compareBtnDiv.addEventListener("click", function () {
                    if (compareBtnDiv.classList.contains("added-to-compare")) return;

                    const currentIndex = document.querySelectorAll(".compare-menu .compare-label").length + 1;
                    const compareText = `${chosenCountries} > ${d.category} > ${d.class}`;

                    const menuItem = document.createElement("div");
                    menuItem.classList.add("compare-label");

                    const menuText = document.createElement("span");
                    menuText.textContent = `${currentIndex}.`;

                    const menuCountryText = document.createElement("span");
                    menuCountryText.classList.add("countryText")
                    const displayCountry = chosenCountries && chosenCountries.length > 0 ? chosenCountries : "Overall";
                    menuCountryText.textContent = `${displayCountry}`
                    menuText.appendChild(menuCountryText)

                    const menuCategoryText = document.createElement("span");
                    menuCategoryText.classList.add("categoryText")
                    menuCategoryText.textContent = `>${d.category}`
                    menuText.appendChild(menuCategoryText)

                    const menuClassText = document.createElement("span");
                    menuClassText.classList.add("classText")
                    menuClassText.textContent = `>${d.class}`
                    menuText.appendChild(menuClassText)

                    const removeBtn = document.createElement("span");
                    removeBtn.textContent = "✕";
                    removeBtn.classList.add("remove-compare-btn");
                    removeBtn.style.marginLeft = "10px";
                    removeBtn.style.cursor = "pointer";

                    menuItem.appendChild(menuText);
                    menuItem.appendChild(removeBtn);
                    document.querySelector(".compare-menu").appendChild(menuItem);

                    const compareBlock = document.createElement("div");
                    compareBlock.classList.add("compare-block");
                    compareBlock.setAttribute("data-compare-key", compareKey);

                    const compareHeader = document.createElement("p");
                    compareHeader.textContent = `${currentIndex}. ${compareText}`;
                    compareHeader.classList.add("compare-block-label");
                    compareBlock.appendChild(compareHeader);

                    const detailSvgs = unitContainer.querySelectorAll(`.detail-svg.${svgClass}`);
                    detailSvgs.forEach(originalSvg => {
                        const clonedSvg = originalSvg.cloneNode(true);

                        clonedSvg.setAttribute("width", "100%");
                        clonedSvg.setAttribute("height", "auto");

                        if (!clonedSvg.hasAttribute("viewBox")) {
                            const width = originalSvg.viewBox?.baseVal?.width || originalSvg.getBoundingClientRect().width;
                            const height = originalSvg.viewBox?.baseVal?.height || originalSvg.getBoundingClientRect().height;
                            clonedSvg.setAttribute("viewBox", `0 0 ${Math.round(width)} ${Math.round(height)}`);
                        }

                        clonedSvg.setAttribute("preserveAspectRatio", "xMidYMid meet");
                        compareBlock.appendChild(clonedSvg);
                    });

                    document.querySelector(".compare-container").appendChild(compareBlock);

                    removeBtn.addEventListener("click", () => {
                        menuItem.remove();
                        compareBlock.remove();
                        comparedItems.delete(compareKey);
                        compareBtnDiv.classList.remove("added-to-compare");
                        compareBtnDiv.textContent = "Add to Compare";
                    });

                    comparedItems.set(compareKey, true);
                    compareBtnDiv.classList.add("added-to-compare");
                    compareBtnDiv.textContent = "✔ Added";

                    const expndSidebar = document.querySelector(".expnd-sidebar");
                    expndSidebar.classList.add("beat-animation");
                    setTimeout(() => {
                        expndSidebar.classList.remove("beat-animation");
                    }, 500);
                });

                wrapperDiv.appendChild(categoryDiv);
                wrapperDiv.appendChild(compareBtnDiv);
                unitContainer.appendChild(wrapperDiv);

                const svgs = createDetailSVG(svgClass, d, sel.fill);
                svgs.forEach(svg => {
                    if (svg) unitContainer.appendChild(svg);
                });

                container.appendChild(unitContainer);
            });
        });
    });
}

function updateArcLayer(selector, newData, innerRadius, outerRadius) {
  const arcGenerator = d3.arc()
    .innerRadius(innerRadius)
    .outerRadius(outerRadius)
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(selector.includes("front") ? 0.02 : 0.1);

  const isSQ = /\.arc-cell-qualification-/.test(selector);
  const isRT = /\.arc-cell-report-/.test(selector);

  const arcGroups = g.selectAll(`${selector}-group`)
    .data(newData, d => d.category);

  const arcGroupsEnter = arcGroups.enter()
    .append("g")
    .attr("class", d => `${selector.replace(".", "")}-group arc-group-${sanitize(d.category)}`)
    .datum(d => d)
    .on("mouseover", function (event, d) {
      d3.select(this)
        .selectAll(`.circle-marker-${sanitize(d.category)}`)
        .attr("fill", "#b3001b")
        .attr("r", 4)
        .style("cursor", "Pointer")
        .style("filter", "drop-shadow(0px 0px 4px red)");
    })
    .on("mouseout", function (event, d) {
      d3.select(this)
        .selectAll(`.circle-marker-${sanitize(d.category)}`)
        .attr("fill", "#000000")
        .attr("r", 3)
        .style("filter", "none");
    });

  arcGroupsEnter.append("path")
    .attr("class", selector.replace(".", ""))
    .classed("arc-cell", true)
    .attr("d", arcGenerator)
    .attr("fill", "white")
    .attr("stroke", "black");

  // 🔁 UPDATE + ENTER merged selection
  const arcGroupsMerged = arcGroupsEnter.merge(arcGroups);

  // Update arc geometry for both existing and new groups
  arcGroupsMerged.select("path").attr("d", arcGenerator);

  // (Re)draw markers for ALL groups (so they reflect new percentages)
  arcGroupsMerged.each(function (d) {
    const group = d3.select(this);

    // remove old markers for this slice
    group.selectAll("circle").remove();

    const numCircles = Math.floor(d.inClassMissingPercentage / 10);
    if (numCircles === 0) return;

    const radii = currentArcRadii[selector];
    const arcRadius = radii
      ? (radii.inner + radii.outer) / 2
      : (innerRadius + outerRadius) / 2;

    const anglePer10Percent = ((d.endAngle - d.startAngle) / 10) - 0.01;

    for (let i = 0; i < numCircles; i++) {
      const angle = d.startAngle + anglePer10Percent * (i + 0.5) + 0.05;

      const subArc = d3.arc()
        .innerRadius(arcRadius - 0.01)
        .outerRadius(arcRadius + 0.01)
        .startAngle(angle - 0.001)
        .endAngle(angle + 0.001);

      const [x, y] = subArc.centroid(d);

      group.append("circle")
        .attr("cx", x)
        .attr("cy", y)
        .attr("r", 3)
        .attr("fill", "#000000")
        .attr("class", `circle-marker-${sanitize(d.category)} marker-id-${sanitize(d.category)}-${i}`)
        .classed("circle-token", true)
        .classed("marker-sq", isSQ)  // ← unchanged
        .classed("marker-rt", isRT); // ← unchanged
    }
  });

  arcGroups.exit().remove();

  function sanitize(str) {
    return str.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
  }
}


function updateCircleMarkers(selector) {
    g.selectAll(`${selector}-group`).each(function (d) {
        const group = d3.select(this);
        const radii = currentArcRadii[selector];
        if (!radii) return;

        const arcRadius = (radii.inner + radii.outer) / 2;
        const anglePer10Percent = ((d.endAngle - d.startAngle) / 10) - 0.01;
        const maxCircles = Math.floor(d.inClassMissingPercentage / 10);

        group.selectAll("circle").each(function (_, i) {
            const angle = d.startAngle + anglePer10Percent * (i + 0.5) + 0.05;
            const subArc = d3.arc()
                .innerRadius(arcRadius - 0.01)
                .outerRadius(arcRadius + 0.01)
                .startAngle(angle - 0.001)
                .endAngle(angle + 0.001);

            const [x, y] = subArc.centroid(d);
            d3.select(this)
                .transition()
                .duration(500)
                .attr("cx", x)
                .attr("cy", y);
        });
    });
}

const tooltip = d3.select("body").append("div")
    .attr("class", "tooltip")
    .style("position", "absolute")
    .style("padding", "6px 10px")
    .style("background", "#333")
    .style("color", "#fff")
    .style("border-radius", "4px")
    .style("font-size", "12px")
    .style("pointer-events", "none")
    .style("opacity", 0);

function updateRadialBars(data) {
    g.selectAll(".background-bar")
        .data(data, d => d.feature)
        .join(
            enter => enter.append("path")
                .attr("class", "background-bar")
                .attr("fill", "#EAF0CE")
                .attr("d", d3.arc()
                    .innerRadius((d, i) => innerRadius + i * 20)
                    .outerRadius((d, i) => innerRadius + (i + 1) * 20)
                    .startAngle(0)
                    .endAngle(3 * Math.PI / 2)
                    .padAngle(0.01)
                    .padRadius(innerRadius)
                ),
            update => update
                .attr("d", d3.arc()
                    .innerRadius((d, i) => innerRadius + i * 20)
                    .outerRadius((d, i) => innerRadius + (i + 1) * 20)
                    .startAngle(0)
                    .endAngle(3 * Math.PI / 2)
                    .padAngle(0.01)
                    .padRadius(innerRadius)
                ),
            exit => exit.remove()
        );


    g.selectAll(".radial-bar")
        .data(data, d => d.feature) // Use key function for stability
        .join(
            enter => enter.append("path")
                .attr("class", "radial-bar")
                .attr("fill", d => radialColorScale(d.missingPercentage))
                .attr("d", radialArc)
                .on("mouseover", function (event, d) {
                    tooltip.transition()
                        .duration(200)
                        .style("opacity", 0.9);
                    tooltip.html(`<strong>${d.feature}</strong><br/>Missing: ${d.missingPercentage.toFixed(1)}%`)
                        .style("left", (event.pageX + 10) + "px")
                        .style("top", (event.pageY - 28) + "px"); 
                })
                .on("mousemove", function (event) {
                    tooltip.style("left", (event.pageX + 10) + "px")
                           .style("top", (event.pageY - 28) + "px");
                })
                .on("mouseout", function () {
                    tooltip.transition()
                        .duration(500)
                        .style("opacity", 0);
                }),
            update => update
                .attr("fill", d => radialColorScale(d.missingPercentage))
                .attr("d", radialArc),
            exit => exit.remove()
        );

    // Labels – same logic can be applied to feature labels and percentage labels
    g.selectAll(".feature-label")
        .data(data, d => d.feature)
        .join(
            enter => enter.append("text")
                .attr("class", "feature-label")
                .attr("transform", (d, i) => {
                    const angle = Math.PI / 2;
                    const x = (innerRadius + (i + 0.5) * 20) * Math.cos(angle) - 35;
                    const y = -(innerRadius + (i + 0.5) * 20) * Math.sin(angle) + 5;
                    return `translate(${x}, ${y})`;
                })
                .style("text-anchor", "middle")
                .style("alignment-baseline", "middle")
                .text(d => {
                    switch (d.feature.toLowerCase()) {
                        case "patient sex": return "Sex";
                        case "patient age": return "Age";
                        case "patient weight": return "Weight";
                        case "patient height": return "Height";
                        default: return d.feature;
                    }
                }),
            update => update
                .attr("transform", (d, i) => {
                    const angle = Math.PI / 2;
                    const x = (innerRadius + (i + 0.5) * 20) * Math.cos(angle) - 35;
                    const y = -(innerRadius + (i + 0.5) * 20) * Math.sin(angle) + 5;
                    return `translate(${x}, ${y})`;
                })
                .text(d => {
                    switch (d.feature.toLowerCase()) {
                        case "patient sex": return "Sex";
                        case "patient age": return "Age";
                        case "patient weight": return "Weight";
                        case "patient height": return "Height";
                        default: return d.feature;
                    }
                }),
            exit => exit.remove()
        );
}

const arcSelectors = [
    "center-total",
    ".radial-bar",
    ".Total-arc-cell",
    ".arc-cell-qualification-1",
    ".arc-cell-qualification-2",
    ".arc-cell-qualification-3",
    ".arc-cell-qualification-4",
    ".arc-cell-qualification-5",
    ".arc-cell-qualification-6",
    ".arc-cell-report-1",
    ".arc-cell-report-2",
    ".arc-cell-report-3",
    ".arc-cell-report-4",
    ".arc-cell-report-5"
];

const radialChartSelectors = [
    ".radial-bar"
];

const categoryColorMap = {
    "Generic Name": "#F9EAC8",
    "Drug Indication": "#EEC1F0",
    "Brand Name": "#BBBBB9",
    "Dosage": "#D5D887",
    "Start Date": "#F7A072",
    "End Date": "#fdbf6f",
    "Treatment Duration": "#65E85E",
    "Drug role" : "#C3E8F7",
    "Dosage Form" : "#FFD8B1",
    "Drug Use Frequency" : "#CDE9D9",
    "Drug Route" : "#C2C2F0"
};

const comparedItems = new Map();

let compareCount = 0;


function handleArcClick(event) {
    chosenCountries = chosenCountries == undefined || chosenCountries == "" ? "Overall" : chosenCountries;
    const arc = event.currentTarget;;
    const isSelected = arc.classList.contains("selected");
    console.log("Selected State : " ,isSelected)

    const arcClass = arc.classList[0]; 
    const container = document.querySelector(".detail-container");

    const data = d3.select(arc).datum();
    const cat = data.category
    const type = data.class
    const sanitizedCat = cat.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
    const arcFill = d3.select(arc).attr("fill");
    const svgClass = `arc-detail-${arcClass}-${sanitizedCat}`;

    const unitContainer = document.createElement("div");
    unitContainer.classList.add("Detail-wrapper")

    if (!isSelected) {
        d3.select(arc).classed("selected", true);
    
        // Create the wrapper div
        const wrapperDiv = document.createElement("div");
        wrapperDiv.classList.add("detail-header", svgClass)
    
        // Create the category-text div and add the <p> inside it
        const categoryDiv = document.createElement("div");
        categoryDiv.classList.add("category-text");
    
        const titleText = document.createElement("p");
        titleText.textContent = `${cat} > ${type}`;
        titleText.classList.add("detail-text", svgClass);
        categoryDiv.appendChild(titleText);
    
        // Create the compare-btn div
        const compareBtnDiv = document.createElement("div");
        const compareKey = `${chosenCountries}|${cat}|${type}`;
        const alreadyCompared = comparedItems.has(compareKey);
        const sanitizedCat = cat.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
        const sanitizedtype = type.replace(/\s+/g, '-').replace(/[^\w-]/g, '');
        compareBtnDiv.classList.add(`${sanitizedCat}-${sanitizedtype}-compare-btn`, "compare-btn");

        compareBtnDiv.textContent = alreadyCompared ? "✔ Added" : "Add to Compare";
        compareBtnDiv.classList.add(`${sanitizedCat}-${sanitizedtype}-compare-btn`, "compare-btn");

        if (alreadyCompared) {
            compareBtnDiv.classList.add("added-to-compare");
            compareBtnDiv.style.cursor = "default";
        }
        compareBtnDiv.addEventListener("click", function () {
        
            if (compareBtnDiv.classList.contains("added-to-compare")) return;
        
            const currentIndex = document.querySelectorAll(".compare-menu .compare-label").length + 1;
            const compareText = `${chosenCountries} > ${cat} > ${type}`;
        
            
            const menuItem = document.createElement("div");
            menuItem.classList.add("compare-label");

            const menuText = document.createElement("span");
            menuText.classList.add("menuText")
            menuText.textContent = `${currentIndex}.`;

            const menuCountryText = document.createElement("span");
            menuCountryText.classList.add("countryText")
            const displayCountry = chosenCountries && chosenCountries.length > 0 ? chosenCountries : "Overall";
            menuCountryText.textContent = `${displayCountry}`
            menuText.appendChild(menuCountryText)

            const menuCategoryText = document.createElement("span");
            menuCategoryText.classList.add("categoryText")
            menuCategoryText.textContent = `>${cat}`
            menuText.appendChild(menuCategoryText)

            const menuClassText = document.createElement("span");
            menuClassText.classList.add("classText")
            menuClassText.textContent = `>${type}`
            menuText.appendChild(menuClassText)

            const removeBtn = document.createElement("span");
            removeBtn.textContent = "✕";
            removeBtn.classList.add("remove-compare-btn");

            menuItem.appendChild(menuText);
            menuItem.appendChild(removeBtn);
            document.querySelector(".compare-menu").appendChild(menuItem);

            const compareKey = `${chosenCountries}|${cat}|${type}`;
            comparedItems.set(compareKey, true);
        
            // === Create Compare Block ===
            const compareBlock = document.createElement("div");
            compareBlock.classList.add("compare-block");
        
            const compareHeader = document.createElement("p");
            compareHeader.textContent = `${currentIndex}. ${compareText}`;
            compareHeader.classList.add("compare-block-label");
            compareBlock.appendChild(compareHeader);
        
            const detailSvgs = container.querySelectorAll(`.detail-svg.${svgClass}`);
            detailSvgs.forEach(originalSvg => {
                const clonedSvg = originalSvg.cloneNode(true);
            
                // Fix responsiveness: Ensure SVG stretches to container
                clonedSvg.setAttribute("width", "100%");
                clonedSvg.setAttribute("height", "auto");
            
                // Fix scaling: Add or override viewBox if not present
                if (!clonedSvg.hasAttribute("viewBox")) {
                    const width = originalSvg.viewBox?.baseVal?.width || originalSvg.getBoundingClientRect().width;
                    const height = originalSvg.viewBox?.baseVal?.height || originalSvg.getBoundingClientRect().height;
                    clonedSvg.setAttribute("viewBox", `0 0 ${Math.round(width)} ${Math.round(height)}`);
                }
            
                // Preserve aspect ratio (centered, scaled)
                clonedSvg.setAttribute("preserveAspectRatio", "xMidYMid meet");
            
                compareBlock.appendChild(clonedSvg);
            });
        
            document.querySelector(".compare-container").appendChild(compareBlock);
            removeBtn.addEventListener("click", () => {
                menuItem.remove();
                document.querySelectorAll(".compare-menu .compare-label").forEach((el, idx) => {
                    const menuText = el.querySelector(".menuText");
                    if (menuText) {
                        // Clear only the first text node (index number)
                        menuText.childNodes.forEach((node, nodeIdx) => {
                            if (nodeIdx === 0 && node.nodeType === Node.TEXT_NODE) {
                                node.textContent = `${idx + 1}. `;
                            }
                        });
                    }
                });
                document.querySelectorAll(".compare-container .compare-block").forEach((block, idx) => {
                    const header = block.querySelector(".compare-block-label");
                    if (header) {
                        const parts = header.textContent.split(". ");
                        header.textContent = `${idx + 1}. ${parts.slice(1).join(". ")}`;
                    }
                });
                compareBlock.remove();
                comparedItems.delete(compareKey);
                compareBtnDiv.classList.remove("added-to-compare");
                compareBtnDiv.textContent = "Add to Compare";
            });
        
            // === Update button style and text ===
            compareBtnDiv.classList.add("added-to-compare");
            compareBtnDiv.textContent = "✔ Added";

            const expndSidebar = document.querySelector(".expnd-sidebar");
                    expndSidebar.classList.add("beat-animation");
                    setTimeout(() => {
                        expndSidebar.classList.remove("beat-animation");
                    }, 500);
        });
    
        // Append both inner divs to the wrapper
        wrapperDiv.appendChild(categoryDiv);
        wrapperDiv.appendChild(compareBtnDiv);

        unitContainer.appendChild(wrapperDiv)
    
        const svgs = createDetailSVG(svgClass, data, arcFill);
        svgs.forEach(svg => {
            if (svg) unitContainer.appendChild(svg);
        });

        container.appendChild(unitContainer);
    }else {
        d3.select(arc).classed("selected", false);
        const existingSVGs = container.querySelectorAll(`.detail-svg.${svgClass}`);
        existingSVGs.forEach(svg => svg.remove());
        const existingText = container.querySelector(`.detail-header.${svgClass}`);
        if (existingText) {
            existingText.remove();
        }
    }
    updateFilterVisibility();
}

if (!document.querySelector("#age-bar-tooltip")) {
    const barTooltip = document.createElement("div");
    barTooltip.id = "age-bar-tooltip";
    barTooltip.style.position = "absolute";
    barTooltip.style.background = "white";
    barTooltip.style.border = "1px solid #ccc";
    barTooltip.style.padding = "4px 8px";
    barTooltip.style.borderRadius = "4px";
    barTooltip.style.fontSize = "11px";
    barTooltip.style.boxShadow = "0 2px 6px rgba(0,0,0,0.15)";
    barTooltip.style.pointerEvents = "none";
    barTooltip.style.zIndex = "9999";
    barTooltip.style.display = "none";
    document.body.appendChild(barTooltip);
}

function createDetailSVG(className, data, fillColor) {

    const parentElement = d3.select(".detail-container");
    const parentWidth = parentElement.node().getBoundingClientRect().width;

    // First SVG: Total Missing Percentage In Class
    const svg1 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg1.setAttribute("width", "100%");
    svg1.setAttribute("height", 30);
    svg1.classList.add("detail-svg", className);

    const detailColor = RadialTotalColor; 
    const colorScaleDetailsvg1 = d3.scaleLinear()
    .domain([0, 100]) 
    .range([d3.color(detailColor).brighter(3), d3.color(detailColor).darker(3)]); 

    const rect1 = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect1.setAttribute("width", "100%");
    rect1.setAttribute("height", 30);
    rect1.setAttribute("stroke", "black");
    rect1.setAttribute("stroke-width", 1);
    rect1.setAttribute("fill", colorScaleDetailsvg1(data.inClassMissingPercentage));
    svg1.appendChild(rect1);

    const inClassMissingPercentage = data.inClassMissingPercentage || 0;

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", "50%");
    text.setAttribute("y", "50%");
    text.setAttribute("dominant-baseline", "middle");
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("fill", "black");
    text.setAttribute("font-weight", "bold");
    text.setAttribute("font-size", "16px");
    text.textContent = `${inClassMissingPercentage.toFixed(3)}%`;

    svg1.appendChild(text);

    parentElement.node().appendChild(svg1);
    const svgWidth = svg1.getBoundingClientRect().width;


    // Second SVG: Seriousness distribution
    const svg2 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg2.setAttribute("width", "100%");
    svg2.setAttribute("height", 30);
    svg2.classList.add("detail-svg", className);
    svg2.classList.add("SeriousDistSVG", className);
    if (document.querySelector("#serious-filter").checked == false){
        svg2.style.display = "none";
    }

    const seriousnessLabels = isCanadaMode 
    ?{
        "1" : "Serious",
        "2" : "Non-Serious"
    }
    :{
        "1.0": "Serious",
        "2.0": "Non-Serious"
    };

    const seriousDist = data.seriousDist || {};
    const total = Object.values(seriousDist).reduce((sum, count) => sum + count, 0);
    let offset = 0;
    const seriousnessColors = isCanadaMode 
    ?{
        "1" : "#f58a8a",
        "2" : "#fde698"
    } 
    :{
        "1.0": "#f58a8a",  // Yellow
        "2.0": "#fde698"   // Red
    };

    for (const [key, count] of Object.entries(seriousDist)) {
        const width = (count / total) * svgWidth;

        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", offset);
        rect.setAttribute("width", width);
        rect.setAttribute("height", 30);
        rect.setAttribute("fill", seriousnessColors[key] || "#d1d5db");
        rect.setAttribute("stroke", "black");
        rect.setAttribute("stroke-width", 1);
        svg2.appendChild(rect);

        const percent = ((count / total) * 100).toFixed(0);
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", offset + width / 2);
        text.setAttribute("y", 20);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("fill", "black");
        text.setAttribute("font-weight", "bold");
        const label = seriousnessLabels[key] || key;
        text.textContent = `${label}: ${percent}%`;
        if (width > 150) {
            svg2.appendChild(text);
        }

        offset += width;
    }
    // Third SVG : Sex Distribution
    const svgSex = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgSex.setAttribute("width", "100%");
    svgSex.setAttribute("height", 30);
    svgSex.classList.add("detail-svg", className);
    svgSex.classList.add("SexDistSVG", className);
    if (document.querySelector("#sex-filter") && document.querySelector("#sex-filter").checked === false) {
        svgSex.style.display = "none";
    }

    const sexDist = data.sexDist || {};
    const sexTotal = Object.values(sexDist).reduce((sum, count) => sum + count, 0);
    let sexOffset = 0;
    const sexColors = isCanadaMode 
    ?{
        "1" : "#aacffc",
        "2" : "#fab9db"
    }
    :{
        "1.0": "#aacffc",  
        "2.0": "#fab9db"   
    };
    const iconPaths = isCanadaMode 
    ?{
        "1": "/assets/male.png",  
        "2": "/assets/female.png" 
    }
    :{
        "1.0": "assets/male.png",  
        "2.0": "assets/female.png" 
    };

    for (const [key, count] of Object.entries(sexDist)) {
        const width = (count / sexTotal) * svgWidth;
    
        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", sexOffset);
        rect.setAttribute("width", width);
        rect.setAttribute("height", 30);
        rect.setAttribute("fill", sexColors[key] || "#d1d5db");
        rect.setAttribute("stroke", "black");
        rect.setAttribute("stroke-width", 1);
        svgSex.appendChild(rect);
    
        const percent = ((count / sexTotal) * 100).toFixed(0);
    
        if (width > 50) {
            // Add image icon
            const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
            image.setAttribute("href", iconPaths[key]);
            image.setAttribute("x", sexOffset + width / 2 - 20); // Position left of text
            image.setAttribute("y", 7); // Vertical alignment
            image.setAttribute("width", 14);
            image.setAttribute("height", 14);
            svgSex.appendChild(image);
    
            // Add percentage text
            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", sexOffset + width / 2 + 2);
            text.setAttribute("y", 20);
            text.setAttribute("text-anchor", "start");
            text.setAttribute("fill", "black");
            text.setAttribute("font-weight", "bold");
            text.textContent = `${percent}%`;
            svgSex.appendChild(text);
        }
    
        sexOffset += width;
    }

    //Fourth SVG : Age distribution Histogram
    const svg3 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg3.setAttribute("width", "100%");
    svg3.setAttribute("height", 250);
    svg3.classList.add("detail-svg", "AgeDistSVG", className);

    const rectWidth = parentElement.node().getBoundingClientRect().width;
    const rectHeight = 200;
    const margin = { top: 10, right: 10, bottom: 30, left: 40 };

    const ageData = Object.entries(data.ageDist || {}).map(([age, freq]) => ({
        age: +age,
        freq: +freq
    }));

    if (ageData.length > 0 && d3.max(ageData, d => d.freq) > 0) {
        const xScale = d3.scaleLinear()
            .domain([0, 110])
            .range([margin.left, rectWidth - margin.right]);

        const yScale = d3.scaleLinear()
            .domain([0, d3.max(ageData, d => d.freq)])
            .range([rectHeight - margin.bottom, margin.top]);

        const maxBarWidth = 10;  // or 8 if you want tighter bars
        const barCount = ageData.length;
        const rawBarWidth = (rectWidth - margin.left - margin.right) / barCount;
        const barWidth = Math.min(rawBarWidth, maxBarWidth);
        let isGroupedView = false

        const ageGroups = [
            { label: "0-1 Month",          range: [0, 0.08],   color: "#fca5a5" },  // up to ~2.5 weeks
            { label: "2 Month - 1 Year",   range: [0.08, 1],    color: "#fdba74" },
            { label: "3 - 11 Year",        range: [3, 11],      color: "#fcd34d" },
            { label: "12 - 17 Year",       range: [12, 17],     color: "#86efac" },
            { label: "18 - 64 Year",       range: [18, 64],     color: "#60a5fa" },
            { label: "65 - 85 Year",       range: [65, 85],     color: "#c084fc" },
            { label: ">85 Year",           range: [86, 110], color: "#f472b6" }
        ];
        
        function getAgeGroupColor(age) {
            const group = ageGroups.find(g => age >= g.range[0] && age <= g.range[1]);
            return group ? group.color : "#d1d5db"; // default gray if not found
        }  
        
        // Create a wrapper div using foreignObject to allow styled HTML inside SVG
        const foreignObject = document.createElementNS("http://www.w3.org/2000/svg", "foreignObject");
        foreignObject.setAttribute("x", 0);
        foreignObject.setAttribute("y", 0);
        foreignObject.setAttribute("width", "100%");
        foreignObject.setAttribute("height", 40); // Enough height for row
        foreignObject.setAttribute("class", "histogram-toolbar-container");

        // HTML content inside SVG
        const wrapperDiv = document.createElement("div");
        wrapperDiv.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
        wrapperDiv.style.display = "flex";
        wrapperDiv.style.justifyContent = "space-between";
        wrapperDiv.style.alignItems = "center";
        wrapperDiv.style.height = "100%";
        wrapperDiv.classList.add("histogram-toolbar");

        // 🔸 Left: legend icon with hover tooltip
        const legendIconWrapper = document.createElement("div");
        legendIconWrapper.style.position = "relative";
        legendIconWrapper.style.display = "inline-block";

        const legendIcon = document.createElement("div");
        legendIcon.innerHTML = "&#x2753;";
        legendIcon.title = ""; // remove native tooltip
        legendIcon.style.cursor = "pointer";
        legendIcon.style.padding = "4px 8px";
        legendIcon.style.border = "1px solid #ccc";
        legendIcon.style.borderRadius = "4px";
        legendIcon.classList.add("legend-icon");

        // Tooltip box (hidden by default)
        if (!document.querySelector("#global-legend-tooltip")) {
            const globalTooltip = document.createElement("div");
            globalTooltip.id = "global-legend-tooltip";
            globalTooltip.style.position = "absolute";
            globalTooltip.style.background = "white";
            globalTooltip.style.border = "1px solid #ccc";
            globalTooltip.style.padding = "6px 8px";
            globalTooltip.style.fontSize = "10px";
            globalTooltip.style.borderRadius = "4px";
            globalTooltip.style.boxShadow = "0 2px 6px rgba(0,0,0,0.15)";
            globalTooltip.style.zIndex = "9999";
            globalTooltip.style.display = "none";
            globalTooltip.innerHTML = `
                <div style="font-weight:bold; margin-bottom:4px;">Age Groups</div>
                <div style="display:flex;align-items:center;margin-bottom:2px;">
                    <span style="width:12px;height:12px;background:#fca5a5;margin-right:6px;border:1px solid #ccc;"></span> 0–1 Month
                </div>
                <div style="display:flex;align-items:center;margin-bottom:2px;">
                    <span style="width:12px;height:12px;background:#fdba74;margin-right:6px;border:1px solid #ccc;"></span> 2 Months–1 Year
                </div>
                <div style="display:flex;align-items:center;margin-bottom:2px;">
                    <span style="width:12px;height:12px;background:#fcd34d;margin-right:6px;border:1px solid #ccc;"></span> 3–11 Years
                </div>
                <div style="display:flex;align-items:center;margin-bottom:2px;">
                    <span style="width:12px;height:12px;background:#86efac;margin-right:6px;border:1px solid #ccc;"></span> 12–17 Years
                </div>
                <div style="display:flex;align-items:center;margin-bottom:2px;">
                    <span style="width:12px;height:12px;background:#60a5fa;margin-right:6px;border:1px solid #ccc;"></span> 18–64 Years
                </div>
                <div style="display:flex;align-items:center;margin-bottom:2px;">
                    <span style="width:12px;height:12px;background:#c084fc;margin-right:6px;border:1px solid #ccc;"></span> 65–85 Years
                </div>
                <div style="display:flex;align-items:center;">
                    <span style="width:12px;height:12px;background:#f472b6;margin-right:6px;border:1px solid #ccc;"></span> >85 Years
                </div>
            `;
            document.body.appendChild(globalTooltip);
        }

        const globalTooltip = document.querySelector("#global-legend-tooltip");

        // Tooltip behavior using body-level element
        legendIcon.addEventListener("mouseenter", (e) => {
            globalTooltip.style.display = "block";
            globalTooltip.style.left = `${e.pageX + 10}px`;
            globalTooltip.style.top = `${e.pageY + 10}px`;
        });

        legendIcon.addEventListener("mousemove", (e) => {
            globalTooltip.style.left = `${e.pageX + 10}px`;
            globalTooltip.style.top = `${e.pageY + 10}px`;
        });

        legendIcon.addEventListener("mouseleave", () => {
            globalTooltip.style.display = "none";
        });

        // Assemble icon + tooltip
        legendIconWrapper.appendChild(legendIcon);

        // 🔸 Center: title
        const title = document.createElement("div");
        title.textContent = "Age Distribution";
        title.style.fontWeight = "bold";
        title.style.fontSize = "12px";

        // 🔸 Right: toggle button (non-functional for now)
        const toggleBtn = document.createElement("div");
        toggleBtn.textContent = "View by Age Groups";
        toggleBtn.style.padding = "4px 8px";
        toggleBtn.style.cursor = "pointer";
        toggleBtn.style.fontSize = "12px";
        toggleBtn.classList.add("age-toggle-btn");

        // Assemble
        wrapperDiv.appendChild(legendIconWrapper);
        wrapperDiv.appendChild(title);
        wrapperDiv.appendChild(toggleBtn);
        foreignObject.appendChild(wrapperDiv);

        // Append to SVG
        svg3.appendChild(foreignObject);


        const barTooltip = document.querySelector("#age-bar-tooltip");

        ageData.forEach(d => {
            const group = ageGroups.find(g => d.age >= g.range[0] && d.age <= g.range[1]);
            const originalColor = getAgeGroupColor(d.age);

            const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            const spacing = 2;
            const effectiveWidth = barWidth - spacing;

            bar.setAttribute("x", xScale(d.age) - effectiveWidth / 2);
            bar.setAttribute("y", yScale(d.freq) + 53);
            bar.setAttribute("width", effectiveWidth);
            bar.setAttribute("height", rectHeight - margin.bottom - yScale(d.freq));
            bar.setAttribute("fill", originalColor);
            bar.setAttribute("class", "hist-bar raw-view-bar");

            // Hover events
            bar.addEventListener("mouseenter", (e) => {
                bar.setAttribute("fill", "#000"); // highlight color
                barTooltip.innerHTML = `
                    <div><strong>Age:</strong> ${d.age}</div>
                    <div><strong>Age Group:</strong> ${group?.label || "Unknown"}</div>
                    <div><strong>Frequency:</strong> ${d.freq}</div>
                `;
                barTooltip.style.display = "block";
            });            

            bar.addEventListener("mousemove", (e) => {
                barTooltip.style.left = `${e.pageX + 10}px`;
                barTooltip.style.top = `${e.pageY - 30}px`;
            });

            bar.addEventListener("mouseleave", () => {
                bar.setAttribute("fill", originalColor);
                barTooltip.style.display = "none";
            });

            svg3.appendChild(bar);
        });


        // Add white x-axis background box
        const xBox = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        xBox.setAttribute("x", 0);
        xBox.setAttribute("y", rectHeight - margin.bottom + 55);
        xBox.setAttribute("width", "100%");
        xBox.setAttribute("height", 25);
        xBox.setAttribute("fill", "white");
        xBox.setAttribute("stroke", "black");
        xBox.setAttribute("stroke-width", 1);
        svg3.appendChild(xBox);

        // Add x-axis labels
        const ticks = xScale.ticks(10);
        ticks.forEach(tick => {
            const x = xScale(tick);
            const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
            label.setAttribute("x", x);
            label.setAttribute("y", rectHeight - margin.bottom + 70);
            label.setAttribute("text-anchor", "middle");
            label.setAttribute("font-size", "10px");
            label.setAttribute("class", "x-label raw-x-label");
            label.textContent = tick;
            svg3.appendChild(label);
        });

        const groupedAgeData = ageGroups.map(group => {
            const freq = ageData.reduce((sum, d) => {
                return d.age >= group.range[0] && d.age <= group.range[1]
                    ? sum + d.freq
                    : sum;
            }, 0);
            return {
                label: group.label,
                freq: freq,
                color: group.color
            };
        });

        toggleBtn.addEventListener("click", () => {
            isGroupedView = !isGroupedView;
        
            // Remove all existing bars and x-axis labels
            svg3.querySelectorAll(".raw-view-bar, .age-group-bar, .x-label").forEach(el => el.remove());
        
            if (isGroupedView) {
                // Grouped Age View
        
                const maxFreq = d3.max(groupedAgeData, d => d.freq);
                const groupScale = d3.scaleBand()
                    .domain(groupedAgeData.map(d => d.label))
                    .range([margin.left, rectWidth - margin.right])
                    .padding(0.2);
        
                const yScaleGrouped = d3.scaleLinear()
                    .domain([0, maxFreq])
                    .range([rectHeight - margin.bottom, margin.top]);
        
                groupedAgeData.forEach(d => {
                    const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
                    bar.setAttribute("x", groupScale(d.label));
                    bar.setAttribute("y", yScaleGrouped(d.freq) + 53);
                    bar.setAttribute("width", groupScale.bandwidth());
                    bar.setAttribute("height", rectHeight - margin.bottom - yScaleGrouped(d.freq));
                    bar.setAttribute("fill", d.color);
                    bar.setAttribute("class", "age-group-bar");
        
                    bar.addEventListener("mouseenter", (e) => {
                        barTooltip.innerHTML = `
                            <div><strong>Age Group:</strong> ${d.label}</div>
                            <div><strong>Frequency:</strong> ${d.freq}</div>
                        `;
                        barTooltip.style.display = "block";
                    });
        
                    bar.addEventListener("mousemove", (e) => {
                        barTooltip.style.left = `${e.pageX + 10}px`;
                        barTooltip.style.top = `${e.pageY - 30}px`;
                    });
        
                    bar.addEventListener("mouseleave", () => {
                        barTooltip.style.display = "none";
                    });
        
                    svg3.appendChild(bar);
                });
        
                // Grouped X-axis labels
                groupedAgeData.forEach(d => {
                    const x = groupScale(d.label) + groupScale.bandwidth() / 2;
                    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
                    label.setAttribute("x", x);
                    label.setAttribute("y", rectHeight - margin.bottom + 70);
                    label.setAttribute("text-anchor", "middle");
                    label.setAttribute("font-size", "10px");
                    label.setAttribute("class", "x-label grouped-x-label");
                    label.textContent = d.label;
                    svg3.appendChild(label);
                });
        
                toggleBtn.textContent = "View by Age";
        
            } else {
                // Return to raw age histogram view
                ageData.forEach(d => {
                    const group = ageGroups.find(g => d.age >= g.range[0] && d.age <= g.range[1]);
                    const originalColor = getAgeGroupColor(d.age);
        
                    const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
                    const spacing = 2;
                    const effectiveWidth = barWidth - spacing;
        
                    bar.setAttribute("x", xScale(d.age) - effectiveWidth / 2);
                    bar.setAttribute("y", yScale(d.freq) + 53);
                    bar.setAttribute("width", effectiveWidth);
                    bar.setAttribute("height", rectHeight - margin.bottom - yScale(d.freq));
                    bar.setAttribute("fill", originalColor);
                    bar.setAttribute("class", "raw-view-bar");
        
                    bar.addEventListener("mouseenter", (e) => {
                        bar.setAttribute("fill", "#000"); // highlight
                        barTooltip.innerHTML = `
                            <div><strong>Age:</strong> ${d.age}</div>
                            <div><strong>Age Group:</strong> ${group?.label || "Unknown"}</div>
                            <div><strong>Frequency:</strong> ${d.freq}</div>
                        `;
                        barTooltip.style.display = "block";
                    });
        
                    bar.addEventListener("mousemove", (e) => {
                        barTooltip.style.left = `${e.pageX + 10}px`;
                        barTooltip.style.top = `${e.pageY - 30}px`;
                    });
        
                    bar.addEventListener("mouseleave", () => {
                        bar.setAttribute("fill", originalColor); // ❌ This doesn't exist here
                        barTooltip.style.display = "none";
                    });
        
                    svg3.appendChild(bar);
                });
        
                // Re-draw x-axis
                const ticks = xScale.ticks(10);
                ticks.forEach(tick => {
                    const x = xScale(tick);
                    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
                    label.setAttribute("x", x);
                    label.setAttribute("y", rectHeight - margin.bottom + 70);
                    label.setAttribute("text-anchor", "middle");
                    label.setAttribute("font-size", "10px");
                    label.setAttribute("class", "x-label raw-x-label");
                    label.textContent = tick;
                    svg3.appendChild(label);
                });
        
                toggleBtn.textContent = "View by Age Groups";
            }
        });
    }

    if (document.querySelector("#age-filter").checked === false) {
        svg3.style.display = "none";
    }

    //Fifth SVG : Source Qualification & Report Type Distribution SVGs

    // ===== Fifth SVG : Source Qualification & Report Type =====
    if (
    data.category === "Patient Sex" ||
    data.category === "Patient Weight" ||
    data.category === "Patient Age" ||
    data.category === "Total" ||
    (isCanadaMode && data.category === "Patient Height")
    ) {
    // Use the measured width you already computed at the top of createDetailSVG
    const W = parentWidth;
    const H = 75, headerH = 25, labelH = 20, cellH = 30;
    const heat = d3.scaleSequential(d3.interpolateBlues).domain([0, 100]);
    const isCanada = (typeof isCanadaMode !== "undefined")
        ? !!isCanadaMode
        : !!window.isCanadaMode;

    // --- Ordering + labels per mode ---
    const rtOrder = isCanada
        ? ['Spontaneous', 'Study', 'Published', 'Other', 'Unknown']
        : ['1', '2', '3', '4'];

    const rtLabel = isCanada
        ? {
            'Spontaneous': 'Spontaneous',
            'Study': 'Study',
            'Published': 'Published',
            'Other': 'Other',
            'Unknown': 'Unknown'
        }
        : {
            '1': 'Spontaneous',
            '2': 'Report from study',
            '3': 'Other',
            '4': 'Not available to sender'
        };

    const sqOrder = isCanada
        ? ['Physician', 'Pharmacist', 'Other health professional', 'Nurse', 'Lawyer', 'Consumer/other non-health professional']
        : ['1', '2', '3', '4', '5'];

    const sqLabel = isCanada
        ? {
            'Physician': 'Physician',
            'Pharmacist': 'Pharmacist',
            'Other health professional': 'Other health professional',
            'Nurse': 'Nurse',
            'Lawyer': 'Lawyer',
            'Consumer/other non health professional': 'Consumer / non-health'
        }
        : {
            '1': 'Physician',
            '2': 'Pharmacist',
            '3': 'Other health professional',
            '4': 'Lawyer',
            '5': 'Consumer / non-health'
        };

    // Keep whatever keys exist in data, but show them in the preferred order first
    function orderedKeys(obj, order) {
        const present = Object.keys(obj || {}).map(k => String(k).trim());
        const inOrder = order.filter(k => present.includes(k));
        const extras = present.filter(k => !order.includes(k));
        return [...inOrder, ...extras];
    }

    function drawRow(title, dataObj, order, labelMap, typeClass) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", H);
        svg.classList.add("detail-svg", className);
        if (typeClass) svg.classList.add(typeClass);
        parentElement.node().appendChild(svg);

        // Header
        const hdr = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        hdr.setAttribute("x", 0);
        hdr.setAttribute("y", 0);
        hdr.setAttribute("width", W);
        hdr.setAttribute("height", headerH);
        hdr.setAttribute("fill", HeaderTitleBackgroundColor);
        hdr.setAttribute("stroke", "black");
        svg.appendChild(hdr);

        const hdrTxt = document.createElementNS("http://www.w3.org/2000/svg", "text");
        hdrTxt.setAttribute("x", W / 2);
        hdrTxt.setAttribute("y", headerH / 2);
        hdrTxt.setAttribute("text-anchor", "middle");
        hdrTxt.setAttribute("dominant-baseline", "middle");
        hdrTxt.setAttribute("fill", "black");
        hdrTxt.setAttribute("font-size", "12px");
        hdrTxt.textContent = title;
        svg.appendChild(hdrTxt);

        const keys = orderedKeys(dataObj, order);
        const cols = Math.max(keys.length, 1);
        const cellW = W / cols;

        // Labels row
        let x = 0;
        keys.forEach(k => {
        const labRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        labRect.setAttribute("x", x);
        labRect.setAttribute("y", headerH);
        labRect.setAttribute("width", cellW);
        labRect.setAttribute("height", labelH);
        labRect.setAttribute("fill", "#D6CAB2");
        labRect.setAttribute("stroke", "black");
        svg.appendChild(labRect);

        const labTxt = document.createElementNS("http://www.w3.org/2000/svg", "text");
        labTxt.setAttribute("x", x + cellW / 2);
        labTxt.setAttribute("y", headerH + labelH / 2 + 1);
        labTxt.setAttribute("text-anchor", "middle");
        labTxt.setAttribute("dominant-baseline", "middle");
        labTxt.setAttribute("fill", "black");
        labTxt.setAttribute("font-size", "10px");
        labTxt.textContent = labelMap[String(k)] || String(k);
        svg.appendChild(labTxt);

        x += cellW;
        });

        // Values row
        x = 0;
        keys.forEach(k => {
        const v = Number(dataObj?.[k]) || 0;

        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", x);
        rect.setAttribute("y", headerH + labelH);
        rect.setAttribute("width", cellW);
        rect.setAttribute("height", cellH);
        rect.setAttribute("fill", heat(v));
        rect.setAttribute("stroke", "black");
        svg.appendChild(rect);

        const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
        t.setAttribute("x", x + cellW / 2);
        t.setAttribute("y", headerH + labelH + cellH / 2);
        t.setAttribute("text-anchor", "middle");
        t.setAttribute("dominant-baseline", "middle");
        t.setAttribute("fill", v > 40 ? "white" : "black");
        t.setAttribute("font-size", "10px");
        t.textContent = `${v.toFixed(1)}%`;
        svg.appendChild(t);

        x += cellW;
        });

        return svg;
    }

    // Report Type
    const svgReport = drawRow(
        "Report Type",
        data.reportTypeMissing || {},
        rtOrder,
        rtLabel,
        "reportTDist"
    );
    if (document.querySelector("#reportt-filter") && document.querySelector("#reportt-filter").checked === false) {
        svgReport.style.display = "none";
    }

    // Source Qualification
    const svgSource = drawRow(
        "Source Qualification",
        data.sourceQualificationMissing || {},
        sqOrder,
        sqLabel,
        "sourceDist"
    );
    if (document.querySelector("#sq-filter") && document.querySelector("#sq-filter").checked === false) {
        svgSource.style.display = "none";
    }

    return [svg3, svg1, svg2, svgSex, svgReport, svgSource];
    }

    return [svg3, svg1, svg2, svgSex];
}

function updateFilterVisibility() {
    const isSelected = arcSelectors.some(selector => {
        return document.querySelector(selector + ".selected") !== null;
    });

    const filterContainer = document.getElementById("detail-filters-container");
    filterContainer.style.display = isSelected ? "block" : "none";

    const isRadialSelected = radialChartSelectors.some(selector => {
        return document.querySelector(selector + ".selected") !== null;
    });

    const radialFilters = document.getElementsByClassName("radial-detail-filter");
    for (const filter of radialFilters) {
        filter.style.display = isRadialSelected ? "flex" : "none";
    }
}

const radialArc = d3.arc()
    .innerRadius((d, i) => innerRadius + i * 20)
    .outerRadius((d, i) => innerRadius + (i + 1) * 20)
    .startAngle(0)
    .endAngle(d => (d.missingPercentage / 100) * maxAngle)
    .padAngle(0.01)
    .padRadius(innerRadius);

const radialColor = RadialTotalColor; 
const radialColorScale = d3.scaleLinear()
    .domain([0, 100]) 
    .range([d3.color(radialColor).brighter(3), d3.color(radialColor).darker(3)]);

const maxAngle = 3 * Math.PI / 2;

const backgroundArc = d3.arc()
    .innerRadius((d, i) => innerRadius + i * 20)
    .outerRadius((d, i) => innerRadius + (i + 1) * 20)
    .startAngle(0)
    .endAngle(maxAngle)
    .padAngle(0.01)
    .padRadius(innerRadius);

const categoryArc = d3.arc()
    .innerRadius(isCanadaMode ? outerRadius + 40 : outerRadius + 20)
    .outerRadius(isCanadaMode ? outerRadius + 70 : outerRadius + 50)
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.02);

const frontCategoryArc = d3.arc()
    .innerRadius(isCanadaMode ? outerRadius + 69 : outerRadius + 48)
    .outerRadius(isCanadaMode ? outerRadius + 100 : outerRadius + 75)
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.02);

const arcCell = d3.arc()
    .innerRadius(outerRadius + 105)
    .outerRadius(outerRadius + 115)
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

let arcCellQualification1 = d3.arc()
    .innerRadius(outerRadius + 640)  
    .outerRadius(outerRadius + 650)  
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellQualification2 = d3.arc()
    .innerRadius(outerRadius + 655)  
    .outerRadius(outerRadius + 665) 
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellQualification3 = d3.arc()
    .innerRadius(outerRadius + 670) 
    .outerRadius(outerRadius + 680)  
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellQualification4 = d3.arc()
    .innerRadius(outerRadius + 685) 
    .outerRadius(outerRadius + 695)  
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellQualification5 = d3.arc()
    .innerRadius(outerRadius + 700)  
    .outerRadius(outerRadius + 710) 
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellQualification6 = d3.arc()
    .innerRadius(outerRadius + 715)
    .outerRadius(outerRadius + 725)
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellReport1 = d3.arc()
    .innerRadius(outerRadius + 735)  
    .outerRadius(outerRadius + 745) 
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellReport2 = d3.arc()
    .innerRadius(outerRadius + 750) 
    .outerRadius(outerRadius + 760) 
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellReport3 = d3.arc()
    .innerRadius(outerRadius + 765)  
    .outerRadius(outerRadius + 775) 
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellReport4 = d3.arc()
    .innerRadius(outerRadius + 780)  
    .outerRadius(outerRadius + 790) 
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const arcCellReport5 = d3.arc()
    .innerRadius(outerRadius + 825)
    .outerRadius(outerRadius + 835)
    .startAngle(d => d.startAngle)
    .endAngle(d => d.endAngle)
    .padAngle(0.1);

const currentArcRadii = {
    ".arc-cell-qualification-1": { inner: outerRadius + 640, outer: outerRadius + 650 },
    ".arc-cell-qualification-2": { inner: outerRadius + 655, outer: outerRadius + 665 },
    ".arc-cell-qualification-3": {inner: outerRadius + 670, outer: outerRadius + 680},
    ".arc-cell-qualification-4": {inner: outerRadius + 685, outer: outerRadius + 695},
    ".arc-cell-qualification-5": {inner: outerRadius + 700, outer: outerRadius + 710},
    ".arc-cell-report-1": {inner: outerRadius + 735, outer: outerRadius + 745},
    ".arc-cell-report-2": {inner: outerRadius + 750, outer: outerRadius + 760},
    ".arc-cell-report-3": {inner: outerRadius + 765, outer: outerRadius + 775},
    ".arc-cell-report-4": {inner: outerRadius + 780, outer: outerRadius + 790},
};

currentArcRadii[".arc-cell-qualification-6"] = { inner: outerRadius + 715, outer: outerRadius + 725 };
currentArcRadii[".arc-cell-report-5"] = { inner: outerRadius + 825, outer: outerRadius + 835 };

function getArcRadiiFromPath(selector) {
  const path = d3.select(selector).node();
  if (!path) return null;

  // The "d" attribute is a string like:
  // M-158.4,-145.3A215,215,0,0,1,-14.8,-214.4L-14.8,-204.4A205,205,0,0,0,-150.5,-139.0Z
  const dAttr = path.getAttribute("d");

  // Regex to extract the two "A" arc radius values (outer and inner)
  const matches = [...dAttr.matchAll(/A([\d.]+),([\d.]+)/g)];

  if (matches.length >= 2) {
    const outerRadius = parseFloat(matches[0][1]); // first arc radius
    const innerRadius = parseFloat(matches[1][1]); // second arc radius
    return { inner: innerRadius, outer: outerRadius };
  }

  return null;
}

let newfrontarcRadii = { inner: outerRadius + 630, outer: outerRadius + 720 }
let newfrontarc2Radii = { inner: outerRadius + 725, outer: outerRadius + 805 }

function renderAllArcsAndSVGs(data) {

    console.log(data)

    d3.select(".detail-container").selectAll(".detail-svg, .detail-text").remove();

    const features = data.Feature;
    const countries = data.Country;
    const totalValues = data["Total Values"];
    const totalMissings = data["Total Missing Values"];
    const totalMissingPercentages = data["Total Missing Percentage"];
    const classTypes = data["Class Type"];
    const classValues = data["Class Value"];
    const InclassTotalValues = data["Total Values in Class"];
    const InclassTotalMissings = data["Missing Values in Class"];
    const InclassMissingPercentages = data["Missing Percentage in Class"];
    const ageDistributions = data["Age Distribution"];
    const seriousnessDistributions = data["Seriousness Distribution"];
    const sexDistributions = data["Sex Distribution"];

    if (!features || !totalMissingPercentages) {
        console.error("Expected keys not found in the dataset.");
        return;
    }

    const transformedData = [];
    const featureSet = new Set();
    
    const featureWiseMissing = {};

    for (let key in features) {
        const feature = features[key];
        const country = countries[key];
        const totalValue = totalValues[key];
        const totalMissing = totalMissings[key];
        const missingPercentage = totalMissingPercentages[key];
        const classType = classTypes[key];
        const classValue = classValues[key];
        const InclassTotalValue = InclassTotalValues[key];
        const InclassTotalMissing = InclassTotalMissings[key];
        const InclassMissingPercentage = InclassMissingPercentages[key];
        const ageDistribution = ageDistributions[key];
        const seriousDistribution = seriousnessDistributions[key];
        const sexDistribution = sexDistributions[key]

        if (!featureWiseMissing[feature]) {
        featureWiseMissing[feature] = {
            sourceQualificationMissing: {},
            reportTypeMissing: {}
        };
        }
        if (classType === "Primary Source Qualification") {
        const key = isCanadaMode ? String(classValue).trim() : Number(classValue);
        featureWiseMissing[feature].sourceQualificationMissing[key] = +InclassMissingPercentage || 0;
        }

        if (classType === "reporttype") {
        const key = isCanadaMode ? String(classValue).trim() : Number(classValue);
        featureWiseMissing[feature].reportTypeMissing[key] = +InclassMissingPercentage || 0;
        }

        if ((feature === "Patient Age" || feature === "Patient Weight" || feature === "Patient Sex" || (isCanadaMode && feature === "Patient Height")) && !featureSet.has(feature) && classType === "Overall") {
            transformedData.push({
                feature: feature,
                category: feature,
                missingPercentage: missingPercentage,
                type: classType,
                class: "Total Missing Values:",
                inClassMissingPercentage: InclassMissingPercentage,
                ageDist: ageDistribution,
                seriousDist: seriousDistribution,
                sexDist: sexDistribution,
                sourceQualificationMissing: featureWiseMissing[feature].sourceQualificationMissing,
                reportTypeMissing: featureWiseMissing[feature].reportTypeMissing
            });
            featureSet.add(feature);
        }
    }

    if (d3.select(".central-circle-group").empty()) {
        const centralGroup = g.append("g")
            .attr("class", "central-circle-group")
            .style("cursor", "pointer");
    
        centralGroup.append("circle")
            .attr("r", 80)
            .attr("fill", "#e0e0e0")
            .attr("stroke", "black")
            .attr("class", "center-total")
            .attr("stroke-width", 2);
    
        centralGroup.append("text")
            .attr("class", "central-title")
            .attr("text-anchor", "middle")
            .attr("y", -10)
            .style("font-size", "16px")
            .style("font-weight", "bold")
            .text("Total");
    
        centralGroup.append("text")
            .attr("class", "central-value")
            .attr("text-anchor", "middle")
            .attr("y", 15)
            .style("font-size", "14px")
            .text("-- %");
    }


    const transformedTotalData = (() => {
        let overallRow = null;
        const sourceQualificationMissing = isCanadaMode ? {} : { 1:0, 2:0, 3:0, 4:0, 5:0 };
        const reportTypeMissing         = isCanadaMode ? {} : { 1:0, 2:0, 3:0, 4:0 };

        for (let key in data.Feature) {
            const feature = data.Feature[key];
            const classType = data["Class Type"][key];
            const classValue = data["Class Value"][key];
            const missingPerc = +data["Missing Percentage in Class"][key] || 0;

            if (feature === "Total") {
            if (classType === "Overall") {
                overallRow = {
                feature: "Total",
                category: "Total",
                missingPercentage: data["Total Missing Percentage"][key],
                inClassMissingPercentage: data["Missing Percentage in Class"][key],
                ageDist: data["Age Distribution"][key],
                seriousDist: data["Seriousness Distribution"][key],
                sexDist: data["Sex Distribution"][key],
                sourceQualificationMissing,
                reportTypeMissing,
                class: "Total Missing Values:"
                };
            } else if (classType === "Primary Source Qualification") {
                const k = isCanadaMode ? String(classValue).trim() : Number(classValue);
                sourceQualificationMissing[k] = missingPerc;
            } else if (classType === "reporttype") {
                const k = isCanadaMode ? String(classValue).trim() : Number(classValue);
                reportTypeMissing[k] = missingPerc;
            }
            }
        }

        return overallRow;
    })();
    
    console.log("transformedTotalData : ", transformedTotalData)

    const baseColorTotal = RadialTotalColor;
    const colorScaleTotal = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorTotal).brighter(3), d3.color(baseColorTotal).darker(3)]);

    const circleGroup = d3.select(".central-circle-group");

    circleGroup.select("circle")
        .transition()
        .duration(500)
        .attr("fill", colorScaleTotal(transformedTotalData.missingPercentage));

    circleGroup.select(".central-title")
        .text("Total Missing");

    circleGroup.select(".central-value")
        .text(`${transformedTotalData.missingPercentage.toFixed(1)} %`);

    console.log("transformedTotalData : ", transformedTotalData)
    d3.select(".center-total")
        .datum(transformedTotalData)
        .on("click", function(event, d) {
            handleArcClick(event, d);
            const isBeating = d3.select(this).classed("beating");
            d3.select(this).classed("beating", !isBeating);
        })
        .on("mouseover", function (event, d) {
            d3.select("#tooltip")
                .style("display", "block")
                .html(`${d.feature} ${d.missingPercentage.toFixed(1)}%`)
                .style("left", `${event.pageX + 10}px`)
                .style("top", `${event.pageY + 10}px`);
        })
        .on("mousemove", function (event) {
            d3.select("#tooltip")
                .style("left", `${event.pageX + 10}px`)
                .style("top", `${event.pageY + 10}px`);
        })
        .on("mouseout", function () {
            d3.select("#tooltip").style("display", "none");
        });



    updateRadialBars(transformedData);

    g.selectAll(".category-segment,.category-label,.front-category-segment,.new-front-arc,.new-front-arc2,.label-group-sq,.label-group-rt").remove();

    const categories = isCanadaMode
    ? ['Drug Indication', 'Drug role', 'Dosage', 'Dosage Form', 'Drug Use Frequency', 'Drug Route', 'Treatment Duration']
    : ['Generic Name', 'Drug Indication', 'Brand Name', 'Dosage', 'Start Date', 'End Date', 'Treatment Duration','Drug Route'];
    

    console.log("categories", categories)

    const pie = d3.pie().value(1);
    const categoryData = pie(categories.map((d, i) => ({ category: d, index: i })));

    g.selectAll(".category-segment")
        .data(categoryData)
        .enter()
        .append("path")
        .attr("class", "category-segment")
        .attr("d", categoryArc)
        .attr("fill", d => categoryColorMap[d.data.category])
        .attr("stroke", "white");

    // Add category labels with adjusted rotation
    g.selectAll(".category-label")
        .data(categoryData)
        .enter()
        .append("text")
        .attr("class", "category-label")
        .attr("transform", d => {
            const centroid = categoryArc.centroid(d);
            let angle = (d.startAngle + d.endAngle) / 2 * 180 / Math.PI;
            if (angle > 90 && angle < 270) {
                angle += 180; // Flip text for readability
            }
            return `translate(${centroid[0]}, ${centroid[1] + 5}) rotate(${angle})`;
        })
        .style("text-anchor", "middle")
        .style("alignment-baseline", "middle")
        .style("font-size", "12px")
        .style("font-weight", "bold")
        .text(d => d.data.category);


    const transformedArcData = []

    for (let key in features){
        const feature = features[key];
        const missingPercentage = totalMissingPercentages[key];
        const classType = classTypes[key];
        const classValue = classValues[key];
        const InclassMissingPercentage = InclassMissingPercentages[key];
        const ageDistribution = ageDistributions[key];
        const seriousDistribution = seriousnessDistributions[key];
        const sexDistribution = sexDistributions[key]
        if ((categories.includes(feature)) && (classType == "Overall") && (classValue != null)){
            transformedArcData.push({
                feature: feature,
                missingPercentage: missingPercentage,
                type: classType,
                classvalue: classValue,
                InclassMissingpercentage: InclassMissingPercentage,
                age_dist: ageDistribution,
                serious_dist: seriousDistribution,
                sexDist: sexDistribution
            });
        }

    }

    console.log("transformedArcData : ", transformedArcData)

    const categoryMissingData = categoryData.map(category => {
        const matchingFeature = transformedArcData.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            missingPercentage: matchingFeature ? matchingFeature.missingPercentage : 0,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: "Total Missing Values:",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    console.log("categoryMissingData", categoryMissingData)


    const baseColorArcTotal = RadialTotalColor; 
    const colorScaleTotalMissing = d3.scaleLinear()
    .domain([0, 100]) 
    .range([d3.color(baseColorArcTotal).brighter(3), d3.color(baseColorArcTotal).darker(3)]); 

    // Front category segment (existing)
    g.selectAll(".front-category-segment")
        .data(categoryData)
        .enter()
        .append("path")
        .attr("class", "front-category-segment")
        .attr("d", frontCategoryArc)
        .attr("fill", d => categoryColorMap[d.data.category])
        .attr("stroke", "none");

    updateArcLayer(
        ".Total-arc-cell",
        categoryMissingData,
        isCanadaMode ? outerRadius + 80 : outerRadius + 55,
        isCanadaMode ? outerRadius + 90 : outerRadius + 65,
        d => colorScaleTotalMissing(d.missingPercentage)
    );
    
    // Source Qualification Arcs

    const transformedArcDataSourceQualification = []

    for (let key in features){
        const feature = features[key];
        const missingPercentage = totalMissingPercentages[key];
        const classType = classTypes[key]
        const classValue = classValues[key]
        const InclassMissingPercentage = InclassMissingPercentages[key]
        const ageDistribution = ageDistributions[key]
        const seriousDistribution = seriousnessDistributions[key]
        const sexDistribution = sexDistributions[key]
        if ((categories.includes(feature)) && (classType == "Primary Source Qualification") && (classValue != null)){
            transformedArcDataSourceQualification.push({
                feature: feature,
                missingPercentage: missingPercentage,
                type: classType,
                classvalue: classValue,
                InclassMissingpercentage: InclassMissingPercentage,
                age_dist: ageDistribution,
                serious_dist: seriousDistribution,
                sexDist: sexDistribution
            });
        }
    }

    let newFrontArc;
    // Define the new arc in front of the front-category-segments
    if (isCanadaMode){
        newFrontArc = d3.arc()
            .innerRadius(outerRadius + 630) // Slightly further out
            .outerRadius(outerRadius + 730) // Outer boundary for visibility
            .startAngle(d => d.startAngle)
            .endAngle(d => d.endAngle)
            .padAngle(0.02);
    }else{
        newFrontArc = d3.arc()
            .innerRadius(newfrontarcRadii.inner) // Slightly further out
            .outerRadius(newfrontarcRadii.outer) // Outer boundary for visibility
            .startAngle(d => d.startAngle)
            .endAngle(d => d.endAngle)
            .padAngle(0.02);
    }

    // Append the new arc paths
    g.selectAll(".new-front-arc")
        .data(categoryData)
        .enter()
        .append("path")
        .attr("class", "new-front-arc")
        .attr("d", newFrontArc)
        .attr("fill", d => categoryColorMap[d.data.category])  // Light blue for contrast
        .attr("stroke", "white")
        .attr("opacity", 0.8); // Slightly transparent for layering effect

    g.append("g")
        .attr("class", "label-group-sq")
        .attr("transform", `rotate(-90) translate(${outerRadius + 631}, -7)`)
        .append("rect")
        .attr("x", 0)
        .attr("y", -3)
        .attr("width", isCanadaMode ? 98 : 88)
        .attr("height", 20)
        .attr("fill", "#f9fafb")
        .attr("stroke", "black");
    
    g.select(".label-group-sq")
        .append("text")
        .attr("x", 45)
        .attr("y", 10)
        .attr("text-anchor", "middle")
        .attr("alignment-baseline", "middle")
        .style("font-weight", "bold")
        .style("font-size", "9px")
        .text("Source Qualification");



    console.log("transformedArcDataSourceQualification", transformedArcDataSourceQualification)

    const qualification1Data = transformedArcDataSourceQualification.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Physician' : Number(d.classvalue) === 1);
    const categoryQualification1Data = categoryData.map(category => {
        const matchingFeature = qualification1Data.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: isCanadaMode ? "Source Qualification Physician : " : "Source Qualification 1 (Physician):",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    const baseColorQualification1 = RadialTotalColor; 
    const colorScaleQualification1 = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorQualification1).brighter(3), d3.color(baseColorQualification1).darker(3)]);    
    
    const radiiQ1 = currentArcRadii[".arc-cell-qualification-1"];
    updateArcLayer(
        ".arc-cell-qualification-1",
        categoryQualification1Data,
        radiiQ1.inner, 
        radiiQ1.outer,
        d => colorScaleQualification1(d.inClassMissingPercentage)
    );

    const qualification2Data = transformedArcDataSourceQualification.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Pharmacist' : Number(d.classvalue) === 2);
    const categoryQualification2Data = categoryData.map(category => {
        const matchingFeature = qualification2Data.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: isCanadaMode ? "Source Qualification Pharmacist : " : "Source Qualification 2 (Pharmacist):",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    const baseColorQualification2 = RadialTotalColor; 
    const colorScaleQualification2 = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorQualification2).brighter(3), d3.color(baseColorQualification2).darker(3)]); 

    const radiiQ2 = currentArcRadii[".arc-cell-qualification-2"];
    updateArcLayer(
        ".arc-cell-qualification-2",
        categoryQualification2Data,
        radiiQ2.inner,
        radiiQ2.outer,
        d => colorScaleQualification2(d.inClassMissingPercentage)
    );


    const qualification3Data = transformedArcDataSourceQualification.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Other health professional' : Number(d.classvalue) === 3);
    const categoryQualification3Data = categoryData.map(category => {
        const matchingFeature = qualification3Data.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: isCanadaMode ? "Source Qualification Other health professional : " : "Source Qualification 3 (Other health professional):",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    const baseColorQualification3 = RadialTotalColor; 
    const colorScaleQualification3 = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorQualification3).brighter(3), d3.color(baseColorQualification3).darker(3)]); 

    const radiiQ3 = currentArcRadii[".arc-cell-qualification-3"];
    updateArcLayer(
        ".arc-cell-qualification-3",
        categoryQualification3Data,
        radiiQ3.inner,
        radiiQ3.outer,
        d => colorScaleQualification3(d.inClassMissingPercentage)
    );

    const qualification4Data = transformedArcDataSourceQualification.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Lawyer' : Number(d.classvalue) === 4);
    const categoryQualification4Data = categoryData.map(category => {
        const matchingFeature = qualification4Data.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: isCanadaMode ? "Source Qualification Lawyer : " : "Source Qualification 4 (Lawyer):",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    const baseColorQualification4 = RadialTotalColor; 
    const colorScaleQualification4 = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorQualification4).brighter(3), d3.color(baseColorQualification4).darker(3)]);

    const radiiQ4 = currentArcRadii[".arc-cell-qualification-4"];
    updateArcLayer(
        ".arc-cell-qualification-4",
        categoryQualification4Data,
        radiiQ4.inner,
        radiiQ4.outer,
        d => colorScaleQualification4(d.inClassMissingPercentage)
    );


    const qualification5Data = transformedArcDataSourceQualification.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Consumer/other non health professional' : Number(d.classvalue) === 5);
    const categoryQualification5Data = categoryData.map(category => {
        const matchingFeature = qualification5Data.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: isCanadaMode ? "Source Qualification Consumer/other non health professional : " : "Source Qualification 5 (Consumer or non-health professional):",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    const baseColorQualification5 = RadialTotalColor; 
    const colorScaleQualification5 = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorQualification5).brighter(3), d3.color(baseColorQualification5).darker(3)]);

    
    const radiiQ5 = currentArcRadii[".arc-cell-qualification-5"];
    updateArcLayer(
        ".arc-cell-qualification-5",
        categoryQualification5Data,
        radiiQ5.inner,
        radiiQ5.outer,
        d => colorScaleQualification5(d.inClassMissingPercentage)
    );

    if (isCanadaMode){
        const qualification6Data = transformedArcDataSourceQualification.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Nurse' : Number(d.classvalue) === 6);
        const categoryQualification6Data = categoryData.map(category => {
            const matchingFeature = qualification6Data.find(d => d.feature === category.data.category);
            return {
                category: category.data.category,
                inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
                ageDist: matchingFeature ? matchingFeature.age_dist : 0,
                seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
                sexDist: matchingFeature ? matchingFeature.sexDist :0,
                class: isCanadaMode ? "Nurse : " : "Source Qualification 6 (Nurse):",
                startAngle: category.startAngle,
                endAngle: category.endAngle
            };
        });

        const baseColorQualification6 = RadialTotalColor; 
        const colorScaleQualification6 = d3.scaleLinear()
            .domain([0, 100])
            .range([d3.color(baseColorQualification6).brighter(3), d3.color(baseColorQualification6).darker(3)]);

        
        const radiiQ6 = currentArcRadii[".arc-cell-qualification-6"];
        updateArcLayer(
            ".arc-cell-qualification-6",
            categoryQualification6Data,
            radiiQ6.inner,
            radiiQ6.outer,
            d => colorScaleQualification6(d.inClassMissingPercentage)
        );
    }

    let newFrontArc2;

    if(isCanadaMode){
        newFrontArc2 = d3.arc()
            .innerRadius(outerRadius + 725) // Slightly further out
            .outerRadius(outerRadius + 815) // Outer boundary for visibility
            .startAngle(d => d.startAngle)
            .endAngle(d => d.endAngle)
            .padAngle(0.02);
    }else{
        newFrontArc2 = d3.arc()
            .innerRadius(newfrontarc2Radii.inner) // Slightly further out
            .outerRadius(newfrontarc2Radii.outer) // Outer boundary for visibility
            .startAngle(d => d.startAngle)
            .endAngle(d => d.endAngle)
            .padAngle(0.02);
    }

    // Append the new arc paths
    g.selectAll(".new-front-arc2")
        .data(categoryData)
        .enter()
        .append("path")
        .attr("class", "new-front-arc2")
        .attr("d", newFrontArc2)
        .attr("fill", d => categoryColorMap[d.data.category])  
        .attr("stroke", "white")
        .attr("opacity", 0.8); 

    g.append("g")
        .attr("class", "label-group-rt")
        .attr("transform", `rotate(-90) translate(${outerRadius + 715}, -10)`)
        .append("rect")
        .attr("x", 10)
        .attr("y", 0)
        .attr("width", isCanadaMode ? 90 : 80)
        .attr("height", 20)
        .attr("fill", "#f9fafb")
        .attr("stroke", "black");
    
    g.select(".label-group-rt")
        .append("text")
        .attr("x", 50)
        .attr("y", 13)
        .attr("text-anchor", "middle")
        .attr("alignment-baseline", "middle")
        .style("font-weight", "bold")
        .style("font-size", "10px")
        .text("Report Type");

    const transformedArcDataReportType = []

    for (let key in features){
        const feature = features[key];
        const missingPercentage = totalMissingPercentages[key];
        const classType = classTypes[key]
        const classValue = classValues[key]
        const InclassMissingPercentage = InclassMissingPercentages[key]
        const ageDistribution = ageDistributions[key]
        const seriousDistribution = seriousnessDistributions[key]
        const sexDistribution = sexDistributions[key]
        if ((categories.includes(feature)) && (classType == "reporttype") && (classValue != null)){
            transformedArcDataReportType.push({
                feature: feature,
                missingPercentage: missingPercentage,
                type: classType,
                classvalue: classValue,
                InclassMissingpercentage: InclassMissingPercentage,
                age_dist: ageDistribution,
                serious_dist: seriousDistribution,
                sexDist: sexDistribution
            });
        }
    } 

    console.log("transformedArcDataReportType", transformedArcDataReportType)
    
    const report1Data = transformedArcDataReportType.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Spontaneous' : Number(d.classvalue) === 1);
    console.log("report1Data : ", report1Data)
    const categoryReport1Data = categoryData.map(category => {
        const matchingFeature = report1Data.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: isCanadaMode ? "Report Type Spontaneous : " : "Report Type 1 (Spontaneous):",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    const baseColorReport1 = RadialTotalColor; 
    const colorScaleReport1 = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorReport1).brighter(3), d3.color(baseColorReport1).darker(3)]);

    const radiiR1 = currentArcRadii[".arc-cell-report-1"];
    updateArcLayer(
        ".arc-cell-report-1",
        categoryReport1Data,
        radiiR1.inner,
        radiiR1.outer,
        d => colorScaleReport1(d.inClassMissingPercentage)
    );

    const report2Data = transformedArcDataReportType.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Study' : Number(d.classvalue) === 2);
    const categoryReport2Data = categoryData.map(category => {
        const matchingFeature = report2Data.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: isCanadaMode ? "Report Type Study : " : "Report Type 2 (Report from study):",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    const baseColorReport2 = RadialTotalColor; 
    const colorScaleReport2 = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorReport2).brighter(3), d3.color(baseColorReport2).darker(3)]);

    const radiiR2 = currentArcRadii[".arc-cell-report-2"];
    updateArcLayer(
        ".arc-cell-report-2",
        categoryReport2Data,
        radiiR2.inner,
        radiiR2.outer,
        d => colorScaleReport2(d.inClassMissingPercentage)
    );

    const report3Data = transformedArcDataReportType.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Other' : Number(d.classvalue) === 3);
    const categoryReport3Data = categoryData.map(category => {
        const matchingFeature = report3Data.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: isCanadaMode ? "Report Type Other : " : "Report Type 3 (Other):",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    const baseColorReport3 = RadialTotalColor; 
    const colorScaleReport3 = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorReport3).brighter(3), d3.color(baseColorReport3).darker(3)]);

    const radiiR3 = currentArcRadii[".arc-cell-report-3"];
    updateArcLayer(
        ".arc-cell-report-3",
        categoryReport3Data,
        radiiR3.inner,
        radiiR3.outer,
        d => colorScaleReport3(d.inClassMissingPercentage)
    );

    const report4Data = transformedArcDataReportType.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Unknown' : Number(d.classvalue) === 4);
    const categoryReport4Data = categoryData.map(category => {
        const matchingFeature = report4Data.find(d => d.feature === category.data.category);
        return {
            category: category.data.category,
            inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
            ageDist: matchingFeature ? matchingFeature.age_dist : 0,
            seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
            sexDist: matchingFeature ? matchingFeature.sexDist :0,
            class: isCanadaMode ? "Report Type Unknown : " : "Report Type 4 (Not available to sender):",
            startAngle: category.startAngle,
            endAngle: category.endAngle
        };
    });

    const baseColorReport4 = RadialTotalColor; 
    const colorScaleReport4 = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(baseColorReport4).brighter(3), d3.color(baseColorReport4).darker(3)]);

    const radiiR4 = currentArcRadii[".arc-cell-report-4"];
    updateArcLayer(
        ".arc-cell-report-4",
        categoryReport4Data,
        radiiR4.inner,
        radiiR4.outer,
        d => colorScaleReport4(d.inClassMissingPercentage)
    );

    if (isCanadaMode){
        const report5Data = transformedArcDataReportType.filter(d => isCanadaMode ? String(d.classvalue).trim() === 'Published' : Number(d.classvalue) === 5);
        const categoryReport5Data = categoryData.map(category => {
            const matchingFeature = report5Data.find(d => d.feature === category.data.category);
            return {
                category: category.data.category,
                inClassMissingPercentage: matchingFeature ? matchingFeature.InclassMissingpercentage : 0,
                ageDist: matchingFeature ? matchingFeature.age_dist : 0,
                seriousDist: matchingFeature ? matchingFeature.serious_dist : 0,
                sexDist: matchingFeature ? matchingFeature.sexDist :0,
                class: isCanadaMode ? "Report Type Published : " : "Report Type 5 (Published):",
                startAngle: category.startAngle,
                endAngle: category.endAngle
            };
        });

        const baseColorReport5 = RadialTotalColor; 
        const colorScaleReport5 = d3.scaleLinear()
            .domain([0, 100])
            .range([d3.color(baseColorReport5).brighter(3), d3.color(baseColorReport5).darker(3)]);

        const radiiR5 = currentArcRadii[".arc-cell-report-5"];
        updateArcLayer(
            ".arc-cell-report-5",
            categoryReport5Data,
            radiiR5.inner,
            radiiR5.outer,
            d => colorScaleReport5(d.inClassMissingPercentage)
        );
    }
    
    d3.selectAll(".arc-cell")
    .on("click", function(event, d) {
        const isBeating = d3.select(this).classed("beating");
        d3.select(this).classed("beating", !isBeating);
    });

    d3.selectAll(".radial-bar")
    .on("click", function(event, d) {
        const isBeating = d3.select(this).classed("beating");
        d3.select(this).classed("beating", !isBeating);
    });

    console.log("currentArcRadii : ", currentArcRadii)

    const baseOuterRadius = outerRadius;

    // Define default and expanded radii for each arc type
    const qualificationarcLayers = isCanadaMode 
    ?[
        { className: 'new-front-arc', inner: baseOuterRadius + 630, outer: baseOuterRadius + 730 },
        { className: 'arc-cell-qualification-1', inner: baseOuterRadius + 640, outer: baseOuterRadius + 650 },
        { className: 'arc-cell-qualification-2', inner: baseOuterRadius + 655, outer: baseOuterRadius + 665 },
        { className: 'arc-cell-qualification-3', inner: baseOuterRadius + 670, outer: baseOuterRadius + 680 },
        { className: 'arc-cell-qualification-4', inner: baseOuterRadius + 685, outer: baseOuterRadius + 695 },
        { className: 'arc-cell-qualification-5', inner: baseOuterRadius + 700, outer: baseOuterRadius + 710 },
        { className: 'arc-cell-qualification-6', inner: baseOuterRadius + 715, outer: baseOuterRadius + 725 }
    ] 
    :[
        { className: 'new-front-arc', inner: baseOuterRadius + 630, outer: baseOuterRadius + 720 },
        { className: 'arc-cell-qualification-1', inner: baseOuterRadius + 640, outer: baseOuterRadius + 650 },
        { className: 'arc-cell-qualification-2', inner: baseOuterRadius + 655, outer: baseOuterRadius + 665 },
        { className: 'arc-cell-qualification-3', inner: baseOuterRadius + 670, outer: baseOuterRadius + 680 },
        { className: 'arc-cell-qualification-4', inner: baseOuterRadius + 685, outer: baseOuterRadius + 695 },
        { className: 'arc-cell-qualification-5', inner: baseOuterRadius + 700, outer: baseOuterRadius + 710 }
    ];

    const ReportarcLayers = isCanadaMode 
    ?[
        { className: 'new-front-arc2', inner: baseOuterRadius + 755, outer: baseOuterRadius + 845 },
        { className: 'arc-cell-report-1', inner: baseOuterRadius + 765, outer: baseOuterRadius + 775 },
        { className: 'arc-cell-report-2', inner: baseOuterRadius + 780, outer: baseOuterRadius + 790 },
        { className: 'arc-cell-report-3', inner: baseOuterRadius + 795, outer: baseOuterRadius + 805 },
        { className: 'arc-cell-report-4', inner: baseOuterRadius + 810, outer: baseOuterRadius + 820 },
        { className: 'arc-cell-report-5', inner: baseOuterRadius + 825, outer: baseOuterRadius + 835 }
    ] 
    :[
        { className: 'new-front-arc2', inner: baseOuterRadius + 755, outer: baseOuterRadius + 835 },
        { className: 'arc-cell-report-1', inner: baseOuterRadius + 765, outer: baseOuterRadius + 775 },
        { className: 'arc-cell-report-2', inner: baseOuterRadius + 780, outer: baseOuterRadius + 790 },
        { className: 'arc-cell-report-3', inner: baseOuterRadius + 795, outer: baseOuterRadius + 805 },
        { className: 'arc-cell-report-4', inner: baseOuterRadius + 810, outer: baseOuterRadius + 820 }
    ];
    
    
    // Optional: Define amount to shrink/expand
    const baseRadiusDelta = isCanadaMode ? 525 : 550;
    const qualificationDelta = 120;
    const ReportDelta = 110;
    

    function updateQualificationArcs(QualificationChecked, ReportChecked) {
        let ringInner,ringOuter;

        if (!QualificationChecked) {
            ringInner = baseOuterRadius + 600;
            ringOuter = baseOuterRadius + 625;
        }

        if (QualificationChecked && !ReportChecked){
            ringInner = baseOuterRadius + 600 - baseRadiusDelta;
            ringOuter = baseOuterRadius + 625 - baseRadiusDelta;

            qualificationarcLayers.forEach(layer => {
                const newInner = layer.inner - baseRadiusDelta;
                const newOuter = layer.outer - baseRadiusDelta;

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };

        
                if (layer.className === 'new-front-arc') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);

                    newfrontarcRadii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarcRadii : " , newfrontarcRadii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!QualificationChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });
        } 
        else if(QualificationChecked && ReportChecked){

            qualificationarcLayers.forEach(layer => {
                const newInner = layer.inner - (baseRadiusDelta - ReportDelta + 20);
                const newOuter = layer.outer - (baseRadiusDelta - ReportDelta + 20);
                

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };
        
                if (layer.className === 'new-front-arc') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);

                    newfrontarcRadii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarcRadii : " , newfrontarcRadii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!QualificationChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });
        }
        else if(!QualificationChecked && ReportChecked){
            ringInner = baseOuterRadius + 600;
            ringOuter = baseOuterRadius + 625;

            qualificationarcLayers.forEach(layer => {
                const newInner = layer.inner;
                const newOuter = layer.outer;
                

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };
        
                if (layer.className === 'new-front-arc') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);

                    newfrontarcRadii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarcRadii : " , newfrontarcRadii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!QualificationChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });


            ReportarcLayers.forEach(layer => {
                const newInner = layer.inner - (baseRadiusDelta+qualificationDelta);
                const newOuter = layer.outer - (baseRadiusDelta+qualificationDelta);

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };
        
                if (layer.className === 'new-front-arc2') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);
                    newfrontarc2Radii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarc2Radii : " , newfrontarc2Radii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!ReportChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });

            updateCircleMarkers(".arc-cell-report-1");
            updateCircleMarkers(".arc-cell-report-2");
            updateCircleMarkers(".arc-cell-report-3");
            updateCircleMarkers(".arc-cell-report-4");
            if(isCanadaMode){updateCircleMarkers(".arc-cell-report-5");}
        }
        else{
            ringInner = baseOuterRadius + 600;
            ringOuter = baseOuterRadius + 625;
            
            qualificationarcLayers.forEach(layer => {
                const newInner = layer.inner;
                const newOuter = layer.outer;
                

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };
        
                if (layer.className === 'new-front-arc') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);
                    newfrontarcRadii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarcRadii : " , newfrontarcRadii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!QualificationChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });
        };

        let sqTranslateX, sqTranslateY, sqOpacity;
        if (QualificationChecked && !ReportChecked) {
            sqTranslateX = baseOuterRadius + 631 - baseRadiusDelta;
            sqTranslateY = -7;
            sqOpacity = "1";
        } else if (QualificationChecked && ReportChecked) {
            sqTranslateX = baseOuterRadius + 631 - (baseRadiusDelta - ReportDelta + 20);
            sqTranslateY = -7;
            sqOpacity = "1";
        } else if (!QualificationChecked && ReportChecked){
            rtTranslateX = baseOuterRadius + 715 - (baseRadiusDelta+qualificationDelta -30);
            rtTranslateY = -10

            g.select(".label-group-rt")
            .transition()
            .duration(500)
            .attr("transform", `rotate(-90) translate(${rtTranslateX}, ${rtTranslateY})`);

            sqTranslateX = baseOuterRadius + 631;
            sqTranslateY = -7;
        } else {
            sqTranslateX = baseOuterRadius + 631;
            sqTranslateY = -7;
            sqOpacity = "0";
        }

        updateCircleMarkers(".arc-cell-qualification-1");
        updateCircleMarkers(".arc-cell-qualification-2");
        updateCircleMarkers(".arc-cell-qualification-3");
        updateCircleMarkers(".arc-cell-qualification-4");
        updateCircleMarkers(".arc-cell-qualification-5");
        updateCircleMarkers(".arc-cell-qualification-6");

        g.select(".label-group-sq")
            .transition()
            .duration(500)
            .style("opacity", sqOpacity)
            .attr("transform", `rotate(-90) translate(${sqTranslateX}, ${sqTranslateY})`);
    }

    function updateReportArcs(QualificationChecked, ReportChecked){

        if (ReportChecked && !QualificationChecked){

            ReportarcLayers.forEach(layer => {
                const newInner = layer.inner - (baseRadiusDelta+qualificationDelta);
                const newOuter = layer.outer - (baseRadiusDelta+qualificationDelta);

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };
        
                if (layer.className === 'new-front-arc2') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);
                    newfrontarc2Radii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarc2Radii : " , newfrontarc2Radii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!ReportChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });
        } 
        else if(ReportChecked && QualificationChecked){

            ReportarcLayers.forEach(layer => {
                const newInner = layer.inner - (baseRadiusDelta + 25);
                const newOuter = layer.outer - (baseRadiusDelta + 25);

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };
        
                if (layer.className === 'new-front-arc2') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);

                    newfrontarc2Radii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarc2Radii : " , newfrontarc2Radii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!ReportChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });
        }
        else if(!ReportChecked && QualificationChecked){

            ReportarcLayers.forEach(layer => {
                const newInner = layer.inner;
                const newOuter = layer.outer;

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };
        
                if (layer.className === 'new-front-arc2') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);
                    newfrontarc2Radii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarc2Radii : " , newfrontarc2Radii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!ReportChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });
            
            qualificationarcLayers.forEach(layer => {
                const newInner = layer.inner - (baseRadiusDelta - 5);
                const newOuter = layer.outer - (baseRadiusDelta - 5);

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };
        
                if (layer.className === 'new-front-arc') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);
                        
                    newfrontarcRadii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarcRadii : " , newfrontarcRadii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!QualificationChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });

            updateCircleMarkers(".arc-cell-qualification-1");
            updateCircleMarkers(".arc-cell-qualification-2");
            updateCircleMarkers(".arc-cell-qualification-3");
            updateCircleMarkers(".arc-cell-qualification-4");
            updateCircleMarkers(".arc-cell-qualification-5");
            updateCircleMarkers(".arc-cell-qualification-6");
        }
        else{

            ReportarcLayers.forEach(layer => {
                const newInner = layer.inner;
                const newOuter = layer.outer;

                currentArcRadii["." + layer.className] = {
                    inner: newInner,
                    outer: newOuter
                };
        
                if (layer.className === 'new-front-arc2') {
                    // Front arc: use fixed start/end angles
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.02);

                    newfrontarc2Radii = { inner: newInner, outer: newOuter }
                    console.log("newfrontarc2Radii : " , newfrontarc2Radii)
                } else {
                    updatedArc = d3.arc()
                        .innerRadius(newInner)
                        .outerRadius(newOuter)
                        .startAngle(d => d.startAngle)
                        .endAngle(d => d.endAngle)
                        .padAngle(0.1);
                }
        
                const arcSelection = g.selectAll(`.${layer.className}`)
                    .transition()
                    .duration(500)
                    .attr("d", updatedArc);
    
                if (!ReportChecked) {
                    arcSelection
                        .transition()  // Add another transition for opacity
                        .duration(300)
                        .style("opacity", 0);
                } else {
                    // If expanding, make sure opacity is visible
                    g.selectAll(`.${layer.className}`)
                        .style("opacity", 1);
                }
            });
        };

        
        let rtTranslateX, rtTranslateY;
        if (ReportChecked && !QualificationChecked) {
            rtTranslateX = baseOuterRadius + 715 - (baseRadiusDelta + qualificationDelta - 30);
            rtTranslateY = -10;
            rtOpacity = "1";
        } else if (ReportChecked && QualificationChecked) {
            rtTranslateX = baseOuterRadius + 715 - (baseRadiusDelta + 25 -30);
            rtTranslateY = -10;
            rtOpacity = "1";
        } else if(!ReportChecked && QualificationChecked){
            sqTranslateX = baseOuterRadius + 631 - (baseRadiusDelta - 5);
            sqTranslateY = -7;

            g.select(".label-group-sq")
                .transition()
                .duration(500)
                .attr("transform", `rotate(-90) translate(${sqTranslateX}, ${sqTranslateY})`);

            rtTranslateX = baseOuterRadius + 715;
            rtTranslateY = -10;
            rtOpacity = "0"
        } else {
            rtTranslateX = baseOuterRadius + 715;
            rtTranslateY = -10;
            rtOpacity = "0"
        }

        updateCircleMarkers(".arc-cell-report-1");
        updateCircleMarkers(".arc-cell-report-2");
        updateCircleMarkers(".arc-cell-report-3");
        updateCircleMarkers(".arc-cell-report-4");
        if(isCanadaMode){updateCircleMarkers(".arc-cell-report-5");}

        g.select(".label-group-rt")
            .transition()
            .duration(500)
            .style("opacity", rtOpacity)
            .attr("transform", `rotate(-90) translate(${rtTranslateX}, ${rtTranslateY})`);
    }

    function enforceMarkerVisibility() {
        const qOn = d3.select("#toggleQualification").property("checked");
        const rOn = d3.select("#toggleReportType").property("checked");

        // apply to freshly (re)created markers
        g.selectAll(".marker-sq").style("opacity", qOn ? 1 : 0);
        g.selectAll(".marker-rt").style("opacity", rOn ? 1 : 0);
    }

    function enforceArcVisibility() {
        const qOn = d3.select("#toggleQualification").property("checked");
        const rOn = d3.select("#toggleReportType").property("checked");

        // apply to freshly (re)created markers
        g.selectAll(".new-front-arc").style("opacity", qOn ? 1 : 0);
        g.selectAll(".new-front-arc2").style("opacity", rOn ? 1 : 0);
    }
    
    // Attach listener to checkbox
    d3.selectAll("#toggleQualification").on("change", function () {
        const QualificationisChecked = d3.select(this).property("checked");
        const ReportisChecked = d3.select("#toggleReportType").property("checked");
        updateQualificationArcs(QualificationisChecked, ReportisChecked);

        g.selectAll(".marker-sq").style("opacity", QualificationisChecked ? 1 : 0);
    });

    d3.select("#toggleReportType").on("change", function () {
        const ReportisChecked = d3.select(this).property("checked");
        const QualificationisChecked = d3.select("#toggleQualification").property("checked");
        updateReportArcs(QualificationisChecked, ReportisChecked);

        g.selectAll(".marker-rt").style("opacity", ReportisChecked ? 1 : 0);
    });

    arcSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(arc => {
        try{
            arc.removeEventListener("click", handleArcClick)
        }
        catch{
            console.error("No arc selected to remove the event handler:");
        }
        arc.addEventListener("click", handleArcClick);
        });
    });

    
    document.querySelector('#serious-filter').addEventListener('change', function() {
        const svgs = document.querySelectorAll('.SeriousDistSVG');
        svgs.forEach(svg => {
            svg.style.display = svg.style.display === 'none' ? 'block' : 'none';
        });
    });

    document.querySelector('#age-filter').addEventListener('change', function() {
        const svgs = document.querySelectorAll('.AgeDistSVG');
        svgs.forEach(svg => {
            svg.style.display = svg.style.display === 'none' ? 'block' : 'none';
        });
    });

    document.querySelector('#sex-filter').addEventListener('change', function() {
        const svgs = document.querySelectorAll('.SexDistSVG');
        svgs.forEach(svg => {
            svg.style.display = svg.style.display === 'none' ? 'block' : 'none';
        });
    });

    document.querySelector('#reportt-filter').addEventListener('change', function() {
        const svgs = document.querySelectorAll('.reportTDist');
        svgs.forEach(svg => {
            svg.style.display = svg.style.display === 'none' ? 'block' : 'none';
        });
    });

    document.querySelector('#sq-filter').addEventListener('change', function() {
        const svgs = document.querySelectorAll('.sourceDist');
        svgs.forEach(svg => {
            svg.style.display = svg.style.display === 'none' ? 'block' : 'none';
        });
    });

    // keep bands below
    g.selectAll(".front-category-segment, .new-front-arc, .new-front-arc2").lower();

    // ensure interactive/data layers are on top
    g.selectAll(".arc-cell").raise();
    g.selectAll(".circle-token").raise();

    enforceMarkerVisibility();
    enforceArcVisibility();
}

document.querySelector('.expnd-sidebar').addEventListener('click', function () {
    const sidebar = document.querySelector('.compare-sidebar');
    sidebar.classList.add('open');
});

document.querySelector('.colps-sidebar').addEventListener('click', function () {
    const sidebar = document.querySelector('.compare-sidebar');
    sidebar.classList.remove('open');
});

document.querySelector('.opn-compare-view').addEventListener('click', function () {
    const overlayPage = document.querySelector('.compare-overlay');
    overlayPage.classList.add('show');
});

document.querySelector('.close-btn').addEventListener('click', function () {
    const overlayPage = document.querySelector('.compare-overlay');
    overlayPage.classList.remove('show');
});

document.querySelector('.left-container-colps-btn').addEventListener('click', function () {
    const leftContainer = document.querySelector('.left-container');
    const img = this.querySelector('img');

    leftContainer.classList.toggle('collapsed');
    img.classList.toggle('rotated');
});

document.querySelector('.lower-container-colps-btn').addEventListener('click', function () {
    const lowerContainer = document.querySelector('.lower-container');
    const img = this.querySelector('img');

    lowerContainer.classList.toggle('collapsed');
    img.classList.toggle('rotated');
});

function collapseCountryColumn(){
    if (isCanadaMode){
        document.querySelector(".left-container").classList.add("CanadaMode")
        document.querySelector(".left-container-colps-btn").classList.add("CanadaMode")
    }
}

collapseCountryColumn()

processFilteredData([]);


































