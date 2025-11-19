
// Globals that createDetailSVG reads as unqualified identifiers
if (typeof RadialTotalColor === 'undefined') {
  var RadialTotalColor = (window.RadialTotalColor || '#7bb1ff');
}
if (typeof HeaderTitleBackgroundColor === 'undefined') {
  var HeaderTitleBackgroundColor = (window.HeaderTitleBackgroundColor || '#E5E7EB');
}
if (typeof isCanadaMode === 'undefined') {
  var isCanadaMode = false;
}

(function () {
  const KMIN = 0.1, KMAX = 6;          // same as your d3.zoom scaleExtent
  const SL_MIN = 1, SL_MAX = 100;      // your HTML slider

  function sliderToScale(v) {
    // exponential mapping => nicer feel
    const t = (v - SL_MIN) / (SL_MAX - SL_MIN);
    return KMIN * Math.pow(KMAX / KMIN, t);
  }
  function scaleToSlider(k) {
    const t = Math.log(k / KMIN) / Math.log(KMAX / KMIN);
    return Math.round(SL_MIN + t * (SL_MAX - SL_MIN));
  }

  // A tiny bus to keep both panels + the slider in sync
  window.__compareZoomBus = {
    panels: {}, syncing: false,
    register(key, svg, zoom, defaultX, defaultY, defaultScale) {
      this.panels[key] = { svg, zoom, defaultX, defaultY };
      const slider = document.getElementById("zoomslider");
      if (slider && !slider.dataset.bound) {
        // initialize slider and bind once
        slider.min = String(SL_MIN);
        slider.max = String(SL_MAX);
        slider.step = "1";
        slider.value = String(scaleToSlider(defaultScale));
        slider.dataset.bound = "1";

        slider.addEventListener("input", () => {
          const k = sliderToScale(+slider.value);
          this.syncAll(k);  // push scale to both panels
        });
      }
    },
    syncAll(k, sourceKey) {
      if (this.syncing) return;
      this.syncing = true;

      // reflect in the slider (also when user wheel-zooms a panel)
      const slider = document.getElementById("zoomslider");
      if (slider) slider.value = String(scaleToSlider(k));

      // apply to all panels (except the source that already has it)
      Object.entries(this.panels).forEach(([key, p]) => {
        if (key === sourceKey) return;
        p.svg.call(
          p.zoom.transform,
          d3.zoomIdentity.translate(p.defaultX, p.defaultY).scale(k)
        );
      });

      this.syncing = false;
    }
  };
})();

function createDetailSVG(className, data, fillColor) {
  const parentElement = d3.select(".detail-container");

  // Wrapper DIV (the one you size in CSS)
  const wrapper = document.createElement("div");
  wrapper.classList.add("detail-block", className);
  wrapper.style.width = "100%";
  wrapper.style.position = "relative";
  wrapper.style.overflow = "hidden";
  parentElement.node().appendChild(wrapper);

  // Helper: make any svg responsive to wrapper size
  function makeResponsive(svg, vbw, vbh) {
    svg.setAttribute("viewBox", `0 0 ${vbw} ${vbh}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.style.width = "100%";
    svg.style.height = "auto";
    svg.style.display = "block";
  }

  // Use WRAPPER width for all measurements
  const wrapperWidth = wrapper.getBoundingClientRect().width;
  let parentWidth = wrapperWidth;

  // ---------- 4) Age distribution Histogram ----------
  const AGE_H = 250;
  const svg3 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg3.classList.add("detail-svg", "AgeDistSVG", className);
  makeResponsive(svg3, parentWidth, AGE_H);

  const rectWidth = parentWidth;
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

    const maxBarWidth = 10;
    const barCount = ageData.length;
    const rawBarWidth = (rectWidth - margin.left - margin.right) / barCount;
    const barWidth = Math.min(rawBarWidth, maxBarWidth);
    let isGroupedView = false;

    const ageGroups = [
      { label: "0-1 Month",        range: [0, 0.08], color: "#fca5a5" },
      { label: "2 Month - 1 Year", range: [0.08, 1], color: "#fdba74" },
      { label: "3 - 11 Year",      range: [3, 11],   color: "#fcd34d" },
      { label: "12 - 17 Year",     range: [12, 17],  color: "#86efac" },
      { label: "18 - 64 Year",     range: [18, 64],  color: "#60a5fa" },
      { label: "65 - 85 Year",     range: [65, 85],  color: "#c084fc" },
      { label: ">85 Year",         range: [86, 110], color: "#f472b6" }
    ];

    function getAgeGroupColor(age) {
      const group = ageGroups.find(g => age >= g.range[0] && age <= g.range[1]);
      return group ? group.color : "#d1d5db";
    }

    // Toolbar via foreignObject
    const foreignObject = document.createElementNS("http://www.w3.org/2000/svg", "foreignObject");
    foreignObject.setAttribute("x", 0);
    foreignObject.setAttribute("y", 0);
    foreignObject.setAttribute("width", "100%");
    foreignObject.setAttribute("height", 40);
    foreignObject.setAttribute("class", "histogram-toolbar-container");

    const toolbar = document.createElement("div");
    toolbar.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
    toolbar.style.display = "flex";
    toolbar.style.justifyContent = "space-between";
    toolbar.style.alignItems = "center";
    toolbar.style.height = "100%";
    toolbar.classList.add("histogram-toolbar");

    const legendIconWrapper = document.createElement("div");
    legendIconWrapper.style.position = "relative";
    legendIconWrapper.style.display = "inline-block";

    const legendIcon = document.createElement("div");
    legendIcon.innerHTML = "&#x2753;";
    legendIcon.style.cursor = "pointer";
    legendIcon.style.padding = "4px 8px";
    legendIcon.style.border = "1px solid #ccc";
    legendIcon.style.borderRadius = "4px";
    legendIcon.classList.add("legend-icon");

    if (!document.querySelector("#global-legend-tooltip")) {
      const tip = document.createElement("div");
      tip.id = "global-legend-tooltip";
      Object.assign(tip.style, {
        position: "absolute", background: "white", border: "1px solid #ccc",
        padding: "6px 8px", fontSize: "10px", borderRadius: "4px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)", zIndex: 9999, display: "none"
      });
      tip.innerHTML = `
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
        </div>`;
      document.body.appendChild(tip);
    }
    const globalTooltip = document.querySelector("#global-legend-tooltip");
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
    legendIconWrapper.appendChild(legendIcon);

    const title = document.createElement("div");
    title.textContent = "Age Distribution";
    title.style.fontWeight = "bold";
    title.style.fontSize = "12px";

    const toggleBtn = document.createElement("div");
    toggleBtn.textContent = "View by Age Groups";
    toggleBtn.style.padding = "4px 8px";
    toggleBtn.style.cursor = "pointer";
    toggleBtn.style.fontSize = "12px";
    toggleBtn.classList.add("age-toggle-btn");

    toolbar.appendChild(legendIconWrapper);
    toolbar.appendChild(title);
    toolbar.appendChild(toggleBtn);
    foreignObject.appendChild(toolbar);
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

      bar.addEventListener("mouseenter", () => {
        bar.setAttribute("fill", "#000");
        barTooltip.innerHTML = `
          <div><strong>Age:</strong> ${d.age}</div>
          <div><strong>Age Group:</strong> ${group?.label || "Unknown"}</div>
          <div><strong>Frequency:</strong> ${d.freq}</div>`;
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

    const xBox = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    xBox.setAttribute("x", 0);
    xBox.setAttribute("y", rectHeight - margin.bottom + 55);
    xBox.setAttribute("width", rectWidth);
    xBox.setAttribute("height", 25);
    xBox.setAttribute("fill", "white");
    xBox.setAttribute("stroke", "black");
    xBox.setAttribute("stroke-width", 1);
    svg3.appendChild(xBox);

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
      const freq = ageData.reduce((sum, d) =>
        (d.age >= group.range[0] && d.age <= group.range[1]) ? sum + d.freq : sum, 0);
      return { label: group.label, freq, color: group.color };
    });

    toggleBtn.addEventListener("click", () => {
      isGroupedView = !isGroupedView;
      svg3.querySelectorAll(".raw-view-bar, .age-group-bar, .x-label").forEach(el => el.remove());

      if (isGroupedView) {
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

          bar.addEventListener("mouseenter", () => {
            barTooltip.innerHTML = `
              <div><strong>Age Group:</strong> ${d.label}</div>
              <div><strong>Frequency:</strong> ${d.freq}</div>`;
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

          bar.addEventListener("mouseenter", () => {
            bar.setAttribute("fill", "#000");
            barTooltip.innerHTML = `
              <div><strong>Age:</strong> ${d.age}</div>
              <div><strong>Age Group:</strong> ${group?.label || "Unknown"}</div>
              <div><strong>Frequency:</strong> ${d.freq}</div>`;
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
  wrapper.appendChild(svg3);

  // ---------- 1) Total Missing % ----------
  const BAR_H = 30;
  const svg1 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg1.classList.add("detail-svg", className);
  makeResponsive(svg1, parentWidth, BAR_H);

  const detailColor = RadialTotalColor;
  const colorScaleDetailsvg1 = d3.scaleLinear()
    .domain([0, 100])
    .range([d3.color(detailColor).brighter(3), d3.color(detailColor).darker(3)]);

  const rect1 = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect1.setAttribute("x", 0);
  rect1.setAttribute("y", 0);
  rect1.setAttribute("width", parentWidth);
  rect1.setAttribute("height", BAR_H);
  rect1.setAttribute("stroke", "black");
  rect1.setAttribute("stroke-width", 1);
  rect1.setAttribute("fill", colorScaleDetailsvg1(data.inClassMissingPercentage));
  svg1.appendChild(rect1);

  const inClassMissingPercentage = data.inClassMissingPercentage || 0;

  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", parentWidth / 2);
  text.setAttribute("y", BAR_H / 2);
  text.setAttribute("dominant-baseline", "middle");
  text.setAttribute("text-anchor", "middle");
  text.setAttribute("fill", "black");
  text.setAttribute("font-weight", "bold");
  text.setAttribute("font-size", "16px");
  text.textContent = `${inClassMissingPercentage.toFixed(3)}%`;
  svg1.appendChild(text);

  wrapper.appendChild(svg1);

  const svgWidth = parentWidth; // distributions use wrapper width

  // ---------- 2) Seriousness distribution ----------
  const svg2 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg2.classList.add("detail-svg", className, "SeriousDistSVG", className);
  makeResponsive(svg2, parentWidth, BAR_H);
  if (document.querySelector("#serious-filter").checked == false) {
    svg2.style.display = "none";
  }

  const seriousnessLabels = isCanadaMode
    ? { "1": "Serious", "2": "Non-Serious" }
    : { "1.0": "Serious", "2.0": "Non-Serious" };

  const seriousDist = data.seriousDist || {};
  const total = Object.values(seriousDist).reduce((s, c) => s + c, 0);
  let offset = 0;
  const seriousnessColors = isCanadaMode
    ? { "1": "#f58a8a", "2": "#fde698" }
    : { "1.0": "#f58a8a", "2.0": "#fde698" };

  for (const [key, count] of Object.entries(seriousDist)) {
    const width = total ? (count / total) * svgWidth : 0;

    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", offset);
    rect.setAttribute("y", 0);
    rect.setAttribute("width", width);
    rect.setAttribute("height", BAR_H);
    rect.setAttribute("fill", seriousnessColors[key] || "#d1d5db");
    rect.setAttribute("stroke", "black");
    rect.setAttribute("stroke-width", 1);
    svg2.appendChild(rect);

    const percent = total ? ((count / total) * 100).toFixed(0) : "0";
    const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
    t.setAttribute("x", offset + width / 2);
    t.setAttribute("y", 20);
    t.setAttribute("text-anchor", "middle");
    t.setAttribute("fill", "black");
    t.setAttribute("font-weight", "bold");
    const label = seriousnessLabels[key] || key;
    t.textContent = `${label}: ${percent}%`;
    if (width > 150) svg2.appendChild(t);

    offset += width;
  }
  wrapper.appendChild(svg2);

  // ---------- 3) Sex Distribution ----------
  const svgSex = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svgSex.classList.add("detail-svg", className, "SexDistSVG", className);
  makeResponsive(svgSex, parentWidth, BAR_H);
  if (document.querySelector("#sex-filter") && document.querySelector("#sex-filter").checked === false) {
    svgSex.style.display = "none";
  }

  const sexDist = data.sexDist || {};
  const sexTotal = Object.values(sexDist).reduce((s, c) => s + c, 0);
  let sexOffset = 0;
  const sexColors = isCanadaMode
    ? { "1": "#aacffc", "2": "#fab9db" }
    : { "1.0": "#aacffc", "2.0": "#fab9db" };
  const iconPaths = isCanadaMode
    ? { "1": "/assets/male.png", "2": "/assets/female.png" }
    : { "1.0": "assets/male.png", "2.0": "assets/female.png" };

  for (const [key, count] of Object.entries(sexDist)) {
    const width = sexTotal ? (count / sexTotal) * svgWidth : 0;

    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", sexOffset);
    rect.setAttribute("y", 0);
    rect.setAttribute("width", width);
    rect.setAttribute("height", BAR_H);
    rect.setAttribute("fill", sexColors[key] || "#d1d5db");
    rect.setAttribute("stroke", "black");
    rect.setAttribute("stroke-width", 1);
    svgSex.appendChild(rect);

    const percent = sexTotal ? ((count / sexTotal) * 100).toFixed(0) : "0";

    if (width > 50) {
      const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
      image.setAttribute("href", iconPaths[key]);
      image.setAttribute("x", sexOffset + width / 2 - 20);
      image.setAttribute("y", 7);
      image.setAttribute("width", 14);
      image.setAttribute("height", 14);
      svgSex.appendChild(image);

      const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
      t.setAttribute("x", sexOffset + width / 2 + 2);
      t.setAttribute("y", 20);
      t.setAttribute("text-anchor", "start");
      t.setAttribute("fill", "black");
      t.setAttribute("font-weight", "bold");
      t.textContent = `${percent}%`;
      svgSex.appendChild(t);
    }

    sexOffset += width;
  }
  wrapper.appendChild(svgSex);

  // ---------- 5) Source Qualification & Report Type ----------
  if (
    data.category === "Patient Sex" ||
    data.category === "Patient Weight" ||
    data.category === "Patient Age" ||
    data.category === "Total" ||
    (isCanadaMode && data.category === "Patient Height")
  ) {
    // Using the WRAPPER width here:
    const W = parentWidth;
    const H = 75, headerH = 25, labelH = 20, cellH = 30;
    const heat = d3.scaleSequential(d3.interpolateBlues).domain([0, 100]);
    const isCanada = !!window.isCanadaMode;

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
          'Consumer/other non-health professional': 'Consumer / non-health'
        }
      : {
          '1': 'Physician',
          '2': 'Pharmacist',
          '3': 'Other health professional',
          '4': 'Lawyer',
          '5': 'Consumer / non-health'
        };

    function orderedKeys(obj, order) {
      const present = Object.keys(obj || {}).map(k => String(k).trim());
      const inOrder = order.filter(k => present.includes(k));
      const extras = present.filter(k => !order.includes(k));
      return [...inOrder, ...extras];
    }

    function drawRow(title, dataObj, order, labelMap, typeClass) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.classList.add("detail-svg", className);
      if (typeClass) svg.classList.add(typeClass);
      makeResponsive(svg, W, H);
      wrapper.appendChild(svg);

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

(function () {
  const FDA_FILE = "/data/Main_missing_analysis.json";
  const CAN_FILE = "/data/Main_missing_CanadaVigilance_analysis.json";

  const WIDTH = 500, HEIGHT = 500;
  const innerRadius = 100, outerRadius = 150;
  const maxAngle = (3 * Math.PI) / 2;
  const RadialTotalColor = window.RadialTotalColor || "#7bb1ff";

  const CATS = ["Treatment Duration", "Drug Indication", "Dosage", "Drug Route"];

  const categoryColorMap = {
    "Treatment Duration": "#65E85E",
    "Drug Indication":   "#EEC1F0",
    "Dosage":            "#D5D887",
    "Drug Route":        "#C2C2F0"
  };

  // ---- global cache + event bus helpers ----
  window.__compareCache = window.__compareCache || {};

  // defaults required by createDetailSVG()
  // Needed by createDetailSVG()
  window.HeaderTitleBackgroundColor = window.HeaderTitleBackgroundColor || '#E5E7EB';

  // Make sure body-level tooltip + filters exist so createDetailSVG never errors
  (function ensureDetailDeps(){
    if (!document.getElementById('age-bar-tooltip')) {
      const tt = document.createElement('div');
      tt.id = 'age-bar-tooltip';
      Object.assign(tt.style, {
        position:'absolute', display:'none', background:'#fff',
        border:'1px solid #ccc', padding:'6px 8px', fontSize:'12px', zIndex:9999
      });
      document.body.appendChild(tt);
    }
    ["serious-filter","sex-filter","reportt-filter","sq-filter","age-filter"].forEach(id=>{
      if (!document.getElementById(id)) {
        const inp = document.createElement('input');
        inp.type='checkbox'; inp.id=id; inp.checked=true; inp.style.display='none';
        document.body.appendChild(inp);
      }
    });
  })();


  // hidden filters so createDetailSVG() never errors if checkboxes are absent
  (function ensureHiddenDetailFilters(){
    ["serious-filter","sex-filter","reportt-filter","sq-filter","age-filter"].forEach(id => {
      if (!document.getElementById(id)) {
        const inp = document.createElement("input");
        inp.type = "checkbox"; inp.id = id; inp.checked = true; inp.style.display = "none";
        document.body.appendChild(inp);
      }
    });
  })();


  // track last selection for toggle-off
  window.__lastSelection = window.__lastSelection || null;

  // compare two selections
  function sameSel(a, b) {
    if (!a || !b) return false;
    if (a.type !== b.type) return false;
    if (a.type === "cell") return a.selector === b.selector && a.category === b.category;
    if (a.type === "radial") return a.feature === b.feature;
    if (a.type === "total") return true;
    return false;
  }

  // clear selection cross-panel
  function broadcastClearSelection() {
    window.dispatchEvent(new CustomEvent("compare:clear"));
  }

  // used by createDetailSVG; ensure hidden “filters” exist so it never errors
  function ensureHiddenDetailFilters() {
    ["serious-filter","sex-filter","reportt-filter","sq-filter","age-filter"].forEach(id => {
      if (!document.getElementById(id)) {
        const inp = document.createElement("input");
        inp.type = "checkbox";
        inp.id = id;
        inp.checked = true;
        inp.style.display = "none";
        document.body.appendChild(inp);
      }
    });
  }
  ensureHiddenDetailFilters();

  // tiny helper for parsing JSON-ish fields
  function parseMaybeJSON(x) {
    if (x == null) return {};
    if (typeof x === "object") return x;
    try { return JSON.parse(x); } catch { return {}; }
  }


  function broadcastSelection(sel) {
    window.dispatchEvent(new CustomEvent("compare:select", { detail: sel }));
  }

  // render details in both containers using user's original function if present
  // Build the data object that your createDetailSVG(className, data, fillColor) expects
  function buildDetailDataForSelection(dbKey, sel){
    const ctx = window.__compareCache[dbKey];
    if (!ctx) return null;
    const rows = ctx.rows || rowsFrom(ctx.raw);
    const isCan = (dbKey === 'CAN');

    const sqKeys = isCan
      ? ["Physician","Pharmacist","Other health professional","Lawyer","Consumer/other non-health professional"]
      : [1,2,3,4,5];

    const rtKeys = isCan
      ? ["Spontaneous","Study","Published","Other","Unknown"]   // include Published if present
      : [1,2,3,4];

    function findRow(feature, classType, classValue){
      return rows.find(r =>
        r.Feature === feature &&
        r.ClassType === classType &&
        (classValue == null ? true : String(r.ClassValue).trim() === String(classValue).trim())
      );
    }
    function pack(row){
      return {
        inClassMissingPercentage: (row && isFinite(row.InClassMissingPct)) ? +row.InClassMissingPct : 0,
        seriousDist: parseMaybeJSON(row?.SeriousDist),
        sexDist:     parseMaybeJSON(row?.SexDist),
        ageDist:     parseMaybeJSON(row?.AgeDist)
      };
    }

    let feature, row;

    // Category/SQ/RT arc-cells
    if (sel.type === 'cell') {
      feature = sel.category;
      const mQ = sel.selector && sel.selector.match(/qualification-(\d+)/);
      const mR = sel.selector && sel.selector.match(/report-(\d+)/);

      if (/Total-arc-cell/.test(sel.selector || '')) {
        row = findRow(feature, 'Overall', null);
      } else if (mQ) {
        const idx = Math.max(1, Math.min(sqKeys.length, +mQ[1])) - 1;
        row = findRow(feature, 'Primary Source Qualification', sqKeys[idx]);
      } else if (mR) {
        const idx = Math.max(1, Math.min(rtKeys.length, +mR[1])) - 1;
        row = findRow(feature, 'reporttype', rtKeys[idx]);
      } else {
        row = findRow(feature, 'Overall', null);
      }
      return { category: feature, ...pack(row) };
    }

    // Radials and central total
    if (sel.type === 'radial') feature = sel.feature;
    else if (sel.type === 'total') feature = 'Total';

    row = findRow(feature, 'Overall', null);
    const base = pack(row);

    // RT/SQ heatmaps (only used by createDetailSVG for allowed features)
    const reportTypeMissing = {};
    rtKeys.forEach(k => {
      const rr = findRow(feature, 'reporttype', k);
      if (rr) reportTypeMissing[String(k)] = isFinite(rr.InClassMissingPct) ? +rr.InClassMissingPct : 0;
    });
    const sourceQualificationMissing = {};
    sqKeys.forEach(k => {
      const rr = findRow(feature, 'Primary Source Qualification', k);
      if (rr) sourceQualificationMissing[String(k)] = isFinite(rr.InClassMissingPct) ? +rr.InClassMissingPct : 0;
    });

    return { category: feature, ...base, reportTypeMissing, sourceQualificationMissing };
  }

// Render details for both sides using your EXACT createDetailSVG
function renderDetailsForBoth(selection) {
  const cache = window.__compareCache;
  if (!cache.FDA || !cache.CAN) return;

  // helper to ensure createDetailSVG writes into the correct container
  function setActiveDetailContainer(sel) {
    document.querySelectorAll(".detail-container").forEach(n => n.classList.remove("detail-container"));
    const target = document.querySelector(sel);
    if (target) target.classList.add("detail-container");
  }

  // Clear both containers
  d3.select(".openFDA-detail").html("");
  d3.select(".canadavig-detail").html("");

  // OpenFDA
  setActiveDetailContainer(".openFDA-detail");
  window.isCanadaMode = (isCanadaMode = false);
  const fdaData = buildDetailDataForSelection("FDA", selection);
  if (fdaData && typeof window.createDetailSVG === "function") {
    try { window.createDetailSVG("openfda", fdaData, (categoryColorMap[fdaData.category] || RadialTotalColor)); } catch(e){ console.error(e); }
  }

  // Canada Vigilance
  setActiveDetailContainer(".canadavig-detail");
  window.isCanadaMode = (isCanadaMode = true);
  const canData = buildDetailDataForSelection("CAN", selection);
  if (canData && typeof window.createDetailSVG === "function") {
    try { window.createDetailSVG("canadavig", canData, (categoryColorMap[canData.category] || RadialTotalColor)); } catch(e){ console.error(e); }
  }
}



  function makePanel(containerSelector, isCanadaMode) {
    const root = d3.select(containerSelector);
    const hostEl = document.querySelector(containerSelector);
    Object.assign(hostEl.style, {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    });
    root.selectAll("svg.compare-viz").remove();

    const currentArcRadii = {};

    const svg = root
      .append("svg")
      .attr("class", "compare-viz")
      .attr("viewBox", `0 0 ${WIDTH} ${HEIGHT}`)
      .attr("preserveAspectRatio", "xMidYMid meet")
      .style("width", "100%")
      .style("height", "100%");

    const g = svg.append("g")
      .attr("transform", `translate(${WIDTH / 2}, ${HEIGHT / 2})`);

    // Zoom
    const defaultScale = 0.85, defaultX = WIDTH / 2, defaultY = HEIGHT / 2;
    const zoom = d3.zoom().scaleExtent([0.1, 6]).on("zoom", (event) => {
      const fixed = d3.zoomIdentity.translate(defaultX, defaultY).scale(event.transform.k);
      g.attr("transform", fixed);
      if (window.__compareZoomBus) {
        window.__compareZoomBus.syncAll(event.transform.k, containerSelector);
      }
    });
    svg.call(zoom);
    svg.transition().duration(1)
      .call(zoom.transform, d3.zoomIdentity.translate(defaultX, defaultY).scale(defaultScale));

    if (window.__compareZoomBus) {
      window.__compareZoomBus.register(
        containerSelector, svg, zoom, defaultX, defaultY, defaultScale
      );
    }

    // ---- arc generators ----
    const radialArc = d3.arc()
      .innerRadius((d, i) => innerRadius + i * 20)
      .outerRadius((d, i) => innerRadius + (i + 1) * 20)
      .startAngle(0)
      .endAngle(d => (d.missingPercentage / 100) * maxAngle)
      .padAngle(0.01)
      .padRadius(innerRadius);

    const backgroundArc = d3.arc()
      .innerRadius((d, i) => innerRadius + i * 20)
      .outerRadius((d, i) => innerRadius + (i + 1) * 20)
      .startAngle(0)
      .endAngle(maxAngle)
      .padAngle(0.01)
      .padRadius(innerRadius);

    const categoryArc = d3.arc()
      .innerRadius(outerRadius + 20)
      .outerRadius(outerRadius + 50)
      .startAngle(d => d.startAngle)
      .endAngle(d => d.endAngle)
      .padAngle(0.02);

    const frontCategoryArc = d3.arc()
      .innerRadius(outerRadius + 50)
      .outerRadius(outerRadius + 70)
      .startAngle(d => d.startAngle)
      .endAngle(d => d.endAngle)
      .padAngle(0.02);

    // ---- helpers for building SQ/RT rings with markers ----
    function updateArcLayer(selector, newData, innerR, outerR) {
      const arcGen = d3.arc()
        .innerRadius(innerR).outerRadius(outerR)
        .startAngle(d => d.startAngle).endAngle(d => d.endAngle)
        .padAngle(selector.includes("front") ? 0.02 : 0.1);

      const isSQ = /\.arc-cell-qualification-/.test(selector);
      const isRT = /\.arc-cell-report-/.test(selector);

      const groups = g.selectAll(`${selector}-group`).data(newData, d => d.category);

      const enter = groups.enter()
        .append("g")
        .attr("class", d => `${selector.replace(".", "")}-group arc-group-${sanitize(d.category)}`)
        .datum(d => d);

      enter.append("path")
        .attr("class", selector.replace(".", ""))
        .classed("arc-cell", true)
        .attr("d", arcGen)
        .attr("fill", "white")
        .attr("stroke", "black");

      const merged = enter.merge(groups);
      merged.select("path").attr("d", arcGen);

      // markers (one per 10%)
      merged.each(function (d) {
        const grp = d3.select(this);
        grp.selectAll("circle").remove();

        const n = Math.floor((d.inClassMissingPercentage || 0) / 10);
        if (n === 0) return;

        const rMid = (innerR + outerR) / 2;
        const step = ((d.endAngle - d.startAngle) / 10) - 0.01;

        for (let i = 0; i < n; i++) {
          const ang = d.startAngle + step * (i + 0.5) + 0.05;
          const sub = d3.arc()
            .innerRadius(rMid - 0.01).outerRadius(rMid + 0.01)
            .startAngle(ang - 0.001).endAngle(ang + 0.001);
          const [x, y] = sub.centroid(d);
          grp.append("circle")
            .attr("cx", x).attr("cy", y).attr("r", 3).attr("fill", "#000")
            .classed("circle-token", true)
            .classed("marker-sq", isSQ)
            .classed("marker-rt", isRT);
        }
      });

      groups.exit().remove();
      currentArcRadii[selector] = { inner: innerR, outer: outerR };

      function sanitize(str) {
        return String(str).replace(/\s+/g, "-").replace(/[^\w-]/g, "");
      }
    }

    // Move arcs AND smoothly re-position their dots
    function setArc(selector, inner, outer, dur = 500) {
      const prev = currentArcRadii[selector] || { inner, outer };
      const next = { inner, outer };
      const gen = d3.arc()
        .innerRadius(inner).outerRadius(outer)
        .startAngle(d => d.startAngle).endAngle(d => d.endAngle)
        .padAngle(0.1);

      const r0 = (prev.inner + prev.outer) / 2;
      const r1 = (next.inner + next.outer) / 2;
      const rInterp = d3.interpolateNumber(r0, r1);

      const sel = g.selectAll(selector);
      const t = sel
        .transition()
        .duration(dur)
        .attr("d", gen)
        .tween("move-dots", function(d) {
          const grp = d3.select(this.parentNode);
          const dots = grp.selectAll("circle");
          const nDots = Math.floor((d.inClassMissingPercentage || 0) / 10);
          const step = ((d.endAngle - d.startAngle) / 10) - 0.01;

          return function(t) {
            const mid = rInterp(t);
            for (let i = 0; i < nDots; i++) {
              const ang = d.startAngle + step * (i + 0.5) + 0.05;
              const p = d3.arc()
                .innerRadius(mid - 0.01).outerRadius(mid + 0.01)
                .startAngle(ang - 0.001).endAngle(ang + 0.001);
              const [x, y] = p.centroid(d);
              const node = dots.nodes()[i];
              if (node) d3.select(node).attr("cx", x).attr("cy", y);
            }
          };
        });

      currentArcRadii[selector] = next;
      return t;
    }

    function setBand(selector, inner, outer, dur = 500) {
      const gen = d3.arc()
        .innerRadius(inner).outerRadius(outer)
        .startAngle(d => d.startAngle).endAngle(d => d.endAngle)
        .padAngle(0.02);
      currentArcRadii[selector] = { inner, outer };
      return g.selectAll(selector).transition().duration(dur).attr("d", gen);
    }

    const radialColorScale = d3.scaleLinear()
      .domain([0, 50, 100])
      .range([
        d3.color(RadialTotalColor).brighter(0.8),
        d3.color(RadialTotalColor),
        d3.color(RadialTotalColor).darker(2.2)
      ])
      .interpolate(d3.interpolateHcl);

    // ---- data helpers ----
    function rowsFrom(raw) {
      const keys = Object.keys(raw.Feature || {});
      return keys.map(k => ({
        Feature: raw.Feature[k],
        Country: raw.Country[k],
        TotalValues: +raw["Total Values"][k],
        TotalMissing: +raw["Total Missing Values"][k],
        TotalMissingPct: +raw["Total Missing Percentage"][k],
        ClassType: raw["Class Type"][k],
        ClassValue: raw["Class Value"][k],
        InClassTotal: +raw["Total Values in Class"][k],
        InClassMissing: +raw["Missing Values in Class"][k],
        InClassMissingPct: +raw["Missing Percentage in Class"][k],
        AgeDist: raw["Age Distribution"][k],
        SeriousDist: raw["Seriousness Distribution"][k],
        SexDist: raw["Sex Distribution"][k],
      }));
    }

    function weightedMissingPct(all, feature) {
      const xs = all.filter(r => r.Feature === feature);
      const num = xs.reduce((s, r) => s + r.InClassTotal * (isFinite(r.InClassMissingPct) ? r.InClassMissingPct : 0), 0);
      const den = xs.reduce((s, r) => s + r.InClassTotal, 0);
      return den ? num / den : 0;
    }

    function categoryMissingPct(all, feature) {
      const row = all.find(r => r.Feature === feature && r.ClassType === "Overall");
      if (!row) return 0;
      return isFinite(row.InClassMissingPct) ? row.InClassMissingPct : (row.TotalMissingPct || 0);
    }

    function adapt(raw) {
      const all = rowsFrom(raw);

      const tRows = all.filter(r => r.Feature === "Total" && r.ClassType === "Overall");
      const tVal = tRows.reduce((s, r) => s + r.TotalValues, 0);
      const tMis = tRows.reduce((s, r) => s + r.TotalMissing, 0);
      const totalPct = tVal ? (tMis / tVal) * 100 : 0;

      const radials = [
        { feature: "Patient Sex",    missingPercentage: weightedMissingPct(all, "Patient Sex") },
        { feature: "Patient Age",    missingPercentage: weightedMissingPct(all, "Patient Age") },
        { feature: "Patient Weight", missingPercentage: weightedMissingPct(all, "Patient Weight") },
      ];

      const categories = CATS.map(name => ({
        name,
        missingPercentage: categoryMissingPct(all, name)
      }));

      const overallByCat = categories.map(c => ({
        category: c.name,
        inClassMissingPercentage: c.missingPercentage,
        class: "Total Missing Values:"
      }));

      // Source Qualification
      const sqKeysCan = ["Physician","Pharmacist","Other health professional","Lawyer","Consumer/other non-health professional"];
      const sqKeysFDA = [1,2,3,4,5];
      const sqRows = all.filter(r => r.ClassType === "Primary Source Qualification");
      const bySQ = keyVal => CATS.map(cat => {
        const r = sqRows.find(x => x.Feature === cat && String(x.ClassValue).trim() === String(keyVal).trim());
        return { category: cat, inClassMissingPercentage: r ? (r.InClassMissingPct || 0) : 0, class: `Source Qualification ${keyVal}` };
      });
      const sqBuckets = (isCanadaMode ? sqKeysCan : sqKeysFDA).map(bySQ);

      // Report Type
      const rtKeysCan = ["Spontaneous","Study","Other","Unknown"];
      const rtKeysFDA = [1,2,3,4];
      const rtRows = all.filter(r => r.ClassType === "reporttype");
      const byRT = keyVal => CATS.map(cat => {
        const r = rtRows.find(x => x.Feature === cat && String(x.ClassValue).trim() === String(keyVal).trim());
        return { category: cat, inClassMissingPercentage: r ? (r.InClassMissingPct || 0) : 0, class: `Report Type ${keyVal}` };
      });
      const rtBuckets = (isCanadaMode ? rtKeysCan : rtKeysFDA).map(byRT);

      return { totalPct, radials, categories, overallByCat, sqBuckets, rtBuckets };
    }

    function render(raw) {
      const data = adapt(raw);

      // ---- center total ----
      const centerColor = d3.scaleLinear()
        .domain([0, 100])
        .range([d3.color(RadialTotalColor).brighter(3), d3.color(RadialTotalColor).darker(3)]);
      const center = g.append("g").attr("class", "central-circle-group");
      center.append("circle").attr("r", 80).attr("fill", centerColor(data.totalPct)).attr("stroke", "black");
      center.append("text").attr("text-anchor", "middle").attr("y", -10)
        .style("font-size", "16px").style("font-weight", "bold").text("Total Missing");
      center.append("text").attr("text-anchor", "middle").attr("y", 15)
        .style("font-size", "14px").text(`${data.totalPct.toFixed(1)} %`);

      // ---- radial backgrounds + values ----
      g.selectAll(".background-bar")
        .data(data.radials, d => d.feature)
        .join("path")
        .attr("class", "background-bar")
        .attr("fill", "#EAF0CE")
        .attr("d", backgroundArc);

      g.selectAll(".radial-bar")
        .data(data.radials, d => d.feature)
        .join("path")
        .attr("class", "radial-bar")
        .attr("fill", d => radialColorScale(d.missingPercentage))
        .attr("stroke", "black")
        .attr("d", radialArc);

      g.selectAll(".feature-label")
        .data(data.radials, d => d.feature)
        .join("text")
        .attr("class", "feature-label")
        .attr("transform", (d, i) => {
          const angle = Math.PI / 2;
          const x = (innerRadius + (i + 0.5) * 20) * Math.cos(angle) - 35;
          const y = -(innerRadius + (i + 0.5) * 20) * Math.sin(angle) + 5;
          return `translate(${x}, ${y})`;
        })
        .style("text-anchor", "middle")
        .style("alignment-baseline", "middle")
        .text(d => d.feature.replace("Patient ", ""));

      // ---- category ring + front thin ring ----
      const pie = d3.pie().value(1);
      const catData = pie(data.categories.map(d => ({ ...d })));

      g.selectAll(".category-segment")
        .data(catData)
        .enter()
        .append("path")
        .attr("class", "category-segment")
        .attr("d", categoryArc)
        .attr("fill", d => categoryColorMap[d.data.name])
        .attr("stroke", "none");

      g.selectAll(".category-label")
        .data(catData)
        .enter()
        .append("text")
        .attr("class", "category-label")
        .attr("transform", d => {
          const centroid = categoryArc.centroid(d);
          let angle = (d.startAngle + d.endAngle) / 2 * 180 / Math.PI;
          if (angle > 90 && angle < 270) angle += 180;
          return `translate(${centroid[0]}, ${centroid[1] + 5}) rotate(${angle})`;
        })
        .style("text-anchor", "middle")
        .style("alignment-baseline", "middle")
        .style("font-size", "12px")
        .style("font-weight", "bold")
        .text(d => d.data.name);

      g.selectAll(".front-category-segment")
        .data(catData)
        .enter()
        .append("path")
        .attr("class", "front-category-segment")
        .attr("d", frontCategoryArc)
        .attr("fill", d => categoryColorMap[d.data.name])
        .attr("stroke", "none");

      // quick lookup for angles by name
      const catByName = new Map(catData.map(d => [d.data.name, d]));

      // ---- total cells ring ----
      const totalCellsInner = outerRadius + 55;
      const totalCellsOuter = outerRadius + 65;
      const totalCells = catData.map((c, i) => ({
        category: c.data.name,
        class: "Total Missing Values:",
        inClassMissingPercentage: data.overallByCat[i].inClassMissingPercentage,
        startAngle: c.startAngle,
        endAngle: c.endAngle
      }));
      updateArcLayer(".Total-arc-cell", totalCells, totalCellsInner, totalCellsOuter);

      // ---- SQ ring (baseline for "both on") ----
      const baseRadiusDelta = 550;
      const ReportDelta = 110;
      const qualificationDelta = 120;

      const SQ_layers = [
        { cls: ".new-front-arc", inner: outerRadius + 630, outer: outerRadius + 720 },
        { cls: ".arc-cell-qualification-1", inner: outerRadius + 640, outer: outerRadius + 650 },
        { cls: ".arc-cell-qualification-2", inner: outerRadius + 655, outer: outerRadius + 665 },
        { cls: ".arc-cell-qualification-3", inner: outerRadius + 670, outer: outerRadius + 680 },
        { cls: ".arc-cell-qualification-4", inner: outerRadius + 685, outer: outerRadius + 695 },
        { cls: ".arc-cell-qualification-5", inner: outerRadius + 700, outer: outerRadius + 710 },
      ].map(L => ({
        cls: L.cls,
        inner: L.inner - (baseRadiusDelta - ReportDelta + 20),
        outer: L.outer - (baseRadiusDelta - ReportDelta + 20)
      }));

      const newFrontArc = d3.arc()
        .innerRadius(SQ_layers[0].inner)
        .outerRadius(SQ_layers[0].outer)
        .startAngle(d => d.startAngle)
        .endAngle(d => d.endAngle)
        .padAngle(0.02);

      g.selectAll(".new-front-arc")
        .data(catData)
        .enter()
        .append("path")
        .attr("class", "new-front-arc")
        .attr("d", newFrontArc)
        .attr("fill", d => categoryColorMap[d.data.name])
        .attr("stroke", "white")
        .style("opacity", 0);

      currentArcRadii[".new-front-arc"]  = { inner: SQ_layers[0].inner,  outer: SQ_layers[0].outer };

      const sqX = outerRadius + 631 - (baseRadiusDelta - ReportDelta + 20);
      g.append("g")
        .attr("class", "label-group-sq")
        .attr("transform", `rotate(-90) translate(${sqX}, -7)`)
        .style("opacity", 0)
        .append("rect")
        .attr("x", 0).attr("y", -3).attr("width", 88).attr("height", 20)
        .attr("fill", "#f9fafb").attr("stroke", "black");
      g.select(".label-group-sq")
        .append("text")
        .attr("x", 45).attr("y", 10)
        .attr("text-anchor", "middle").attr("alignment-baseline", "middle")
        .style("font-weight", "bold").style("font-size", "9px")
        .text("Source Qualification");

      const [SQ1, SQ2, SQ3, SQ4, SQ5] = data.sqBuckets;
      updateArcLayer(".arc-cell-qualification-1", catData.map((c,i)=>({category:c.data.name,...SQ1[i],startAngle:c.startAngle,endAngle:c.endAngle})), SQ_layers[1].inner, SQ_layers[1].outer);
      updateArcLayer(".arc-cell-qualification-2", catData.map((c,i)=>({category:c.data.name,...SQ2[i],startAngle:c.startAngle,endAngle:c.endAngle})), SQ_layers[2].inner, SQ_layers[2].outer);
      updateArcLayer(".arc-cell-qualification-3", catData.map((c,i)=>({category:c.data.name,...SQ3[i],startAngle:c.startAngle,endAngle:c.endAngle})), SQ_layers[3].inner, SQ_layers[3].outer);
      updateArcLayer(".arc-cell-qualification-4", catData.map((c,i)=>({category:c.data.name,...SQ4[i],startAngle:c.startAngle,endAngle:c.endAngle})), SQ_layers[4].inner, SQ_layers[4].outer);
      updateArcLayer(".arc-cell-qualification-5", catData.map((c,i)=>({category:c.data.name,...SQ5[i],startAngle:c.startAngle,endAngle:c.endAngle})), SQ_layers[5].inner, SQ_layers[5].outer);

      // ---- RT ring (baseline for "both on") ----
      const RT_layers = [
        { cls: ".new-front-arc2", inner: outerRadius + 755, outer: outerRadius + 835 },
        { cls: ".arc-cell-report-1", inner: outerRadius + 765, outer: outerRadius + 775 },
        { cls: ".arc-cell-report-2", inner: outerRadius + 780, outer: outerRadius + 790 },
        { cls: ".arc-cell-report-3", inner: outerRadius + 795, outer: outerRadius + 805 },
        { cls: ".arc-cell-report-4", inner: outerRadius + 810, outer: outerRadius + 820 },
      ].map(L => ({
        cls: L.cls,
        inner: L.inner - (baseRadiusDelta + 25),
        outer: L.outer - (baseRadiusDelta + 25)
      }));

      const newFrontArc2 = d3.arc()
        .innerRadius(RT_layers[0].inner)
        .outerRadius(RT_layers[0].outer)
        .startAngle(d => d.startAngle)
        .endAngle(d => d.endAngle)
        .padAngle(0.02);

      g.selectAll(".new-front-arc2")
        .data(catData)
        .enter()
        .append("path")
        .attr("class", "new-front-arc2")
        .attr("d", newFrontArc2)
        .attr("fill", d => categoryColorMap[d.data.name])
        .attr("stroke", "white")
        .style("opacity", 0);

      currentArcRadii[".new-front-arc2"] = { inner: RT_layers[0].inner,  outer: RT_layers[0].outer };

      const rtX = outerRadius + 715 - (baseRadiusDelta + 25 - 30);
      g.append("g")
        .attr("class", "label-group-rt")
        .attr("transform", `rotate(-90) translate(${rtX}, -10)`)
        .style("opacity", 0)
        .append("rect")
        .attr("x", 10).attr("y", 0).attr("width", 80).attr("height", 20)
        .attr("fill", "#f9fafb").attr("stroke", "black");
      g.select(".label-group-rt")
        .append("text")
        .attr("x", 50).attr("y", 13)
        .attr("text-anchor", "middle").attr("alignment-baseline", "middle")
        .style("font-weight", "bold").style("font-size", "10px")
        .text("Report Type");

      const [RT1, RT2, RT3, RT4] = data.rtBuckets;
      updateArcLayer(".arc-cell-report-1", catData.map((c,i)=>({category:c.data.name,...RT1[i],startAngle:c.startAngle,endAngle:c.endAngle})), RT_layers[1].inner, RT_layers[1].outer);
      updateArcLayer(".arc-cell-report-2", catData.map((c,i)=>({category:c.data.name,...RT2[i],startAngle:c.startAngle,endAngle:c.endAngle})), RT_layers[2].inner, RT_layers[2].outer);
      updateArcLayer(".arc-cell-report-3", catData.map((c,i)=>({category:c.data.name,...RT3[i],startAngle:c.startAngle,endAngle:c.endAngle})), RT_layers[3].inner, RT_layers[3].outer);
      updateArcLayer(".arc-cell-report-4", catData.map((c,i)=>({category:c.data.name,...RT4[i],startAngle:c.startAngle,endAngle:c.endAngle})), RT_layers[4].inner, RT_layers[4].outer);

      // ---- toggles (SQ/RT) ----
      const qSel = d3.select("#toggleQualification");
      const rSel = d3.select("#toggleReportType");
      const qualificationarcLayers = [
        { className: 'new-front-arc',            inner: outerRadius + 630, outer: outerRadius + 720 },
        { className: 'arc-cell-qualification-1', inner: outerRadius + 640, outer: outerRadius + 650 },
        { className: 'arc-cell-qualification-2', inner: outerRadius + 655, outer: outerRadius + 665 },
        { className: 'arc-cell-qualification-3', inner: outerRadius + 670, outer: outerRadius + 680 },
        { className: 'arc-cell-qualification-4', inner: outerRadius + 685, outer: outerRadius + 695 },
        { className: 'arc-cell-qualification-5', inner: outerRadius + 700, outer: outerRadius + 710 }
      ];
      const ReportarcLayers = [
        { className: 'new-front-arc2',    inner: outerRadius + 755, outer: outerRadius + 835 },
        { className: 'arc-cell-report-1', inner: outerRadius + 765, outer: outerRadius + 775 },
        { className: 'arc-cell-report-2', inner: outerRadius + 780, outer: outerRadius + 790 },
        { className: 'arc-cell-report-3', inner: outerRadius + 795, outer: outerRadius + 805 },
        { className: 'arc-cell-report-4', inner: outerRadius + 810, outer: outerRadius + 820 }
      ];

      function updateQualificationArcs(QualificationChecked, ReportChecked) {
        const dur = 500;
        if (QualificationChecked && !ReportChecked){
          qualificationarcLayers.forEach(layer => {
            const ni = layer.inner - baseRadiusDelta, no = layer.outer - baseRadiusDelta;
            (layer.className === 'new-front-arc'
              ? setBand('.new-front-arc', ni, no, dur).style("opacity", 0.8)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 1));
          });
        } 
        else if(QualificationChecked && ReportChecked){
          qualificationarcLayers.forEach(layer => {
            const ni = layer.inner - (baseRadiusDelta - ReportDelta + 20), no = layer.outer - (baseRadiusDelta - ReportDelta + 20);
            (layer.className === 'new-front-arc'
              ? setBand('.new-front-arc', ni, no, dur).style("opacity", 0.8)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 1));
          });
        }
        else if(!QualificationChecked && ReportChecked){
          qualificationarcLayers.forEach(layer => {
            const ni = layer.inner, no = layer.outer;
            (layer.className === 'new-front-arc'
              ? setBand('.new-front-arc', ni, no, dur).style("opacity", 0)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 0));
          });
          ReportarcLayers.forEach(layer => {
            const ni = layer.inner - (baseRadiusDelta + qualificationDelta), no = layer.outer - (baseRadiusDelta + qualificationDelta);
            (layer.className === 'new-front-arc2'
              ? setBand('.new-front-arc2', ni, no, dur).style("opacity", 0.8)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 1));
          });
        }
        else{
          qualificationarcLayers.forEach(layer => {
            const ni = layer.inner, no = layer.outer;
            (layer.className === 'new-front-arc'
              ? setBand('.new-front-arc', ni, no, dur).style("opacity", 0)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 0));
          });
        }

        // SQ label
        let sqTranslateX, sqTranslateY, sqOpacity;
        if (QualificationChecked && !ReportChecked) {
          sqTranslateX = outerRadius + 631 - baseRadiusDelta; sqTranslateY = -7; sqOpacity = "1";
        } else if (QualificationChecked && ReportChecked) {
          sqTranslateX = outerRadius + 631 - (baseRadiusDelta - ReportDelta + 20); sqTranslateY = -7; sqOpacity = "1";
        } else {
          sqTranslateX = outerRadius + 631; sqTranslateY = -7; sqOpacity = "0";
        }
        g.select(".label-group-sq")
          .transition().duration(dur)
          .style("opacity", sqOpacity)
          .attr("transform", `rotate(-90) translate(${sqTranslateX}, ${sqTranslateY})`);
      }

      function updateReportArcs(QualificationChecked, ReportChecked){
        const dur = 500;
        if (ReportChecked && !QualificationChecked){
          ReportarcLayers.forEach(layer => {
            const ni = layer.inner - (baseRadiusDelta+qualificationDelta), no = layer.outer - (baseRadiusDelta+qualificationDelta);
            (layer.className === 'new-front-arc2'
              ? setBand('.new-front-arc2', ni, no, dur).style("opacity", 0.8)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 1));
          });
        } 
        else if(ReportChecked && QualificationChecked){
          ReportarcLayers.forEach(layer => {
            const ni = layer.inner - (baseRadiusDelta + 25), no = layer.outer - (baseRadiusDelta + 25);
            (layer.className === 'new-front-arc2'
              ? setBand('.new-front-arc2', ni, no, dur).style("opacity", 0.8)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 1));
          });
        }
        else if(!ReportChecked && QualificationChecked){
          ReportarcLayers.forEach(layer => {
            const ni = layer.inner, no = layer.outer;
            (layer.className === 'new-front-arc2'
              ? setBand('.new-front-arc2', ni, no, dur).style("opacity", 0)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 0));
          });

          // nudge SQ slightly when RT only
          [
            { className: 'new-front-arc',            inner: outerRadius + 630, outer: outerRadius + 720 },
            { className: 'arc-cell-qualification-1', inner: outerRadius + 640, outer: outerRadius + 650 },
            { className: 'arc-cell-qualification-2', inner: outerRadius + 655, outer: outerRadius + 665 },
            { className: 'arc-cell-qualification-3', inner: outerRadius + 670, outer: outerRadius + 680 },
            { className: 'arc-cell-qualification-4', inner: outerRadius + 685, outer: outerRadius + 695 },
            { className: 'arc-cell-qualification-5', inner: outerRadius + 700, outer: outerRadius + 710 }
          ].forEach(layer => {
            const ni = layer.inner - (baseRadiusDelta - 5), no = layer.outer - (baseRadiusDelta - 5);
            (layer.className === 'new-front-arc'
              ? setBand('.new-front-arc', ni, no, dur).style("opacity", 0.8)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 1));
          });
        }
        else{
          ReportarcLayers.forEach(layer => {
            const ni = layer.inner, no = layer.outer;
            (layer.className === 'new-front-arc2'
              ? setBand('.new-front-arc2', ni, no, dur).style("opacity", 0)
              : setArc(`.${layer.className}`, ni, no, dur).style("opacity", 0));
          });
        }

        // RT label
        let rtTranslateX, rtTranslateY, rtOpacity;
        if (ReportChecked && !QualificationChecked) {
          rtTranslateX = outerRadius + 715 - (baseRadiusDelta + qualificationDelta - 30);
          rtTranslateY = -10; rtOpacity = "1";
        } else if (ReportChecked && QualificationChecked) {
          rtTranslateX = outerRadius + 715 - (baseRadiusDelta + 25 - 30);
          rtTranslateY = -10; rtOpacity = "1";
        } else {
          rtTranslateX = outerRadius + 715;
          rtTranslateY = -10; rtOpacity = "0";
        }
        g.select(".label-group-rt")
          .transition().duration(dur)
          .style("opacity", rtOpacity)
          .attr("transform", `rotate(-90) translate(${rtTranslateX}, ${rtTranslateY})`);
      }

      // ---- beating class helpers (toggle only; CSS drives animation) ----
      function clearBeating() {
        g.selectAll('.arc-cell, .radial-bar').classed('beating', false);
        g.selectAll('.central-circle-group, .central-circle-group circle').classed('beating', false);
      }
      function applyBeating(sel) {
        clearBeating();
        if (!sel) return;
        if (sel.type === 'cell') {
          g.selectAll(`${sel.selector}-group`)
            .filter(d => d.category === sel.category)
            .select('path')
            .classed('beating', true);
        } else if (sel.type === 'radial') {
          g.selectAll('.radial-bar')
            .filter(d => d.feature === sel.feature)
            .classed('beating', true);
        } else if (sel.type === 'total') {
          g.selectAll('.central-circle-group, .central-circle-group circle').classed('beating', true);
        }
      }

      // ---- click targets & sync (cells, radial-bars, total) ----
      g.selectAll('path.arc-cell')
        .style('cursor','pointer')
        .on('click', function(event, d){
          const cls = this.getAttribute('class').split(/\s+/).find(c => c !== 'arc-cell');
          const sel = { type:'cell', selector:'.' + cls, category:d.category };
          if (sameSel(window.__lastSelection, sel)) {
            window.__lastSelection = null;
            broadcastClearSelection();
            return;
          }
          window.__lastSelection = sel;
          broadcastSelection(sel);
          renderDetailsForBoth(sel);
        });

      g.selectAll('.radial-bar')
        .style('cursor','pointer')
        .on('click', (event, d) => {
          const sel = { type:'radial', feature:d.feature };
          if (sameSel(window.__lastSelection, sel)) {
            window.__lastSelection = null;
            broadcastClearSelection();
            return;
          }
          window.__lastSelection = sel;
          broadcastSelection(sel);
          renderDetailsForBoth(sel);
        });

      g.select('.central-circle-group')
        .style('cursor','pointer')
        .on('click', () => {
          const sel = { type:'total' };
          if (sameSel(window.__lastSelection, sel)) {
            window.__lastSelection = null;
            broadcastClearSelection();
            return;
          }
          window.__lastSelection = sel;
          broadcastSelection(sel);
          renderDetailsForBoth(sel);
        });

      // mirror selection from the other panel
      window.addEventListener('compare:select', (e) => {
        window.__lastSelection = e.detail;
        applyBeating(e.detail);
      });

      window.addEventListener('compare:clear', () => {
        window.__lastSelection = null;
        clearBeating();
        d3.select(".openFDA-detail").html("");
        d3.select(".canadavig-detail").html("");
      });


      // ---- wire toggles + initial state ----
      const initQ = qSel.property("checked");
      const initR = rSel.property("checked");

      // namespace per panel
      const ns = isCanadaMode ? ".compareCAN" : ".compareFDA";
      qSel.on("change" + ns, function () {
        const QualificationisChecked = d3.select(this).property("checked");
        const ReportisChecked = rSel.property("checked");
        updateQualificationArcs(QualificationisChecked, ReportisChecked);
        g.selectAll(".marker-sq").transition().duration(250).style("opacity", QualificationisChecked ? 1 : 0);
      });
      rSel.on("change" + ns, function () {
        const ReportisChecked = d3.select(this).property("checked");
        const QualificationisChecked = qSel.property("checked");
        updateReportArcs(QualificationisChecked, ReportisChecked);
        g.selectAll(".marker-rt").transition().duration(250).style("opacity", ReportisChecked ? 1 : 0);
      });

      updateQualificationArcs(initQ, initR);
      updateReportArcs(initQ, initR);
      g.selectAll(".marker-sq").style("opacity", initQ ? 1 : 0);
      g.selectAll(".new-front-arc").style("opacity", initQ ? 0.8 : 0);
      g.selectAll(".marker-rt").style("opacity", initR ? 1 : 0);
      g.selectAll(".new-front-arc2").style("opacity", initR ? 0.8 : 0);

      // restore previous selection if any
      if (window.__lastSelection) applyBeating(window.__lastSelection);

      // layering
      g.selectAll(".front-category-segment, .new-front-arc, .new-front-arc2").lower();
      g.selectAll(".arc-cell").raise();
      g.selectAll(".circle-token").raise();

      // cache for details
      window.__compareCache[isCanadaMode ? 'CAN' : 'FDA'] = { raw, adapted: data, rows: rowsFrom(raw) };
    }

    const file = isCanadaMode ? CAN_FILE : FDA_FILE;
    d3.json(file).then(render).catch(err => console.error("Compare panel load failed:", err));
  }

  
  function wireDetailLayoutOnSelection({
  viewHeightOn   = "40vh",
  detailHeightOn = "56vh"
  } = {}) {
    const orig = {
      viewH: new WeakMap(),
      detailH: new WeakMap(),
      btnOpacity: new WeakMap()
    };
    let applied = false;

    function snapshotIfNeeded() {
      const views   = Array.from(document.querySelectorAll(".view-wrapper"));
      const details = Array.from(document.querySelectorAll(".detail-wrapper"));
      const btns    = Array.from(document.querySelectorAll(".detail-wrapper-colps-btn"));

      views.forEach(el   => { if (!orig.viewH.has(el))     orig.viewH.set(el, el.style.height || ""); });
      details.forEach(el => { if (!orig.detailH.has(el))   orig.detailH.set(el, el.style.height || ""); });
      btns.forEach(el    => { if (!orig.btnOpacity.has(el)) orig.btnOpacity.set(el, el.style.opacity || ""); });

      return { views, details, btns };
    }

    function applyOn() {
      const { views, details, btns } = snapshotIfNeeded();
      views.forEach(el   => { el.style.height = viewHeightOn; });
      details.forEach(el => { el.style.height = detailHeightOn; });
      btns.forEach(el    => { el.style.opacity = "1"; });
      applied = true;
    }

    function restoreOff() {
      const { views, details, btns } = snapshotIfNeeded();
      views.forEach(el   => { el.style.height = orig.viewH.get(el) ?? ""; });
      details.forEach(el => { el.style.height = orig.detailH.get(el) ?? ""; });
      btns.forEach(el    => { el.style.opacity = orig.btnOpacity.get(el) ?? ""; });
      applied = false;
    }

    // From compare selections
    window.addEventListener("compare:select", () => { if (!applied) applyOn(); });
    window.addEventListener("compare:clear",  () => { if (applied) restoreOff(); });

    // Treat collapse-button click as an explicit "unselect"
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".detail-wrapper-colps-btn");
      if (!btn) return;
      if (applied) restoreOff();
      // also clear any beating/selection + detail panes
      window.dispatchEvent(new CustomEvent("compare:clear"));
    });
  }

  // call once on load
  wireDetailLayoutOnSelection();


  // render both panels
  makePanel(".openFDA-view", false);
  makePanel(".canadaVig-view", true);
})();


////////////////////////////////////////////////////////////////////////////////////////////////////////// Temporal Comparison /////////////////////////////////////////////////////////////////////////


(function wireTemporalSlide() {
  const wrapper = document.querySelector(".compare-page-wrapper");
  const btn = document.getElementById("temp-comp-btn");
  if (!wrapper || !btn) return;

  btn.addEventListener("click", () => {
    wrapper.classList.toggle("show-temporal");
  });

  // Optional helpers if you want to control it programmatically elsewhere:
  window.showTemporalCompare = () => wrapper.classList.add("show-temporal");
  window.hideTemporalCompare = () => wrapper.classList.remove("show-temporal");
})();

(function wireTempButtonLabel({
  btnSelector = "#temp-comp-btn",
  defaultAlt  = "To Main Analysis Comparison"
} = {}) {
  const btn = document.querySelector(btnSelector);
  if (!btn) return;
  const labelNode = btn.querySelector('[data-role="label"]');
  const getText = () => (labelNode ? labelNode.textContent : btn.textContent);
  const setText = (t) => (labelNode ? (labelNode.textContent = t) : (btn.textContent = t));

  const original = (btn.dataset.originalLabel ||= getText().trim());
  const alt      = (btn.dataset.altLabel ||= defaultAlt);

  btn.addEventListener("click", () => {
    const now = getText().trim();
    setText(now === original ? alt : original);
  });

  window.setTempButtonToOriginal = () => setText(original);
  window.setTempButtonToAlt      = () => setText(alt);
})();

(function wireFilterBarsOnly({
  btnSel = "#temp-comp-btn",
  mainSel = ".main-compare-filter-container",
  temporalSel = ".temporal-filter-container",
} = {}) {
  const btn  = document.querySelector(btnSel);
  const main = document.querySelector(mainSel);
  const temp = document.querySelector(temporalSel);
  if (!btn || !main || !temp) return;

  // Snapshot each container's natural "shown" display
  const mainShownDisplay = getComputedStyle(main).display || "flex";
  const tempShownDisplay = getComputedStyle(temp).display || "block";

  // If both are visible initially, prefer main and hide temporal.
  if (getComputedStyle(main).display === "none" && getComputedStyle(temp).display === "none") {
    main.style.display = mainShownDisplay;
  } else if (getComputedStyle(main).display !== "none" && getComputedStyle(temp).display !== "none") {
    temp.style.display = "none";
  }

  function showTemporal() {
    main.style.display = "none";
    temp.style.display = tempShownDisplay;
  }

  function showMain() {
    main.style.display = mainShownDisplay;
    temp.style.display = "none";
  }

  btn.addEventListener("click", () => {
    const tempVisible = getComputedStyle(temp).display !== "none";
    tempVisible ? showMain() : showTemporal();
  });

  // Optional: expose programmatic controls (still "bars only")
  window.showTemporalFilters = showTemporal;
  window.showMainFilters = showMain;
})();

// ================== Dual Temporal Module (OpenFDA + Canada) ==================
(function dualTemporalCompare() {
  // ---- small helpers that read the shared filter module ----
  const getThreshold = () => {
    const el = document.getElementById("threshold-input");
    const v = parseFloat(el?.value);
    return Number.isFinite(v) ? v : 5;
  };
  const getView = () =>
    document.querySelector('input[name="view"]:checked')?.value || "annual";

  // Broadcasts so both charts stay in sync
  function broadcastDrill(year) {
    window.dispatchEvent(new CustomEvent("temporal:drill", { detail: { year:+year } }));
  }
  function broadcastBack() {
    window.dispatchEvent(new Event("temporal:back"));
  }

  // === Shared SQ constants (same as analysis page) ===
  const SQ_KEYS_FDA = ["Physician","Pharmacist","Other health professional","Lawyer","Consumer/other non health professional"];
  const SQ_KEYS_CAN = ["Physician","Pharmacist","Other health professional","Nurse","Lawyer","Consumer/other non health professional"];

  const SQ_LABELS = {
    "Physician":"Physician",
    "Pharmacist":"Pharmacist",
    "Other health professional":"Other health professional",
    "Nurse":"Nurse",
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

  const EXCLUDED_SQ = new Set(["unknown", "not specified", "unspecified"]);
  const includeSQ = (s) => !!s && !EXCLUDED_SQ.has(String(s).trim().toLowerCase());

  function getSQColor(key) {
    return SQ_COLOR_MAP[key] || SQ_DEFAULT_COLOR;
  }

  // tiny formatter to avoid "-0.0"
  const fmtPP = v => `${v >= 0 ? "+" : ""}${(Math.abs(v) < 0.05 ? 0 : v).toFixed(1)}pp`;

  // Factory to mount an instance in a wrapper with a given dataset
  function createTemporalModule({ wrapperSelector, breakdownSelector, sectionSelector, idPrefix, dataUrl }) {
    // ------- mount container + svg inside wrapper -------
    const host = document.querySelector(wrapperSelector);
    const breakdownHost = document.querySelector(breakdownSelector);   // NEW
    const sectionEl = document.querySelector(sectionSelector);         // NEW
    if (!host || !breakdownHost || !sectionEl) {
      console.warn("Temporal: missing host/breakdown/section", { wrapperSelector, breakdownSelector, sectionSelector });
      return null;
    }
    // ensure a clean mount
    host.innerHTML = "";
    const container = document.createElement("div");
    container.id = `${idPrefix}-line-chart-container`;
    container.style.position = "relative";
    container.style.width = "100%";
    container.style.height = "320px"; // adjust if you want it responsive
    host.appendChild(container);

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.id = `${idPrefix}-line-chart`;
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    container.appendChild(svg);

    const ro = new ResizeObserver(() => {
      // keep current drill state if any
      const opts = S.drillYear != null ? { drillYear: S.drillYear } : {};
      processFilteredTimeData(window.chosenCountries || [], opts);
    });
    ro.observe(container);

    // ------- instance state -------
    const S = {
      originalData: null,
      currentViewMode: "annual",
      drillYear: null,
      idPrefix,
      containerId: container.id,
      svgId: svg.id,
      sqLensEnabled: false,
      sqLensIndex: 0,
      breakdownSelector,
      sectionSelector  
    };

    // ------- utilities -------
    const parseY  = d3.timeParse("%Y");
    const parseYM = d3.timeParse("%Y-%m");
    const fmtY    = d3.timeFormat("%Y");
    const fmtMon  = d3.timeFormat("%b");
    const keyToDate = (k) => (k.length === 4 ? parseY(k) : parseYM(k));

    function clearChangeBlockTooltips() {
      d3.selectAll(`.tooltip-changeblocks-${S.idPrefix}`).remove();
    }

    function toArr(obj){ if(!obj||typeof obj!=="object") return []; const n=Object.keys(obj).length; const a=new Array(n); for(let i=0;i<n;i++) a[i]=obj[i]; return a; }
    const isCanadaInstance = /CanadaVigilance/i.test(dataUrl);

    function buildSQByTime(selectedCountries, opts = {}) {
      if (!S.originalData) return new Map();
      const wanted = (selectedCountries?.length ?? 0) === 0
        ? new Set(["Overall"])
        : new Set(selectedCountries.map(n => n));

      const drill = Number.isInteger(opts.drillYear);
      const YY = drill ? String(opts.drillYear) : null;

      const CountryA = toArr(S.originalData.Country);
      const YMA      = toArr(S.originalData.YearMonth);
      const BrkA     = toArr(S.originalData.Breakdown);
      const CatA     = toArr(S.originalData.Category);
      const TotA     = toArr(S.originalData["Total Data"]);
      const MisA     = toArr(S.originalData["Missing Data"]);

      const out = new Map();
      for (let i=0;i<YMA.length;i++){
        if (BrkA[i] !== "Source Qualification") continue;
        const rawCountry = CountryA[i];
        const cname = (window.country_dict?.[rawCountry]) || rawCountry;
        if (!wanted.has(cname)) continue;

        const ym = String(YMA[i]); // "YYYY-MM"
        const timeKey = drill ? (YY && ym.startsWith(`${YY}-`) ? ym : null) : ym.split("-")[0];
        if (!timeKey) continue;

        const sqKey = String(CatA[i] ?? "");
        if (!includeSQ(sqKey)) continue; 
        if (!sqKey) continue;

        if (!out.has(timeKey)) out.set(timeKey, {});
        const b = out.get(timeKey);
        if (!b[sqKey]) b[sqKey] = { total:0, missing:0 };
        b[sqKey].total   += (+TotA[i] || 0);
        b[sqKey].missing += (+MisA[i] || 0);
      }
      return out;
    }

    function getSQYearBuckets(yearKey, selectedCountries) {
      const map = buildSQByTime(selectedCountries || [], {});
      const bucket = map.get(String(yearKey)) || {};
      const out = {};
      for (const sq of Object.keys(bucket)) {
        const b = bucket[sq] || { total:0, missing:0 };
        out[sq] = { total:+b.total||0, missing:+b.missing||0 };
      }
      return out;
    }

    function getSQMonthlyCumulativeBuckets(year, month01, selectedCountries) {
      const YY = String(year);
      const wanted = (selectedCountries?.length ?? 0) === 0
        ? new Set(["Overall"])
        : new Set(selectedCountries.map(n => n));

      const CountryA = toArr(S.originalData.Country);
      const YMA      = toArr(S.originalData.YearMonth);
      const BrkA     = toArr(S.originalData.Breakdown);
      const CatA     = toArr(S.originalData.Category);
      const TotA     = toArr(S.originalData["Total Data"]);
      const MisA     = toArr(S.originalData["Missing Data"]);

      const acc = {};
      for (let i=0;i<YMA.length;i++){
        if (BrkA[i] !== "Source Qualification") continue;
        const cname = (window.country_dict?.[CountryA[i]]) || CountryA[i];
        if (!wanted.has(cname)) continue;

        const ym = String(YMA[i]);           // "YYYY-MM"
        if (!ym.startsWith(YY + "-")) continue;
        const mm = +(ym.split("-")[1] || "0");
        if (mm < 1 || mm > +month01) continue;

        const sq = String(CatA[i] ?? "");
        if (!includeSQ(sq)) continue; 
        if (!sq) continue;
        if (!acc[sq]) acc[sq] = { total:0, missing:0 };
        acc[sq].total   += (+TotA[i] || 0);
        acc[sq].missing += (+MisA[i] || 0);
      }
      return acc;
    }

    function shapleyContrib(prevBuckets, currBuckets) {
      const keys = Array.from(new Set([...Object.keys(prevBuckets), ...Object.keys(currBuckets)]));
      function pct(state) {
        let M=0, T=0;
        for (const k of keys) { const b = state[k]; if (!b) continue; M += b.missing||0; T += b.total||0; }
        return T > 0 ? (100 * M / T) : 0;
      }
      function snapPrev() {
        const s = {};
        for (const k of keys) { const p = prevBuckets[k] || { total:0, missing:0 }; s[k] = { total:+p.total||0, missing:+p.missing||0 }; }
        return s;
      }
      // permutations (OK for ≤6 cats)
      const perms = [];
      (function gen(arr,l=0){ if(l===arr.length){perms.push(arr.slice());return;} for(let i=l;i<arr.length;i++){[arr[l],arr[i]]=[arr[i],arr[l]];gen(arr,l+1);[arr[l],arr[i]]=[arr[i],arr[l]]; } })(keys.slice());
      const contrib = Object.fromEntries(keys.map(k=>[k,0]));
      for (const order of perms) {
        const state = snapPrev(); let prevP = pct(state);
        for (const k of order) { const c = currBuckets[k] || {total:0, missing:0}; state[k] = { total:+c.total||0, missing:+c.missing||0 }; const newP = pct(state); contrib[k] += (newP - prevP); prevP = newP; }
      }
      const denom = perms.length || 1;
      return keys.map(k => ({ sq:k, deltaPct: (contrib[k] || 0) / denom }));
    }

    function normalizeDriversToShares(perSq) {
      const overallDelta = perSq.reduce((s,d)=> s + d.deltaPct, 0);
      const sign  = Math.sign(overallDelta) || 1;
      const pool  = (perSq.filter(d => Math.sign(d.deltaPct) === sign && Math.abs(d.deltaPct) > 1e-9));
      const use   = pool.length ? pool : perSq;

      const denom = use.reduce((s,d)=> s + Math.abs(d.deltaPct), 0) || 1;

      const rows = use.map(d => {
        const pp    = d.deltaPct;                         // percentage-point contribution
        const share = Math.abs(pp) * 100 / denom;         // area %
        return {
          sq: d.sq,
          label: (SQ_LABELS[d.sq] || d.sq),
          pp,                                            // keep explicit
          share,                                         // keep explicit
          color: getSQColor(d.sq),                       // ← designated color
          curPct: d.curPct,
          prevPct: d.prevPct,
          deltaFromPrev: d.deltaFromPrev
        };
      }).sort((a,b)=> b.share - a.share);

      return { rows, overallDelta };
    }


    function getSQContribSharesForYear(yearKey, selectedCountries) {
      const y = +yearKey;
      const prev = getSQYearBuckets(String(y-1), selectedCountries);
      const curr = getSQYearBuckets(String(y),   selectedCountries);

      const shap = shapleyContrib(prev, curr);

      const enrich = shap.map(d => {
        const k = d.sq;
        const p = prev[k] || {total:0, missing:0};
        const c = curr[k] || {total:0, missing:0};
        const prevPct = (p.total > 0) ? (100 * p.missing / p.total) : 0;
        const curPct  = (c.total > 0) ? (100 * c.missing / c.total) : 0;
        return {
          sq: k,
          deltaPct: d.deltaPct,                // Shapley Δ (pp) YoY
          prevPct,
          curPct,
          deltaFromPrev: curPct - prevPct      // category's own YoY Δ (pp)
        };
      });

      return normalizeDriversToShares(enrich);
    }


    function getSQContribSharesForMonth(ymKey, selectedCountries) {
      const [Y, M] = ymKey.split("-").map(Number);
      const prevCum = getSQMonthlyCumulativeBuckets(Y, M-1, selectedCountries);
      const currCum = getSQMonthlyCumulativeBuckets(Y, M,   selectedCountries);

      // Shapley contributions (pp) between prevCum and currCum
      const shap = shapleyContrib(prevCum, currCum);

      // Per-category cumulative % at prev and curr, plus Δpp
      const keys = Array.from(new Set([...Object.keys(prevCum), ...Object.keys(currCum)]));
      const enrich = shap.map(d => {
        const k = d.sq;
        const p = prevCum[k] || {total:0, missing:0};
        const c = currCum[k] || {total:0, missing:0};
        const prevPct = (p.total > 0) ? (100 * p.missing / p.total) : 0;
        const curPct  = (c.total > 0) ? (100 * c.missing / c.total) : 0;
        return {
          sq: k,
          deltaPct: d.deltaPct,                 // Shapley Δ (pp) for the lens focus step
          prevPct,
          curPct,
          deltaFromPrev: curPct - prevPct       // category's own MoM Δ (pp)
        };
      });

      return normalizeDriversToShares(enrich);
    }

    function updateAvailableDateRange(selectedCountries) {
      if (!S.originalData) return;
      const countryObj   = S.originalData.Country;
      const yearMonthObj = S.originalData.YearMonth;

      const combined = Object.keys(countryObj).map(k => ({
        country: countryObj[k],
        date: yearMonthObj[k],
      }));

      const filtered = (selectedCountries?.length ?? 0) === 0
        ? combined.filter(d => d.country === "Overall")
        : combined.filter(d => selectedCountries.includes(window.country_dict?.[d.country] || d.country));

      const dates = filtered.map(d => d.date);
      if (!dates.length) return;

      const sorted = dates.slice().sort((a,b) => new Date(a) - new Date(b));
      const d0 = parseYM(sorted[0]);
      const d1 = parseYM(sorted[sorted.length - 1]);
      const el = document.getElementById("date-range-text");
      if (el && d0 && d1) el.textContent = `Data available from ${d3.timeFormat("%b %Y")(d0)} to ${d3.timeFormat("%b %Y")(d1)}`;
    }

    function updateSignalChart(filteredData, ctx = { isDrill:false, drillYear:null, prevAnnualPct:0 }) {
      const IncreaseColor = "#f58a8a";
      const DecreaseColor = "#b9df8b";
      const thresholdUI = getThreshold();

      clearChangeBlockTooltips();

      const svg = d3.select(`#${S.svgId}`);
      svg.selectAll("*").remove();

      const box = document.getElementById(S.containerId);
      const W = Math.max(1, Math.round(box?.clientWidth || box?.getBoundingClientRect().width || 800)) - 10;
      const H = Math.max(1, Math.round(box?.clientHeight || 320)) - 10;

      svg.attr("width", W).attr("height", H)
         .attr("viewBox", `0 0 ${W} ${H}`)
         .attr("preserveAspectRatio", "xMinYMin meet")
         .style("width", W + "px")
         .style("height", H + "px");

      // Build time series
      const series = [];
      for (let i = 0; i < filteredData.YearMonth.length; i++) {
        const key = filteredData.YearMonth[i];
        const total = filteredData["Total Data"][i] || 0;
        const missing = filteredData["Missing Data"][i] || 0;
        const pct = total > 0 ? (missing / total) * 100 : 0;
        series.push({ key, total, missing, pct });
      }
      series.sort((a,b) => keyToDate(a.key) - keyToDate(b.key));

      // Yearly vs Monthly points
      let domainKeys = [];
      let points = []; // {toKey, delta, dir, total, pct}

      if (!ctx.isDrill) {
        domainKeys = series.map(d => d.key); // years
        for (let i = 1; i < series.length; i++) {
          const prev = series[i-1], curr = series[i];
          const delta = curr.pct - prev.pct;
          if (Math.abs(delta) >= thresholdUI) {
            points.push({ toKey: curr.key, delta, dir: delta >= 0 ? "up":"down", total: curr.total, pct: curr.pct });
          }
        }
      } else {
        // Monthly attribution for ctx.drillYear
        const prevAnnualPct = +ctx.prevAnnualPct || 0;
        domainKeys = series.map(d => d.key); // months of Y

        let cumT = 0, cumM = 0, A_prev = prevAnnualPct;
        for (const d of series) {
          cumT += d.total;
          cumM += d.missing;

          // Even if no data yet, output a month with 0 contribution
          const A = cumT > 0 ? (cumM / cumT) * 100 : A_prev;
          const contrib = A - A_prev;
          A_prev = A;

          points.push({
            toKey: d.key,
            delta: contrib,                               // may be 0 for months with no change
            dir: contrib >= 0 ? "up" : "down",
            total: d.total,
            pct: d.total > 0 ? (d.missing / d.total) * 100 : 0
          });
        }

        const totalDelta = points.reduce((s,p)=>s+p.delta,0);
        const monthsUsed = points.filter(p=>Math.abs(p.delta)>0).map(p=>fmtMon(keyToDate(p.toKey))).join(", ");
        svg.append("g").attr("transform","translate(10,18)")
          .append("text").style("font-size","12px").style("fill","#333")
          .text(`Year ${ctx.drillYear}: total Δ ${totalDelta >= 0 ? "+" : ""}${totalDelta.toFixed(1)}% (months: ${monthsUsed || "—"})`);
      }

      if (!points.length) {
        svg.append("g").attr("transform","translate(16,22)")
          .append("text")
          .text(!ctx.isDrill ? `No yearly changes ≥ ${thresholdUI}%` : `No monthly contribution detected for ${ctx.drillYear}`)
          .style("font-size","13px");
        return;
      }

      // Layout + scales
      const margin = { top: 34, right: 28, bottom: 36, left: 60 };
      const innerW = Math.max(0, W - margin.left - margin.right);
      const innerH = Math.max(0, H - margin.top - margin.bottom);
      const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

      const x = d3.scalePoint()
        .domain(domainKeys.map(keyToDate))
        .range([0, innerW])
        .padding(0.5);

      const MAX_BAR_W = 42, MIN_BAR_W = 6, GAP = 6;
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

      g.append("line").attr("x1",0).attr("x2",innerW).attr("y1",baselineY).attr("y2",baselineY).attr("stroke","#bbb");

      // Tooltip
      const tip = d3.select("body").append("div")
        .attr("class", `tooltip-changeblocks-${S.idPrefix}`)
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

      // Blocks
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
          const yr = +p.toKey;
          if (yr) broadcastDrill(yr); // <-- sync both charts
        })
        .on("mouseover", (ev, p) => {
          if (!ctx.isDrill) {
            tip.style("display","block")
               .html(`<b>Year:</b> ${p.toKey}<br/><b>Δ Missing%:</b> ${p.delta >= 0 ? "+" : ""}${p.delta.toFixed(2)}%`);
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

      // Labels
      const LABEL_PAD = -16;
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

      let disposeLens = null;
      if (S.sqLensEnabled) {
        disposeLens = renderMagicLens({
          svg, g, W, innerW, innerH, x, keyToDate, domainKeys, barW,
          ctx, margin
        });
      } else {
        // Clear the side breakdown panel when lens is off
        d3.select(S.breakdownSelector).selectAll("*").remove();
      }
    }

    function processFilteredTimeData(selectedCountries, opts = {}) {
      if (!S.originalData) return;

      // 1) Build combined rows
      const countryObj   = S.originalData.Country;
      const yearMonthObj = S.originalData.YearMonth;
      const totalDataObj = S.originalData["Total Data"];
      const missingDataObj = S.originalData["Missing Data"];
      const rows = Object.keys(countryObj).map(k => ({
        country: countryObj[k],
        ym: yearMonthObj[k],
        total: totalDataObj[k],
        missing: missingDataObj[k],
      }));

      // 2) Country filter (shared global country_dict if present)
      const chosen = (selectedCountries?.length ?? 0) === 0
        ? rows.filter(r => r.country === "Overall")
        : rows.filter(r => selectedCountries.includes(window.country_dict?.[r.country] || r.country));

      // 3) Resolve view & drill
      const isDrill = Number.isInteger(opts.drillYear);
      const viewUI = getView();
      const view = isDrill ? "monthly" : viewUI;

      let out = { YearMonth: [], "Total Data": [], "Missing Data": [] };

      if (isDrill) {
        const Y = +opts.drillYear;
        const monthKeys = ["01","02","03","04","05","06","07","08","09","10","11","12"].map(m => `${Y}-${m}`);

        const monthAgg = new Map();
        for (const r of chosen) {
          if (!r.ym.startsWith(`${Y}-`)) continue;
          const a = monthAgg.get(r.ym) || { total:0, missing:0 };
          a.total += r.total; a.missing += r.missing;
          monthAgg.set(r.ym, a);
        }

        let prevTotal = 0, prevMissing = 0;
        for (const r of chosen) {
          if (r.ym.startsWith(`${Y-1}-`)) { prevTotal += r.total; prevMissing += r.missing; }
        }
        const prevAnnualPct = prevTotal > 0 ? (prevMissing / prevTotal) * 100 : 0;

        const outM = { YearMonth: [], "Total Data": [], "Missing Data": [] };
        for (const ym of monthKeys) {
          const a = monthAgg.get(ym) || { total: 0, missing: 0 };  // ← ensure every month exists
          outM.YearMonth.push(ym);
          outM["Total Data"].push(a.total);
          outM["Missing Data"].push(a.missing);
        }
        updateSignalChart(outM, { isDrill:true, drillYear:Y, prevAnnualPct });
        return;
      }
      else if (view === "monthly") {
        const startYear  = document.getElementById('start-year')?.value;
        const endYear    = document.getElementById('end-year')?.value;
        const startMonth = document.getElementById('Smonth-select')?.value;
        const endMonth   = document.getElementById('Emonth-select')?.value;

        const startDate = (startYear && startMonth) ? new Date(startYear, startMonth - 1) : null;
        const endDate   = (endYear && endMonth) ? new Date(endYear, endMonth - 1) : null;

        const kept = chosen.filter(r => {
          const [y,m] = r.ym.split("-").map(Number);
          const d = new Date(y, m - 1);
          return (!startDate || d >= startDate) && (!endDate || d <= endDate);
        });

        const map = new Map();
        for (const r of kept) {
          const a = map.get(r.ym) || { total:0, missing:0 };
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
        // annual
        const yearly = {};
        for (const r of chosen) {
          const yr = r.ym.split("-")[0];
          if (!yearly[yr]) yearly[yr] = { total:0, missing:0 };
          yearly[yr].total += r.total; yearly[yr].missing += r.missing;
        }
        const startYear = document.getElementById('start-year')?.value;
        const endYear   = document.getElementById('end-year')?.value;

        Object.keys(yearly).sort().forEach(yr => {
          if ((startYear && yr < startYear) || (endYear && yr > endYear)) return;
          out.YearMonth.push(yr);
          out["Total Data"].push(yearly[yr].total);
          out["Missing Data"].push(yearly[yr].missing);
        });
      }

      updateSignalChart(out, { isDrill:false, drillYear:null });
    }

    function drillToMonthly(year) {
      clearChangeBlockTooltips();
      S.currentViewMode = "monthly";
      S.drillYear = +year;
      processFilteredTimeData(window.chosenCountries || [], { drillYear: S.drillYear });
      const backBtn = document.getElementById('back-to-yearly');
      if (backBtn) backBtn.style.display = 'inline-block';
    }

    function backToYearly() {
      clearChangeBlockTooltips();
      S.currentViewMode = "annual";
      S.drillYear = null;
      processFilteredTimeData(window.chosenCountries || []);
      const backBtn = document.getElementById('back-to-yearly');
      if (backBtn) backBtn.style.display = 'none';
    }

    function pctFromBucket(b) {
      const T = +b?.total || 0, M = +b?.missing || 0;
      return T > 0 ? (100 * M / T) : null;
    }

    function sumBuckets(years, selectedCountries) {
      const acc = {};
      for (const y of years) {
        const bySq = getSQYearBuckets(String(y), selectedCountries);
        for (const k of Object.keys(bySq)) {
          const v = bySq[k];
          if (!acc[k]) acc[k] = { total: 0, missing: 0 };
          acc[k].total   += +v.total   || 0;
          acc[k].missing += +v.missing || 0;
        }
      }
      return acc;
    }

    function highLowFromBuckets(buckets) {
      const rows = Object.entries(buckets)
        .map(([sq, v]) => ({ sq, label: (SQ_LABELS[sq] || sq), pct: pctFromBucket(v) }))
        .filter(d => d.pct != null);

      if (!rows.length) return null;
      const hi = rows.reduce((a,b)=> (b.pct > a.pct ? b : a));
      const lo = rows.reduce((a,b)=> (b.pct < a.pct ? b : a));
      return { hi, lo };
    }

    function renderMagicLens({ svg, g, W, innerW, innerH, x, keyToDate, domainKeys, barW, ctx, margin }) {
      const panel = d3.select(S.breakdownSelector);
      const PANEL_PAD = 6, TITLE_H = 16;

      // Create (or reuse) a single SVG in the breakdown host
      
      const bsvg = panel.selectAll("svg")
        .data([0])
        .join("svg")
        .attr("preserveAspectRatio", "xMinYMin meet")   // keep aspect
        .style("width", "100%")
        .style("height", "100%")
        .style("display", "block");

      function sizePanel() {
        const bw = Math.max(100, panel.node().clientWidth  || 180);
        const bh = Math.max(180, panel.node().clientHeight || 320);
        bsvg.attr("viewBox", `0 0 ${bw} ${bh}`);
        return { bw, bh };
      }

      // Summary text inside main chart (top-right)
      const summary = svg.selectAll(`.sq-summary-${S.idPrefix}`).data([0]);
      summary.enter().append("text")
        .attr("class", `sq-summary-${S.idPrefix}`)
        .attr("x", W - 12).attr("y", 16)
        .attr("text-anchor","end")
        .style("font-size","12px").style("fill","#333");

      // Lens frame in the main chart
      if (S.sqLensIndex == null) S.sqLensIndex = Math.max(0, domainKeys.length - 1);
      const frame = g.append("rect")
        .attr("class",`sq-lens-frame-${S.idPrefix}`)
        .attr("y", 0).attr("height", innerH)
        .attr("rx",6).attr("ry",6)
        .attr("fill","none")
        .attr("stroke","#7e57c2")
        .attr("stroke-width",2);

      // Drag layer to move lens
      g.append("rect")
        .attr("class",`sq-lens-drag-${S.idPrefix}`)
        .attr("x",0).attr("y",0)
        .attr("width", innerW).attr("height", innerH)
        .style("fill","transparent").style("cursor","ew-resize")
        .call(d3.drag().on("drag",(event) => {
          const [mx] = d3.pointer(event, g.node());
          // nearest index
          let bestI = 0, bestD = Infinity;
          for (let i=0;i<domainKeys.length;i++){
            const xi = x(keyToDate(domainKeys[i])) ?? 0;
            const d  = Math.abs(mx - xi);
            if (d < bestD) { bestD = d; bestI = i; }
          }
          S.sqLensIndex = bestI;
          updateLens();

          // 🔊 broadcast current key so the other chart can follow
          const key = domainKeys[S.sqLensIndex];
          window.dispatchEvent(new CustomEvent("temporal:lens-move", {
            detail: { key, origin: S.idPrefix }
          }));
        }));

      // Draw treemap into the breakdown SVG
      function drawTreemap(rows, meta) {
        const { bw, bh } = sizePanel();
        const g = bsvg.selectAll(".root").data([0]).join("g").attr("class","root");
        g.selectAll("*").remove();

        g.append("text")
          .text(meta?.title || "Source Qualifications")
          .attr("x", PANEL_PAD).attr("y", PANEL_PAD + 10)
          .style("font-size","10px").style("fill","#333");

        if (!rows || !rows.length) {
          g.append("text").text("No SQ data")
            .attr("x", PANEL_PAD).attr("y", PANEL_PAD + 30);
          return;
        }

        const innerW = bw - 2*PANEL_PAD;
        const innerH = bh - 2*PANEL_PAD - TITLE_H;

        const root = d3.hierarchy({
          children: rows.map(d => ({
            sq: d.sq,
            name: d.label,
            share: d.share,        
            pp: d.pp,                    
            fill: d.color,                    
          }))
        }).sum(d => Math.max(1e-6, d.share)).sort((a,b)=> b.value - a.value);

        d3.treemap().size([innerW, innerH]).padding(4)(root);

        const cellsG = g.append("g")
          .attr("transform", `translate(${PANEL_PAD},${PANEL_PAD + TITLE_H})`);

        const cells = cellsG.selectAll(".cell")
          .data(root.leaves(), d => d.data.sq)
          .enter().append("g")
          .attr("class","cell")
          .attr("transform", d => `translate(${d.x0},${d.y0})`);

        cells.append("rect")
          .attr("width",  d => d.x1 - d.x0)
          .attr("height", d => d.y1 - d.y0)
          .attr("fill",   d => d.data.fill)
          .attr("stroke", "#999");

        const MIN_TEXT_W = 70, MIN_TEXT_H = 38, MIN_TEXT_AREA = 1400;

        cells.append("text")
          .attr("x",4).attr("y",14)
          .style("font-size","11px").style("fill","#222")
          .text(d => {
            const w = d.x1 - d.x0, h = d.y1 - d.y0;
            const show = (w >= MIN_TEXT_W && h >= MIN_TEXT_H && (w*h) >= MIN_TEXT_AREA);
            const name = d.data.name || "";
            return show ? (name.length>22 ? name.slice(0,22)+"…" : name) : "";
          });

        cells.append("text")
          .attr("x", d => (d.x1 - d.x0)/2)
          .attr("y", d => (d.y1 - d.y0)/2)
          .attr("text-anchor", "middle")
          .style("dominant-baseline", "middle")
          .style("font-size", "11px")
          .style("font-weight", "600")
          .style("fill", "#111")
          .text(d => {
            const w = d.x1 - d.x0, h = d.y1 - d.y0;
            const show = (w >= 70 && h >= 18 && (w*h) >= 1400);
            return show ? `${d.data.share.toFixed(1)}% • ${(d.data.pp>=0?"+":"")}${d.data.pp.toFixed(1)}pp` : "";
          });

        // ——— Hover tooltip for tiny cells ———
        // Try to reuse the main chart tooltip if present, else create a local one
        let tip = d3.select(`body .tooltip-changeblocks-${S.idPrefix}`);
        if (tip.empty()) {
          tip = d3.select("body").append("div")
            .attr("class", `tooltip-changeblocks-${S.idPrefix}`)
            .style("position","absolute")
            .style("background","white")
            .style("border","1px solid #ccc")
            .style("padding","6px 8px")
            .style("border-radius","6px")
            .style("font-size","12px")
            .style("pointer-events","none")
            .style("display","none")
            .style("z-index","9999");
        }

        // Compose label strings depending on mode (monthly vs yearly lens)
        function hoverHTML(d) {
          const nm = d.data.name || d.data.sq || "—";
          return `<b>${nm}</b><br/>${d.data.share.toFixed(1)}% • ${(d.data.pp>=0?"+":"")}${d.data.pp.toFixed(1)}pp`;
        }

        cells
        .style("cursor","default")
        .on("mousemove", (ev) => {
          const tipNode = tip.node();
          const tw = tipNode ? (tipNode.offsetWidth || 160) : 160;
          tip.style("left", `${ev.pageX - tw - 12}px`)   // ← left of cursor
            .style("top",  `${ev.pageY - 28}px`);
        })
        .on("mouseover", (ev, d) => {
          tip.style("display","block").html(hoverHTML(d));
        })
        .on("mouseout", () => tip.style("display","none"));
      }


      function updateSummaryFromRows(focusKey, rows, overallDelta) {
      // Decide which range to analyze
      let result = null;

      if (ctx.isDrill) {
        // Monthly lens: use *that year's* totals (all 12 months)
        const Y = +ctx.drillYear;
        const buckets = getSQMonthlyCumulativeBuckets(Y, 12, window.chosenCountries || []);
        result = highLowFromBuckets(buckets);

      } else {
        // Yearly lens: use the user-selected year range currently on the x-axis
        const years = domainKeys.map(k => +k).filter(Number.isFinite);
        const buckets = sumBuckets(years, window.chosenCountries || []);
        result = highLowFromBuckets(buckets);
      }

      const summarySel = svg.selectAll(`.sq-summary-${S.idPrefix}`);
      if (!result) {
        summarySel.text("No source-qualification data in range");
        return;
      }

      const { hi, lo } = result;
      const pre = ctx.isDrill ? `(${ctx.drillYear})` : `(${d3.extent(domainKeys).join("–")})`;
      summarySel.text(
        `${pre} Highest missing: ${hi.label} ${hi.pct.toFixed(1)}% • Lowest missing: ${lo.label} ${lo.pct.toFixed(1)}%`
      );
    }

      function updateLens() {
        S.sqLensIndex = Math.max(0, Math.min(S.sqLensIndex, domainKeys.length - 1));
        const key = domainKeys[S.sqLensIndex];
        const xi  = (x(keyToDate(key)) ?? 0);
        frame.attr("x", xi - (barW/2) - 4).attr("width", barW + 8);

        let viewRows, metaTitle, overallDelta;
        if (!ctx.isDrill) {
          const res = getSQContribSharesForYear(key, window.chosenCountries || []);
          viewRows = res.rows; overallDelta = res.overallDelta;
          metaTitle = `${key} • Source Qualifications • Distribution of ${(overallDelta>=0?"+":"")}${overallDelta.toFixed(1)}pp YoY`;
        } else {
          const res = getSQContribSharesForMonth(key, window.chosenCountries || []);
          viewRows = res.rows; overallDelta = res.overallDelta;
          const monthLbl = d3.timeFormat("%b")(keyToDate(key));
          metaTitle = `${monthLbl} ${ctx.drillYear} • Source Qualifications • Distribution of ${(overallDelta>=0?"+":"")}${overallDelta.toFixed(1)}pp (MoM)`;
        }

        drawTreemap(viewRows, { title: metaTitle });
        updateSummaryFromRows(key, viewRows, overallDelta);
      }

      // initial draw
      updateLens();
      const onExternalLensMove = (e) => {
      const { key, origin } = e.detail || {};
      if (!key || origin === S.idPrefix) return;           // ignore self
      const idx = domainKeys.indexOf(key);
      if (idx === -1) return;                               // not in my domain (e.g., different years loaded)
      S.sqLensIndex = idx;
      updateLens();                                         // re-position my frame + re-render treemap
      };
      window.addEventListener("temporal:lens-move", onExternalLensMove);

      // keep treemap responsive to container size changes
      const relayout = () => requestAnimationFrame(updateLens);
      window.addEventListener("resize", relayout);

      // disposer for cleanliness if needed
      return () => {
        window.removeEventListener("resize", relayout);
        window.removeEventListener("temporal:lens-move", onExternalLensMove);
      };
    }

    // ------- global sync listeners -------
    window.addEventListener("temporal:drill", (e) => drillToMonthly(e.detail.year));
    window.addEventListener("temporal:back",  backToYearly);

    // ------- data load + initial render -------
    d3.json(dataUrl)
      .then(data => {
        S.originalData = data;
        processFilteredTimeData(window.chosenCountries || []);
        updateAvailableDateRange(window.chosenCountries || []);
      })
      .catch(err => console.error("Temporal load failed:", err));

    // expose a minimal API for the global filter wiring
    return {
      refresh: () =>
        processFilteredTimeData(
          window.chosenCountries || [],
          S.drillYear != null ? { drillYear: S.drillYear } : {}
        ),
      backToYearly,
      toggleLens: () => {
        S.sqLensEnabled = !S.sqLensEnabled;

        const section = document.querySelector(S.sectionSelector);
        if (section) {
          section.classList.toggle("lens-on", S.sqLensEnabled);
        }

        // Wait for either child (chart wrapper or breakdown) to finish flex-basis transition
        const chartHost = document.querySelector(S.sectionSelector + " " + (S.idPrefix.includes("openfda") ? ".openFDA-temp-wrapper" : ".canadaVig-temp-wrapper"));
        const panelHost = document.querySelector(S.breakdownSelector);

        let fired = false;
        const onDone = () => {
          if (fired) return;
          fired = true;
          chartHost?.removeEventListener("transitionend", onDone);
          panelHost?.removeEventListener("transitionend", onDone);
          // Now the sizes are final – render both views to fit
          const opts = S.drillYear != null ? { drillYear: S.drillYear } : {};
          processFilteredTimeData(window.chosenCountries || [], opts);
        };

        chartHost?.addEventListener("transitionend", onDone, { once: true });
        panelHost?.addEventListener("transitionend", onDone, { once: true });

        // Fallback in case no transition fires (e.g., first paint)
        setTimeout(onDone, 250);
      }
    };
  }

  // ---- create both instances ----
  const instOpenFDA = createTemporalModule({
    wrapperSelector: ".openFDA-temp-wrapper",
    breakdownSelector: ".openFDA-SQbreakdown-container",     // NEW
    sectionSelector: ".openFDA-temp-compare",                 // NEW
    idPrefix: "openfda-temp",
    dataUrl: "/data/Missing_rate_date.json",
  });

  const instCanada = createTemporalModule({
    wrapperSelector: ".canadaVig-temp-wrapper",
    breakdownSelector: ".canadaVig-SQbreakdown-container",   // NEW
    sectionSelector: ".canadaVig-temp-compare",               // NEW
    idPrefix: "canvig-temp",
    dataUrl: "/data/Missing_rate_date_CanadaVigilance_.json",
  });

  // ---- wire the shared controls to refresh BOTH charts ----
  function wireSharedTemporalControls() {
    const refs = [
      "#threshold-input",
      "#start-year", "#end-year",
      "#Smonth-select", "#Emonth-select",
    ];
    refs.forEach(sel => {
      const el = document.querySelector(sel);
      if (el) el.addEventListener("input", () => {
        instOpenFDA?.refresh();
        instCanada?.refresh();
      });
    });

    // view radios
    document.querySelectorAll('input[name="view"]').forEach(r => {
      r.addEventListener("change", () => {
        // If we’re currently in drilled state, keep monthly but re-aggregate;
        // otherwise re-render in selected view.
        instOpenFDA?.refresh();
        instCanada?.refresh();
      });
    });

    // back to yearly (single button controls both)
    const backBtn = document.getElementById("back-to-yearly");
    if (backBtn) backBtn.addEventListener("click", () => {
      window.dispatchEvent(new Event("temporal:back"));
    });

    // If your layout resizes, you may want to refresh on resize for responsive SVG sizing
    window.addEventListener("resize", () => {
      instOpenFDA?.refresh();
      instCanada?.refresh();
    });
  }

  document.querySelectorAll(".SourceQ-breakdown-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      instOpenFDA?.toggleLens();
      instCanada?.toggleLens();
    });
  });
  wireSharedTemporalControls();
})();
