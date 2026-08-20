/* =========================================================================
   CHART PRIMITIVES — custom lightweight SVG charts
   ========================================================================= */
function LineChartSVG({
  data,
  width = 560,
  height = 180,
  color = '#4CD3E8',
  fill = true
}) {
  const max = Math.max(...data.map(d => d.v)) * 1.15;
  const min = 0;
  const step = width / (data.length - 1);
  const pts = data.map((d, i) => [i * step, height - (d.v - min) / (max - min) * height]);
  const path = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0] + ',' + p[1]).join(' ');
  const area = path + ` L${width},${height} L0,${height} Z`;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    className: "w-full h-full overflow-visible"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "lg1",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: color,
    stopOpacity: "0.28"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: color,
    stopOpacity: "0"
  }))), [0.25, 0.5, 0.75].map(f => /*#__PURE__*/React.createElement("line", {
    key: f,
    x1: "0",
    x2: width,
    y1: height * f,
    y2: height * f,
    stroke: "#212836",
    strokeWidth: "1"
  })), fill && /*#__PURE__*/React.createElement("path", {
    d: area,
    fill: "url(#lg1)"
  }), /*#__PURE__*/React.createElement("path", {
    d: path,
    fill: "none",
    stroke: color,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), pts.map((p, i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: p[0],
    cy: p[1],
    r: "3",
    fill: "#090C11",
    stroke: color,
    strokeWidth: "2"
  })));
}
function BarChartSVG({
  data,
  width = 560,
  height = 200,
  color = '#5B8CFF'
}) {
  const max = Math.max(...data.map(d => d.v)) * 1.15;
  const bw = width / data.length * 0.55;
  const gap = width / data.length;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${width} ${height + 28}`,
    className: "w-full h-full overflow-visible"
  }, data.map((d, i) => {
    const h = d.v / max * height;
    const x = i * gap + (gap - bw) / 2;
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: height - h,
      width: bw,
      height: h,
      rx: "4",
      fill: color,
      opacity: "0.85"
    }), /*#__PURE__*/React.createElement("text", {
      x: x + bw / 2,
      y: height + 18,
      textAnchor: "middle",
      className: "mono",
      fontSize: "10",
      fill: "#8A93A6"
    }, d.label));
  }));
}
function HBarChartSVG({
  data,
  width = 560,
  height = 180
}) {
  const max = Math.max(...data.map(d => d.v));
  const bh = height / data.length * 0.5;
  const gap = height / data.length;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    className: "w-full h-full overflow-visible"
  }, data.map((d, i) => {
    const w = d.v / max * (width - 120);
    const y = i * gap + (gap - bh) / 2;
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("text", {
      x: "0",
      y: y + bh * 0.75,
      className: "mono",
      fontSize: "11",
      fill: "#EEF1F6"
    }, d.label), /*#__PURE__*/React.createElement("rect", {
      x: "118",
      y: y,
      width: w,
      height: bh,
      rx: "4",
      fill: d.color || '#4CD3E8',
      opacity: "0.85"
    }), /*#__PURE__*/React.createElement("text", {
      x: 118 + w + 8,
      y: y + bh * 0.75,
      className: "mono",
      fontSize: "10",
      fill: "#8A93A6"
    }, d.v));
  }));
}
function DonutChartSVG({
  data,
  size = 180
}) {
  const total = data.reduce((a, c) => a + c.v, 0);
  let acc = 0;
  const r = size / 2 - 14,
    cx = size / 2,
    cy = size / 2,
    circ = 2 * Math.PI * r;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${size} ${size}`,
    width: size,
    height: size
  }, /*#__PURE__*/React.createElement("circle", {
    cx: cx,
    cy: cy,
    r: r,
    fill: "none",
    stroke: "#181F2B",
    strokeWidth: "20"
  }), data.map((d, i) => {
    const frac = d.v / total;
    const dash = frac * circ;
    const el = /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: cx,
      cy: cy,
      r: r,
      fill: "none",
      stroke: d.color,
      strokeWidth: "20",
      strokeDasharray: `${dash} ${circ - dash}`,
      strokeDashoffset: -acc,
      transform: `rotate(-90 ${cx} ${cy})`,
      strokeLinecap: "butt"
    });
    acc += dash;
    return el;
  }), /*#__PURE__*/React.createElement("text", {
    x: cx,
    y: cy - 2,
    textAnchor: "middle",
    className: "display",
    fontSize: "22",
    fontWeight: "600",
    fill: "#EEF1F6"
  }, total), /*#__PURE__*/React.createElement("text", {
    x: cx,
    y: cy + 16,
    textAnchor: "middle",
    className: "mono",
    fontSize: "9",
    fill: "#8A93A6"
  }, "TOTAL"));
}
