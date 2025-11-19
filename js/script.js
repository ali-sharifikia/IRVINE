console.log("✅ script.js is loaded and using /data/Missing_rate_country.json");

document.querySelectorAll(".mode-selector-container > div").forEach(tab => {
  tab.addEventListener("click", () => {
    // Remove active from all tabs
    document.querySelectorAll(".mode-selector-container > div")
      .forEach(t => t.classList.remove("active"));

    // Add active to clicked tab
    tab.classList.add("active");

    // Hide all containers
    document.querySelectorAll(".body-container")
      .forEach(c => c.classList.remove("active"));

    // Show the matching one
    if (tab.classList.contains("openFDA-tab")) {
      document.getElementById("content-container").classList.add("active");
    } else if (tab.classList.contains("CanVig-tab")) {
      document.getElementById("Canada-vigilance-container").classList.add("active");
    } else if (tab.classList.contains("compMode-tab")) {
      document.getElementById("Compare-datasets-container").classList.add("active");
    }
  });
});

const svg = d3.select("svg");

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

function exportSelectedCountries() {
    const selectedCountries = svg.selectAll("path.country.selected")
        .data()
        .map(d => d.properties.name);

    const jsonOutput = { countries: selectedCountries };

    // ✅ Send data to backend and wait for response before redirecting
    fetch("/apply-filter/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(jsonOutput)
    })
    .then(res => {
        if (!res.ok) throw new Error("Failed to save filter");
        return res.json();
    })
    .then(data => {
        console.log("✅ Filter saved:", data);
        // ✅ Safe to redirect now
        window.location.href = "/analysis";
    })
    .catch(err => console.error("❌ Error saving filter:", err));
}



d3.json("/data/Missing_rate_country.json").then(function(jsonData) {
    const dataValues = jsonData.Missing_percentage;
    console.log(jsonData)

    const colorScalePurple = d3.scaleSequential(d3.interpolatePurples)
    .domain([0, d3.max(Object.values(jsonData.Total_contribution))]);

    const colorScale = d3.scaleSequential(d3.interpolateBlues)
        .domain([0, 50]);

    const tooltip = d3.select("body")
        .append("div")
        .attr("class", "tooltip");

    const continueButton = d3.select("#continue-button");
    const selectAllCheckbox = d3.select("#select-all-checkbox");

    function updateButtonState() {
        const anyCountrySelected = svg.selectAll("path.country.selected").size() > 0;
        const isSelectAllChecked = selectAllCheckbox.property("checked");
        
        const shouldBeActive = anyCountrySelected || isSelectAllChecked;

        continueButton
            .property("disabled", !shouldBeActive)
            .classed("continue-button-active", shouldBeActive)
            .classed("continue-button-deactive", !shouldBeActive);
    }

    function renderMap(jsonData, mode = "missing") {
        svg.selectAll("*").remove(); // Clear previous map
    
        const navHeight = document.querySelector('.header').offsetHeight;
        const width = window.innerWidth;
        const height = window.innerHeight - navHeight;
    
        svg.attr("width", width).attr("height", height);
    
        const projection = d3.geoNaturalEarth1()
            .scale(width / 6.5)
            .translate([width / 2, height / 2]);
    
        const path = d3.geoPath().projection(projection);
    
        const zoom = d3.zoom().scaleExtent([1, 8]).on("zoom", (event) => {
            svg.selectAll("path").attr("transform", event.transform);
        });
        svg.call(zoom);
    
        d3.json("/assets/world.geojson").then(function (geoData) {
            const countriesData = geoData.features.filter(d => d.properties.name !== "Antarctica");
    
            const dataValues = mode === "missing"
                ? jsonData.Missing_percentage
                : jsonData.Total_contribution;
    
            const colorScale = mode === "missing"
                ? d3.scaleSequential(d3.interpolateBlues).domain([0, 50])
                : d3.scaleSequential(d3.interpolatePurples)
                    .domain([Math.log(1), Math.log(d3.max(Object.values(jsonData.Total_contribution)))]);
    
            const boxContainer = d3.select("#box-container");
            boxContainer.selectAll(".box").remove();
    
            const boxesData = countriesData.map(d => {
                const countryName = d.properties.name;
                const code = Object.keys(country_dict).find(c => country_dict[c] === countryName);
                return {
                    name: countryName,
                    value: code ? dataValues[code] : undefined,
                    logValue: code && dataValues[code] ? Math.log(dataValues[code]) : undefined
                };
            });
    
            boxesData.sort((a, b) => (b.value || 0) - (a.value || 0));
    
            boxContainer.selectAll(".box")
                .data(boxesData.filter(d => d.value !== undefined))
                .enter()
                .append("div")
                .attr("class", "box country-button")
                .style("background-color", d => {
                    const val = mode === "total" ? d.logValue : d.value;
                    return colorScale(val);
                })
                .style("color", d => getTextColorBasedOnBg(colorScale(mode === "total" ? d.logValue : d.value)))
                .text(d => {
                    if (d.value === undefined) return `${d.name}: N/A`;
                    return mode === "missing"
                        ? `${d.name}: ${d.value.toFixed(2)}%`
                        : `${d.name}: ${formatLargeNumber(d.value)}`;
                })
                .on("click", function (event, d) {
                    const country = svg.selectAll("path.country")
                        .filter(pathData => pathData.properties.name === d.name);
                    const isSelected = d3.select(this).classed("selected");
                    d3.select(this).classed("selected", !isSelected);
                    country.classed("selected", !isSelected);
                    updateButtonState();
                });
    
            svg.selectAll("path")
                .data(countriesData)
                .enter()
                .append("path")
                .attr("class", "country")
                .attr("d", path)
                .attr("fill", d => {
                    const code = Object.keys(country_dict).find(c => country_dict[c] === d.properties.name);
                    const valRaw = code ? dataValues[code] : undefined;
                    const val = mode === "total" && valRaw ? Math.log(valRaw) : valRaw;
                    return val !== undefined ? colorScale(val) : '#ccc';
                })
                .style("pointer-events", d => {
                    const code = Object.keys(country_dict).find(c => country_dict[c] === d.properties.name);
                    return code && dataValues[code] !== undefined ? "auto" : "none";
                })
                .on("mouseover", function (event, d) {
                    const code = Object.keys(country_dict).find(c => country_dict[c] === d.properties.name);
                    const val = code ? dataValues[code] : undefined;
                    if (val !== undefined) {
                        tooltip.transition().duration(200).style("opacity", .9);
                        tooltip.html(`${d.properties.name}: ${val.toFixed(2)}${mode === "missing" ? "%" : ""}`)
                            .style("left", (event.pageX + 5) + "px")
                            .style("top", (event.pageY - 28) + "px");
                    }
                })
                .on("mouseout", () => tooltip.transition().duration(500).style("opacity", 0))
                .on("click", function (event, d) {
                    const box = boxContainer.selectAll(".box")
                        .filter(b => b.name === d.properties.name);
                    const isSelected = d3.select(this).classed("selected");
                    d3.select(this).classed("selected", !isSelected);
                    box.classed("selected", !isSelected);
                    updateButtonState();
                });
        });

        selectAllCheckbox.on("change", function () {
            const isChecked = selectAllCheckbox.property("checked");
        
            svg.selectAll("path.country")
                .classed("selected", function (d) {
                    const code = Object.keys(country_dict).find(key => country_dict[key] === d.properties.name);
                    return isChecked && code && (
                        (mode === "missing" && jsonData.Missing_percentage[code] !== undefined) ||
                        (mode === "total" && jsonData.Total_contribution[code] !== undefined)
                    );
                });
        
            d3.selectAll(".box")
                .classed("selected", function (d) {
                    const code = Object.keys(country_dict).find(key => country_dict[key] === d.name);
                    return isChecked && code && (
                        (mode === "missing" && jsonData.Missing_percentage[code] !== undefined) ||
                        (mode === "total" && jsonData.Total_contribution[code] !== undefined)
                    );
                });
        
            updateButtonState();
        });
    }


    function getTextColorBasedOnBg(hex) {
        // Convert hex to RGB
        const rgb = d3.color(hex);
        if (!rgb) return "black";
    
        const r = rgb.r / 255;
        const g = rgb.g / 255;
        const b = rgb.b / 255;
    
        // Calculate relative luminance
        const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    
        // Use white if too dark, else black
        return luminance < 0.47 ? "white" : "black";
    }

    function formatLargeNumber(num) {
        if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(2) + "B";
        if (num >= 1_000_000)     return (num / 1_000_000).toFixed(2) + "M";
        if (num >= 1_000)         return (num / 1_000).toFixed(2) + "K";
        return num.toString();
    }

    function updateMapColors(mode) {
        let newColorScale;
        let valueAccessor;
        let displayValueAccessor;

        if (mode === "missing") {
            newColorScale = d3.scaleSequential(d3.interpolateBlues).domain([0, 50]);
            valueAccessor = d => jsonData.Missing_percentage[d];
            displayValueAccessor = d => jsonData.Missing_percentage[d];
        } else {
            const maxVal = d3.max(Object.values(jsonData.Total_contribution));
            newColorScale = d3.scaleSequential(d3.interpolatePurples)
                .domain([Math.log(1), Math.log(maxVal)]);
            valueAccessor = d => Math.log(jsonData.Total_contribution[d] || 1);
            displayValueAccessor = d => jsonData.Total_contribution[d];
        }
    
        // Update country fill
        svg.selectAll("path.country")
            .transition()
            .duration(500)
            .attr("fill", d => {
                const code = Object.keys(country_dict).find(key => country_dict[key] === d.properties.name);
                const val = code ? valueAccessor(code) : undefined;
                return val !== undefined ? newColorScale(val) : '#ccc';
            });

        const sortedBoxesData = d3.selectAll(".box").data().slice().sort((a, b) => {
            const aCode = Object.keys(country_dict).find(key => country_dict[key] === a.name);
            const bCode = Object.keys(country_dict).find(key => country_dict[key] === b.name);
            const aVal = aCode ? displayValueAccessor(aCode) : -Infinity;
            const bVal = bCode ? displayValueAccessor(bCode) : -Infinity;
            return bVal - aVal;  // descending order
        });
        
        // Rebind the sorted data and reorder DOM
        const boxContainer = d3.select("#box-container");
        
        const boxes = boxContainer.selectAll(".box")
            .data(sortedBoxesData, d => d.name);
        
        // Reorder DOM elements based on sorted data
        boxes.order();
    
        // Update boxes
        d3.selectAll(".box")
            .transition()
            .duration(500)
            .style("background-color", d => {
                const code = Object.keys(country_dict).find(key => country_dict[key] === d.name);
                const val = code ? valueAccessor(code) : undefined;
                return val !== undefined ? newColorScale(val) : '#ccc';
            })
            .style("color", d => {
                const code = Object.keys(country_dict).find(key => country_dict[key] === d.name);
                if (!code) return "black";
            
                const val = valueAccessor(code);
                const bgColor = newColorScale(val);
                return getTextColorBasedOnBg(bgColor);
            })
            .text(d => {
                const code = Object.keys(country_dict).find(key => country_dict[key] === d.name);
                const rawVal = code ? displayValueAccessor(code) : undefined;
                if (rawVal === undefined) return `${d.name}: N/A`;
            
                if (mode === "missing") {
                    return `${d.name}: ${rawVal.toFixed(2)}%`;
                } else {
                    return `${d.name}: ${formatLargeNumber(rawVal)}`;
                }
            });
    }
    

    window.addEventListener('resize', renderMap);
    renderMap(jsonData, "missing"); // initial mode

    d3.select("#country-missing-percentage").on("change", function () {
        if (this.checked) renderMap(jsonData, "missing");
    });
    
    d3.select("#country-total-data").on("change", function () {
        if (this.checked) renderMap(jsonData, "total");
    });

    d3.select("#continue-button").on("click", exportSelectedCountries);
});


document.getElementById("continue-canada-btn")?.addEventListener("click", async () => {
  // We hit the special endpoint which runs the script and serves analysis.html
  // (We simply navigate; the server runs the script before serving the page)
  window.location.href = "/analysis/canada?source=canvig";
});
