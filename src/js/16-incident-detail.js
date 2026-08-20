/* =========================================================================
   PAGE: INCIDENT DETAIL
   ========================================================================= */
function ProgressBar({
  value,
  max,
  color
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "w-full h-1.5 bg-line rounded-full overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full rounded-full transition-all duration-700",
    style: {
      width: `${value / max * 100}%`,
      background: color
    }
  }));
}
function EvidenceGraph({
  incident
}) {
  const center = {
    x: 260,
    y: 160
  };
  const nodes = (incident.factors && incident.factors.length ? incident.factors : ['Reports collected', 'Visual evidence reviewed', 'Recurrence pattern observed']).map((f, i, arr) => {
    const angle = i / arr.length * Math.PI * 2 - Math.PI / 2;
    const r = 130;
    return {
      label: f,
      x: center.x + Math.cos(angle) * r,
      y: center.y + Math.sin(angle) * r
    };
  });
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 520 320",
    className: "w-full h-auto"
  }, nodes.map((n, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: center.x,
    y1: center.y,
    x2: n.x,
    y2: n.y,
    stroke: "#212836",
    strokeWidth: "1.2"
  })), /*#__PURE__*/React.createElement("circle", {
    cx: center.x,
    cy: center.y,
    r: "46",
    fill: "#F2495C14",
    stroke: "#F2495C55",
    strokeWidth: "1.4"
  }), /*#__PURE__*/React.createElement("text", {
    x: center.x,
    y: center.y - 4,
    textAnchor: "middle",
    className: "display",
    fontSize: "11",
    fontWeight: "600",
    fill: "#F2495C"
  }, "CRITICAL"), /*#__PURE__*/React.createElement("text", {
    x: center.x,
    y: center.y + 12,
    textAnchor: "middle",
    className: "mono",
    fontSize: "9",
    fill: "#F2495C99"
  }, "INCIDENT"), nodes.map((n, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("circle", {
    cx: n.x,
    cy: n.y,
    r: "5",
    fill: "#4CD3E8"
  }), /*#__PURE__*/React.createElement("foreignObject", {
    x: n.x - 70,
    y: n.y + 8,
    width: "140",
    height: "46"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-mute text-center leading-tight"
  }, n.label)))));
}
function IncidentDetailPage({
  id
}) {
  const {
    state,
    dispatch
  } = useStore();
  const incident = state.incidents.find(i => i.id === id);
  const [tab, setTab] = useState('overview');
  const [plan, setPlan] = useState(null);
  const [genLoading, setGenLoading] = useState(false);
  const [riskOpen, setRiskOpen] = useState(false);
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 2400);
      return () => clearTimeout(t);
    }
  }, [toast]);
  if (!incident) return /*#__PURE__*/React.createElement("div", {
    className: "px-6 py-16 text-center text-mute"
  }, "Incident not found. ", /*#__PURE__*/React.createElement(Link, {
    to: "/incidents",
    className: "text-cyan"
  }, "Back to incidents"));
  const riskTotal = Object.values(incident.riskBreakdown).reduce((a, c) => a + c, 0);
  const riskItems = [['Safety Risk', incident.riskBreakdown.safety, 25], ['Recurrence', incident.riskBreakdown.recurrence, 20], ['Report Density', incident.riskBreakdown.density, 15], ['Duration', incident.riskBreakdown.duration, 15], ['Population Exposure', incident.riskBreakdown.population, 10], ['Visual Damage', incident.riskBreakdown.visual, 10], ['Sensitive Location', incident.riskBreakdown.sensitive, 5]];
  async function generatePlan() {
    setGenLoading(true);
    const p = await MockAI.generateActionPlan(incident);
    setPlan(p);
    setGenLoading(false);
  }
  function assignTeam() {
    dispatch({
      type: 'UPDATE_INCIDENT',
      id: incident.id,
      payload: {
        team: plan && plan.department || 'Field Operations Unit',
        sla: plan && plan.window || '48 hours'
      }
    });
    setToast('Team assigned successfully.');
  }
  function markVerified() {
    dispatch({
      type: 'UPDATE_INCIDENT',
      id: incident.id,
      payload: {
        verified: true
      }
    });
    setToast('Incident marked as verified.');
  }
  function resolveIncident() {
    dispatch({
      type: 'UPDATE_INCIDENT',
      id: incident.id,
      payload: {
        status: 'Resolved'
      }
    });
    setToast('Incident resolved successfully.');
  }
  const TABS = [['overview', 'Overview'], ['evidence', 'Evidence Graph'], ['risk', 'Risk Score'], ['plan', 'Action Plan']];
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 sm:px-6 py-6 max-w-[1200px] mx-auto"
  }, toast && /*#__PURE__*/React.createElement("div", {
    className: "fixed top-5 right-5 z-[200] bg-panel border border-green/30 text-sm px-4 py-3 rounded-lg shadow-2xl fade-up flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.check,
    className: "w-4 h-4 text-green"
  }), " ", toast), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 text-xs text-mute mb-4"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/incidents",
    className: "hover:text-ink"
  }, "Incidents"), /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-3 h-3"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-ink mono"
  }, incident.id)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 flex-wrap mb-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold"
  }, incident.title), /*#__PURE__*/React.createElement(Badge, {
    severity: incident.severity,
    size: "md"
  }), incident.verified && /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] mono text-green flex items-center gap-1"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.check,
    className: "w-3 h-3"
  }), "Verified")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-4 text-xs text-mute flex-wrap"
  }, /*#__PURE__*/React.createElement(CategoryTag, {
    category: incident.category
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, incident.id), /*#__PURE__*/React.createElement("span", null, "AI Confidence ", /*#__PURE__*/React.createElement("span", {
    className: "text-cyan mono"
  }, incident.confidence, "%")))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "!text-xs !py-2",
    onClick: () => setTab('plan')
  }, "Generate Action Plan"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "!text-xs !py-2",
    onClick: assignTeam
  }, "Assign Team"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "!text-xs !py-2",
    onClick: markVerified
  }, "Mark Verified"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "!text-xs !py-2",
    onClick: () => setTab('evidence')
  }, "View Evidence"), /*#__PURE__*/React.createElement(Btn, {
    variant: "danger",
    className: "!text-xs !py-2",
    onClick: resolveIncident,
    disabled: incident.status === 'Resolved'
  }, incident.status === 'Resolved' ? 'Resolved' : 'Resolve'))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1 border-b border-line mb-6 overflow-x-auto no-scrollbar"
  }, TABS.map(([k, label]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setTab(k),
    className: `px-4 py-2.5 text-sm whitespace-nowrap border-b-2 -mb-px transition-colors ${tab === k ? 'border-cyan text-cyan' : 'border-transparent text-mute hover:text-ink'}`
  }, label))), tab === 'overview' && /*#__PURE__*/React.createElement("div", {
    className: "grid md:grid-cols-3 gap-5 fade-up"
  }, /*#__PURE__*/React.createElement("div", {
    className: "md:col-span-2 space-y-5"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 gap-5"
  }, [['Reports', incident.reports], ['Images', incident.images], ['Videos', incident.videos], ['Days Active', Math.max(1, Math.round((new Date(incident.lastDetected) - new Date(incident.firstDetected)) / 86400000))], ['Affected Zone', incident.zone + 'm'], ['Status', incident.status]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] mono uppercase text-mute2 tracking-wider mb-1"
  }, k), /*#__PURE__*/React.createElement("div", {
    className: "display text-lg font-semibold"
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-5 mt-5 pt-5 border-t border-line text-xs"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-mute2"
  }, "First detected"), /*#__PURE__*/React.createElement("div", {
    className: "mono mt-1"
  }, incident.firstDetected)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-mute2"
  }, "Last detected"), /*#__PURE__*/React.createElement("div", {
    className: "mono mt-1"
  }, incident.lastDetected)))), /*#__PURE__*/React.createElement(Panel, {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-4"
  }, "AI Classification"), /*#__PURE__*/React.createElement("div", {
    className: "grid sm:grid-cols-2 gap-4 mb-5 text-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between border-b border-line/60 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Infrastructure"), /*#__PURE__*/React.createElement("span", null, incident.category)), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between border-b border-line/60 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Failure Type"), /*#__PURE__*/React.createElement("span", null, "Surface / functional degradation")), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between border-b border-line/60 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Severity"), /*#__PURE__*/React.createElement(Badge, {
    severity: incident.severity
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between border-b border-line/60 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Recurrence"), /*#__PURE__*/React.createElement("span", null, incident.reports > 20 ? 'High' : 'Moderate'))), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] mono uppercase text-mute2 mb-1.5"
  }, "Confidence"), /*#__PURE__*/React.createElement(ProgressBar, {
    value: incident.confidence,
    max: 100,
    color: "#4CD3E8"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-right mono text-xs text-cyan mt-1"
  }, incident.confidence, "%")), /*#__PURE__*/React.createElement(Panel, {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-1"
  }, "Signal Cluster"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute mb-4"
  }, incident.reports, " citizen reports converged into one underlying incident."), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-center gap-3 py-4 flex-wrap text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-4 py-2 rounded-lg border border-line2 text-sm mono"
  }, incident.reports, " Reports"), /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-4 h-4 text-mute2"
  }), /*#__PURE__*/React.createElement("div", {
    className: "px-4 py-2 rounded-lg border border-cyan/30 bg-cyan/5 text-sm text-cyan mono"
  }, "Similarity Engine"), /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-4 h-4 text-mute2"
  }), /*#__PURE__*/React.createElement("div", {
    className: "px-4 py-2 rounded-lg border border-blue/30 bg-blue/5 text-sm text-blue mono"
  }, Math.min(99, incident.confidence + 3), "% Match"), /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-4 h-4 text-mute2"
  }), /*#__PURE__*/React.createElement("div", {
    className: "px-4 py-2 rounded-lg border border-red/30 bg-red/5 text-sm text-red font-medium"
  }, "1 Incident")), /*#__PURE__*/React.createElement("div", {
    className: "grid sm:grid-cols-2 gap-3 mt-4"
  }, Array.from({
    length: Math.min(4, incident.images || 2)
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "flex gap-3 border border-line rounded-lg p-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-12 h-12 rounded-md bg-panel2 flex items-center justify-center text-mute2 shrink-0"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.image,
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-ink truncate"
  }, "Report evidence #", i + 1), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-mute2 mono mt-1"
  }, incident.title.split('—')[0], " · ", 88 + i, "% similarity"))))))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-3"
  }, "Location"), /*#__PURE__*/React.createElement(CityMap, {
    incidents: [incident],
    height: 200
  })), /*#__PURE__*/React.createElement(Panel, {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-3"
  }, "Field Assignment"), incident.team ? /*#__PURE__*/React.createElement("div", {
    className: "text-sm space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Team"), /*#__PURE__*/React.createElement("span", null, incident.team)), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "SLA"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, incident.sla)), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Status"), /*#__PURE__*/React.createElement("span", {
    className: "text-amber"
  }, incident.status))) : /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2"
  }, "No team assigned yet.")))), tab === 'evidence' && /*#__PURE__*/React.createElement(Panel, {
    className: "p-5 sm:p-6 fade-up"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-1"
  }, "Why is this ", incident.severity, "?"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2 mb-4"
  }, "Demo data — illustrative evidence graph."), /*#__PURE__*/React.createElement(EvidenceGraph, {
    incident: incident
  }), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 p-4 rounded-lg bg-panel2 border border-line text-sm text-mute leading-relaxed"
  }, "The incident was prioritized because multiple independent signals converge geographically and temporally, while visual evidence indicates significant infrastructure degradation", incident.factors.some(f => f.toLowerCase().includes('school')) ? ' near a sensitive location' : '', ".")), tab === 'risk' && /*#__PURE__*/React.createElement(Panel, {
    className: "p-5 sm:p-6 fade-up"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display"
  }, "Risk Score"), /*#__PURE__*/React.createElement("div", {
    className: "display text-2xl font-semibold text-red"
  }, riskTotal, /*#__PURE__*/React.createElement("span", {
    className: "text-mute text-base"
  }, "/100"))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-4 mt-5"
  }, riskItems.map(([label, val, max]) => /*#__PURE__*/React.createElement("div", {
    key: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-xs mb-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "mono text-ink"
  }, val, "/", max)), /*#__PURE__*/React.createElement(ProgressBar, {
    value: val,
    max: max,
    color: val / max > 0.8 ? '#F2495C' : val / max > 0.5 ? '#F0B23D' : '#34C77B'
  })))), /*#__PURE__*/React.createElement("button", {
    onClick: () => setRiskOpen(v => !v),
    className: "text-xs text-cyan mt-5 flex items-center gap-1"
  }, "How is this calculated? ", /*#__PURE__*/React.createElement(Icon, {
    path: riskOpen ? ICONS.chevDown : ICONS.chevRight,
    className: "w-3.5 h-3.5"
  })), riskOpen && /*#__PURE__*/React.createElement("div", {
    className: "mt-3 p-4 rounded-lg bg-panel2 border border-line text-xs text-mute leading-relaxed fade-up"
  }, "Each factor is weighted by potential impact: safety risk and recurrence carry the most weight, followed by how densely reports cluster, how long the issue has persisted, and the number of people likely affected. Visual damage severity and proximity to sensitive locations (schools, hospitals) add a smaller adjustment on top.")), tab === 'plan' && /*#__PURE__*/React.createElement(Panel, {
    className: "p-5 sm:p-6 fade-up"
  }, !plan && !genLoading && /*#__PURE__*/React.createElement("div", {
    className: "text-center py-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-12 h-12 mx-auto mb-4 rounded-full bg-cyan/10 text-cyan flex items-center justify-center"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.bolt,
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-mute mb-5"
  }, "Generate an AI-recommended response plan for this incident."), /*#__PURE__*/React.createElement(Btn, {
    onClick: generatePlan
  }, "Generate Action Plan")), genLoading && /*#__PURE__*/React.createElement("div", {
    className: "text-center py-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 mx-auto mb-4 rounded-full border-2 border-cyan/20 border-t-cyan animate-spin"
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-mute"
  }, "Synthesizing recommended response...")), plan && !genLoading && /*#__PURE__*/React.createElement("div", {
    className: "fade-up"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-4"
  }, "Recommended Response"), /*#__PURE__*/React.createElement("ol", {
    className: "space-y-2.5 mb-6"
  }, plan.steps.map((s, i) => /*#__PURE__*/React.createElement("li", {
    key: s,
    className: "flex items-start gap-3 text-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-5 h-5 rounded-full bg-cyan/10 text-cyan text-[11px] mono flex items-center justify-center shrink-0 mt-0.5"
  }, i + 1), s))), /*#__PURE__*/React.createElement("div", {
    className: "grid sm:grid-cols-3 gap-4 mb-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] mono uppercase text-mute2 mb-1"
  }, "Priority"), /*#__PURE__*/React.createElement(Badge, {
    severity: plan.priority
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] mono uppercase text-mute2 mb-1"
  }, "Department"), /*#__PURE__*/React.createElement("div", {
    className: "text-sm"
  }, plan.department)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] mono uppercase text-mute2 mb-1"
  }, "Response Window"), /*#__PURE__*/React.createElement("div", {
    className: "text-sm mono text-cyan"
  }, plan.window))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2.5"
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: assignTeam
  }, "Assign Team"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    onClick: () => setToast('Action plan exported.')
  }, "Export Action Plan"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    onClick: markVerified
  }, "Mark as Verified")))));
}
