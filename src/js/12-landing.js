/* =========================================================================
   PAGE: LANDING
   ========================================================================= */
function LandingPage() {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStage(s => (s + 1) % 5), 1600);
    return () => clearInterval(t);
  }, []);
  const stages = ['37 Citizen Signals', 'AI Correlation', '1 Underlying Incident', 'CRITICAL', 'Action Recommended'];
  const stageColors = ['#8A93A6', '#4CD3E8', '#5B8CFF', '#F2495C', '#34C77B'];
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen bg-base text-ink"
  }, /*#__PURE__*/React.createElement("header", {
    className: "max-w-7xl mx-auto px-6 py-6 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement(Logo, null), /*#__PURE__*/React.createElement("nav", {
    className: "hidden md:flex items-center gap-8 text-sm text-mute"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#features",
    className: "hover:text-ink"
  }, "Platform"), /*#__PURE__*/React.createElement("a", {
    href: "#workflow",
    className: "hover:text-ink"
  }, "Workflow"), /*#__PURE__*/React.createElement(Link, {
    to: "/report",
    className: "hover:text-ink"
  }, "Report an Issue")), /*#__PURE__*/React.createElement(Link, {
    to: "/command-center"
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "!py-2 !px-3.5 text-xs"
  }, "Open Command Center"))), /*#__PURE__*/React.createElement("section", {
    className: "max-w-7xl mx-auto px-6 pt-16 pb-20 grid lg:grid-cols-2 gap-14 items-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fade-up"
  }, /*#__PURE__*/React.createElement("div", {
    className: "inline-flex items-center gap-2 text-[11px] mono uppercase tracking-widest text-cyan border border-cyan/25 bg-cyan/5 rounded-full px-3 py-1 mb-6"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-1.5 h-1.5 rounded-full bg-cyan"
  }), " Infrastructure Intelligence"), /*#__PURE__*/React.createElement("h1", {
    className: "display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.05] tracking-tight"
  }, "From Complaints", /*#__PURE__*/React.createElement("br", null), "to ", /*#__PURE__*/React.createElement("span", {
    className: "text-cyan"
  }, "Intelligence.")), /*#__PURE__*/React.createElement("p", {
    className: "text-mute text-base sm:text-lg mt-6 max-w-md leading-relaxed"
  }, "CivicPulse uses multimodal AI to transform fragmented citizen reports into verified infrastructure incidents, explainable risk scores, and actionable maintenance decisions."), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-3 mt-9"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/command-center"
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "primary",
    className: "!px-5 !py-3"
  }, "Open Command Center ", /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-4 h-4"
  }))), /*#__PURE__*/React.createElement(Link, {
    to: "/report"
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "!px-5 !py-3"
  }, "Report an Issue"))), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2 mono mt-5"
  }, "Detect. Correlate. Prioritize. Act.")), /*#__PURE__*/React.createElement(Panel, {
    className: "p-6 sm:p-8 relative overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute top-0 right-0 w-56 h-56 bg-cyan/10 blur-3xl rounded-full -mr-20 -mt-20"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs mono text-mute uppercase tracking-widest mb-6"
  }, "Live Preview · Demo Data"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-center gap-4 py-4"
  }, stages.map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: s
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-full max-w-xs text-center py-3 rounded-lg border transition-all duration-500`,
    style: {
      borderColor: i === stage ? stageColors[i] + '70' : '#212836',
      background: i === stage ? stageColors[i] + '14' : 'transparent',
      color: i === stage ? stageColors[i] : '#5C6478',
      transform: i === stage ? 'scale(1.03)' : 'scale(1)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display font-medium text-sm"
  }, s)), i < stages.length - 1 && /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevDown,
    className: "w-4 h-4 text-line2"
  })))))), /*#__PURE__*/React.createElement("section", {
    id: "features",
    className: "max-w-7xl mx-auto px-6 py-14 border-t border-line"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
  }, [{
    t: 'Multimodal AI',
    d: 'Understands photos, video, and free-text reports together to classify infrastructure issues.',
    i: ICONS.camera
  }, {
    t: 'Geospatial Intelligence',
    d: 'Clusters fragmented reports into single incidents by location, time, and visual similarity.',
    i: ICONS.map
  }, {
    t: 'Explainable Risk',
    d: 'Every severity score is broken into readable, auditable contributing factors.',
    i: ICONS.target
  }, {
    t: 'Predictive Signals',
    d: 'Surfaces emerging risk zones from patterns before they become critical.',
    i: ICONS.bolt
  }].map(f => /*#__PURE__*/React.createElement(Panel, {
    key: f.t,
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-9 h-9 rounded-lg bg-cyan/10 text-cyan flex items-center justify-center mb-4"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: f.i,
    className: "w-4.5 h-4.5"
  })), /*#__PURE__*/React.createElement("div", {
    className: "display text-sm font-semibold mb-1.5"
  }, f.t), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-mute leading-relaxed"
  }, f.d))))), /*#__PURE__*/React.createElement("section", {
    id: "workflow",
    className: "max-w-7xl mx-auto px-6 py-14 border-t border-line"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "display text-2xl font-semibold mb-8"
  }, "Signal → Intelligence → Action"), /*#__PURE__*/React.createElement("div", {
    className: "grid md:grid-cols-3 gap-5"
  }, [{
    t: 'Signal',
    d: 'Citizens report issues with photo or video evidence and a location pin.'
  }, {
    t: 'Intelligence',
    d: 'AI classifies, deduplicates, clusters, and scores every incident with explainable evidence.'
  }, {
    t: 'Action',
    d: 'Field teams receive prioritized, auto-generated action plans with SLA windows.'
  }].map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.t,
    className: "relative"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-cyan/50 mono text-xs mb-2"
  }, "0", i + 1), /*#__PURE__*/React.createElement("div", {
    className: "display text-base font-semibold mb-1.5"
  }, s.t), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-mute leading-relaxed"
  }, s.d))))), /*#__PURE__*/React.createElement("footer", {
    className: "max-w-7xl mx-auto px-6 py-10 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4"
  }, /*#__PURE__*/React.createElement(Logo, {
    size: "text-sm"
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2"
  }, "Prototype built on demonstration data for evaluation purposes.")));
}
