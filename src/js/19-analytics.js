/* =========================================================================
   PAGE: ANALYTICS
   ========================================================================= */
function AnalyticsPage() {
  const {
    state
  } = useStore();
  const volumeData = [{
    label: 'Wk1',
    v: 62
  }, {
    label: 'Wk2',
    v: 74
  }, {
    label: 'Wk3',
    v: 69
  }, {
    label: 'Wk4',
    v: 88
  }, {
    label: 'Wk5',
    v: 95
  }, {
    label: 'Wk6',
    v: 110
  }, {
    label: 'Wk7',
    v: 104
  }, {
    label: 'Wk8',
    v: 128
  }];
  const resolutionData = [{
    label: 'Wk1',
    v: 26
  }, {
    label: 'Wk2',
    v: 24
  }, {
    label: 'Wk3',
    v: 23
  }, {
    label: 'Wk4',
    v: 21
  }, {
    label: 'Wk5',
    v: 20
  }, {
    label: 'Wk6',
    v: 19
  }, {
    label: 'Wk7',
    v: 18.6
  }, {
    label: 'Wk8',
    v: 18.4
  }];
  const catCounts = {};
  state.incidents.forEach(i => {
    catCounts[i.category] = (catCounts[i.category] || 0) + 1;
  });
  const categoryData = Object.entries(catCounts).map(([label, v]) => ({
    label: label.slice(0, 4),
    v
  }));
  const sevCounts = {};
  state.incidents.forEach(i => {
    sevCounts[i.severity] = (sevCounts[i.severity] || 0) + 1;
  });
  const donutData = Object.entries(sevCounts).map(([k, v]) => ({
    label: k,
    v,
    color: SEVERITY_META[k].color
  }));
  const hotspots = [{
    label: 'Jhansi Rd',
    v: 37,
    color: '#F2495C'
  }, {
    label: 'Morar Bridge',
    v: 22,
    color: '#F2495C'
  }, {
    label: 'Sarafa Bazaar',
    v: 16,
    color: '#FF8A4C'
  }, {
    label: 'Birla Nagar',
    v: 13,
    color: '#F0B23D'
  }, {
    label: 'Gole Ka Mandir',
    v: 14,
    color: '#F0B23D'
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 sm:px-6 py-6 max-w-[1500px] mx-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-6"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold"
  }, "Analytics"), /*#__PURE__*/React.createElement(NotifBell, null)), /*#__PURE__*/React.createElement("div", {
    className: "grid lg:grid-cols-3 gap-5 mb-5"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "lg:col-span-2 p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-4"
  }, "Incident Volume Over Time"), /*#__PURE__*/React.createElement(LineChartSVG, {
    data: volumeData,
    color: "#4CD3E8"
  })), /*#__PURE__*/React.createElement(Panel, {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-4"
  }, "Severity Distribution"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-center py-2"
  }, /*#__PURE__*/React.createElement(DonutChartSVG, {
    data: donutData,
    size: 160
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 mt-3"
  }, donutData.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.label,
    className: "flex items-center gap-1.5 text-[11px] text-mute"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full",
    style: {
      background: d.color
    }
  }), d.label, " (", d.v, ")"))))), /*#__PURE__*/React.createElement("div", {
    className: "grid lg:grid-cols-2 gap-5 mb-5"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-4"
  }, "Incidents by Category"), /*#__PURE__*/React.createElement(BarChartSVG, {
    data: categoryData,
    color: "#5B8CFF"
  })), /*#__PURE__*/React.createElement(Panel, {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-4"
  }, "Average Resolution Time (hrs)"), /*#__PURE__*/React.createElement(LineChartSVG, {
    data: resolutionData,
    color: "#34C77B"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid lg:grid-cols-2 gap-5"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-4"
  }, "Top Infrastructure Hotspots"), /*#__PURE__*/React.createElement(HBarChartSVG, {
    data: hotspots,
    height: 160
  })), /*#__PURE__*/React.createElement(Panel, {
    className: "p-5 flex flex-col justify-center items-center text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-5 self-start"
  }, "Signal Compression"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "display text-3xl font-semibold"
  }, "150"), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] mono text-mute2 uppercase mt-1"
  }, "Reports")), /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-6 h-6 text-cyan"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "display text-3xl font-semibold text-cyan"
  }, "47"), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] mono text-mute2 uppercase mt-1"
  }, "Incidents"))), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2 mt-5 max-w-xs"
  }, "Noise reduced by ~69% through similarity-based clustering, giving operators a manageable, prioritized queue."))));
}
