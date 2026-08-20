/* =========================================================================
   PAGE: RISK MAP (Emerging)
   ========================================================================= */
function RiskMapPage() {
  const {
    state
  } = useStore();
  const [zones, setZones] = useState(null);
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    MockAI.predictEmergingRisk().then(setZones);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 sm:px-6 py-6 max-w-[1400px] mx-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold"
  }, "Emerging Infrastructure Risk"), /*#__PURE__*/React.createElement(NotifBell, null)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2 mb-6 max-w-xl"
  }, "AI-derived emerging risk scores based on patterns in the demonstration dataset — not a guarantee of future failure."), /*#__PURE__*/React.createElement("div", {
    className: "grid lg:grid-cols-3 gap-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-2"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "p-4 sm:p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative"
  }, /*#__PURE__*/React.createElement(CityMap, {
    incidents: (zones || []).map(z => ({
      ...z,
      severity: 'Emerging'
    })).concat(state.incidents.filter(i => i.status === 'Active')),
    onSelect: inc => setSelected(zones && zones.find(z => z.id === inc.id) || null),
    selectedId: selected?.id,
    height: 440,
    showLabels: true
  })))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, !zones && /*#__PURE__*/React.createElement(Panel, {
    className: "p-6 text-center text-sm text-mute2"
  }, "Analyzing emerging risk patterns..."), zones && zones.map(z => /*#__PURE__*/React.createElement(Panel, {
    key: z.id,
    className: `p-4 cursor-pointer transition-colors ${selected?.id === z.id ? 'border-orange/50' : ''}`,
    onClick: () => setSelected(z)
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono text-xs text-orange"
  }, z.id), /*#__PURE__*/React.createElement("span", {
    className: "display text-lg font-semibold text-orange"
  }, z.score, /*#__PURE__*/React.createElement("span", {
    className: "text-mute text-xs"
  }, "/100"))), /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium mb-2"
  }, z.title), /*#__PURE__*/React.createElement(Badge, {
    severity: "Emerging"
  }))))), selected && /*#__PURE__*/React.createElement(Panel, {
    className: "p-5 sm:p-6 mt-5 fade-up"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-1"
  }, "Why is ", selected.id, " emerging?"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2 mb-4"
  }, "Risk indicators shown in this prototype are generated from demonstration data."), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-2"
  }, selected.factors.map(f => /*#__PURE__*/React.createElement("li", {
    key: f,
    className: "flex items-start gap-2.5 text-sm text-mute"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.info,
    className: "w-3.5 h-3.5 text-orange mt-0.5 shrink-0"
  }), f)))));
}
