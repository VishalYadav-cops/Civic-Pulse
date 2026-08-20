/* =========================================================================
   PAGE: COMMAND CENTER
   ========================================================================= */
function KPICard({
  label,
  value,
  suffix = '',
  accent = '#EEF1F6',
  icon
}) {
  return /*#__PURE__*/React.createElement(Panel, {
    className: "p-4 sm:p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] mono uppercase tracking-wider text-mute"
  }, label), icon && /*#__PURE__*/React.createElement(Icon, {
    path: icon,
    className: "w-3.5 h-3.5 text-mute2"
  })), /*#__PURE__*/React.createElement("div", {
    className: "display text-2xl sm:text-3xl font-semibold",
    style: {
      color: accent
    }
  }, /*#__PURE__*/React.createElement(AnimatedCounter, {
    value: value
  }), suffix));
}
function LiveSignalFeed() {
  const {
    state,
    dispatch
  } = useStore();
  function simulate() {
    const t = SIGNAL_TEMPLATES[Math.floor(Math.random() * SIGNAL_TEMPLATES.length)];
    const conf = 74 + Math.floor(Math.random() * 20);
    const sig = {
      id: Date.now(),
      ...t,
      time: 'just now',
      status: Math.random() > 0.5 ? 'New' : 'Matched',
      conf
    };
    dispatch({
      type: 'ADD_SIGNAL',
      payload: sig
    });
  }
  return /*#__PURE__*/React.createElement(Panel, {
    className: "flex flex-col h-full"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between px-5 py-4 border-b border-line"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-green"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-medium display"
  }, "Live Signals")), /*#__PURE__*/React.createElement("button", {
    onClick: simulate,
    className: "text-[11px] mono text-cyan border border-cyan/30 rounded-md px-2.5 py-1 hover:bg-cyan/10"
  }, "Simulate New Signal")), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 overflow-y-auto no-scrollbar max-h-[420px] divide-y divide-line/60"
  }, state.signals.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "px-5 py-8 text-center text-xs text-mute2"
  }, "No new signals yet. Try simulating one."), state.signals.map(s => {
    const m = CATEGORY_META[s.category];
    return /*#__PURE__*/React.createElement("div", {
      key: s.id,
      className: "px-5 py-3.5 slide-in"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start justify-between gap-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start gap-2.5 min-w-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5",
      style: {
        background: m.color + '18',
        color: m.color
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      path: m.icon,
      className: "w-3.5 h-3.5"
    })), /*#__PURE__*/React.createElement("div", {
      className: "min-w-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-sm text-ink leading-snug"
    }, s.text), /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] text-mute2 mono mt-0.5 truncate"
    }, s.loc))), /*#__PURE__*/React.createElement("span", {
      className: `text-[10px] mono px-1.5 py-0.5 rounded shrink-0 ${s.status === 'Matched' ? 'text-blue bg-blue/10' : 'text-cyan bg-cyan/10'}`
    }, s.status)), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between mt-2 pl-9.5 text-[10px] mono text-mute2"
    }, /*#__PURE__*/React.createElement("span", null, s.time), /*#__PURE__*/React.createElement("span", null, "AI confidence ", s.conf, "%")));
  })));
}
function IncidentPreviewCard({
  incident,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "absolute bottom-4 left-4 right-4 sm:left-4 sm:right-auto sm:w-80 z-20 fade-up"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "p-4 shadow-2xl"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start justify-between mb-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] mono text-mute2"
  }, incident.id), /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mt-0.5"
  }, incident.title)), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "text-mute hover:text-ink"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.x,
    className: "w-4 h-4"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mb-3"
  }, /*#__PURE__*/React.createElement(Badge, {
    severity: incident.severity
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-y-1.5 text-xs text-mute mb-4"
  }, /*#__PURE__*/React.createElement("span", null, incident.reports, " reports"), /*#__PURE__*/React.createElement("span", null, incident.images, " images"), /*#__PURE__*/React.createElement("span", null, incident.videos, " videos"), /*#__PURE__*/React.createElement("span", null, "AI confidence ", incident.confidence, "%"), /*#__PURE__*/React.createElement("span", {
    className: "col-span-2"
  }, "Affected zone ", incident.zone, "m")), /*#__PURE__*/React.createElement(Link, {
    to: `/incidents/${incident.id}`
  }, /*#__PURE__*/React.createElement(Btn, {
    className: "w-full !py-2 text-xs"
  }, "Open Incident ", /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-3.5 h-3.5"
  })))));
}
function DemoRunner({
  onDone
}) {
  const {
    dispatch,
    state
  } = useStore();
  const [logIdx, setLogIdx] = useState(-1);
  const steps = ['New citizen report arrives', 'AI analyzes image', 'Similar reports discovered', 'Incident cluster updates: 36 → 37 reports', 'Risk score recalculates', 'Incident becomes Critical', 'Admin notified', 'Action plan generated', 'Field team assigned'];
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (let i = 0; i < steps.length; i++) {
        if (cancelled) return;
        await delay(i === 0 ? 300 : 900);
        setLogIdx(i);
        if (i === 3) dispatch({
          type: 'BUMP_REPORTS',
          id: 'GW-042'
        });
        if (i === 5) dispatch({
          type: 'UPDATE_INCIDENT',
          id: 'GW-042',
          payload: {
            severity: 'Critical',
            confidence: 94
          }
        });
        if (i === 6) dispatch({
          type: 'ADD_NOTIFICATION',
          payload: {
            id: Date.now(),
            text: 'GW-042 escalated to Critical',
            time: 'just now',
            type: 'critical',
            read: false
          }
        });
        if (i === 8) dispatch({
          type: 'UPDATE_INCIDENT',
          id: 'GW-042',
          payload: {
            team: 'Road Maintenance Unit',
            sla: '48h',
            status: 'Active'
          }
        });
      }
      await delay(800);
      if (!cancelled) onDone();
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "w-full max-w-md p-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5 mb-5"
  }, /*#__PURE__*/React.createElement(Mark, {
    size: 22
  }), /*#__PURE__*/React.createElement("div", {
    className: "display font-semibold"
  }, "Live Demo Running")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5 max-h-96 overflow-y-auto no-scrollbar"
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s,
    className: `flex items-center gap-2.5 text-sm transition-opacity ${i <= logIdx ? 'opacity-100' : 'opacity-25'}`
  }, i < logIdx ? /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.check,
    className: "w-3.5 h-3.5 text-green shrink-0"
  }) : i === logIdx ? /*#__PURE__*/React.createElement("span", {
    className: "w-3.5 h-3.5 rounded-full border-2 border-cyan border-t-transparent animate-spin shrink-0"
  }) : /*#__PURE__*/React.createElement("span", {
    className: "w-3.5 h-3.5 rounded-full border border-line2 shrink-0"
  }), /*#__PURE__*/React.createElement("span", {
    className: i <= logIdx ? 'text-ink' : 'text-mute'
  }, s))))));
}
function CommandCenterPage() {
  const {
    state
  } = useStore();
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');
  const [demoRunning, setDemoRunning] = useState(false);
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const incidents = state.incidents;
  const active = incidents.filter(i => i.status === 'Active');
  const critical = incidents.filter(i => i.severity === 'Critical' && i.status === 'Active');
  const emerging = incidents.filter(i => i.severity === 'Emerging' && i.status === 'Active');
  const resolved = incidents.filter(i => i.status === 'Resolved');
  const filtered = filter === 'All' ? incidents : incidents.filter(i => i.severity === filter);
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 sm:px-6 py-6 max-w-[1600px] mx-auto"
  }, demoRunning && /*#__PURE__*/React.createElement(DemoRunner, {
    onDone: () => setDemoRunning(false)
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] mono uppercase tracking-widest text-mute mb-1"
  }, "CivicPulse"), /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold"
  }, "Command Center")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hidden sm:flex items-center gap-2 text-xs text-mute px-3 py-2 border border-line rounded-lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-1.5 h-1.5 rounded-full bg-green"
  }), " System Operational"), /*#__PURE__*/React.createElement("div", {
    className: "hidden md:flex items-center gap-1.5 text-xs text-mute px-3 py-2 border border-line rounded-lg mono"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.map,
    className: "w-3.5 h-3.5"
  }), " ", state.city), /*#__PURE__*/React.createElement("div", {
    className: "hidden md:block text-xs text-mute2 mono"
  }, now.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric'
  }), " · ", now.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit'
  })), /*#__PURE__*/React.createElement(NotifBell, null), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setDemoRunning(true),
    className: "!py-2 !px-3.5 text-xs"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.play,
    className: "w-3.5 h-3.5"
  }), " Run Live Demo"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-6"
  }, /*#__PURE__*/React.createElement(KPICard, {
    label: "Active Incidents",
    value: active.length,
    accent: "#EEF1F6",
    icon: ICONS.layers
  }), /*#__PURE__*/React.createElement(KPICard, {
    label: "Critical",
    value: critical.length,
    accent: "#F2495C",
    icon: ICONS.alert
  }), /*#__PURE__*/React.createElement(KPICard, {
    label: "Emerging",
    value: emerging.length,
    accent: "#FF8A4C",
    icon: ICONS.bolt
  }), /*#__PURE__*/React.createElement(KPICard, {
    label: "Resolved",
    value: resolved.length,
    accent: "#34C77B",
    icon: ICONS.check
  }), /*#__PURE__*/React.createElement(KPICard, {
    label: "Avg Response",
    value: 18,
    suffix: ".4h",
    accent: "#4CD3E8",
    icon: ICONS.clock
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid lg:grid-cols-3 gap-4 sm:gap-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-2"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "p-4 sm:p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-4 flex-wrap gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-medium display"
  }, "Infrastructure Map"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1.5 flex-wrap"
  }, ['All', 'Critical', 'Emerging', 'Moderate', 'Low'].map(f => /*#__PURE__*/React.createElement("button", {
    key: f,
    onClick: () => setFilter(f),
    className: `text-[11px] mono px-2.5 py-1 rounded-md border ${filter === f ? 'border-cyan/40 text-cyan bg-cyan/10' : 'border-line2 text-mute'}`
  }, f)))), /*#__PURE__*/React.createElement("div", {
    className: "relative"
  }, /*#__PURE__*/React.createElement(CityMap, {
    incidents: filtered,
    onSelect: setSelected,
    selectedId: selected?.id,
    height: 440
  }), selected && /*#__PURE__*/React.createElement(IncidentPreviewCard, {
    incident: selected,
    onClose: () => setSelected(null)
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-4 mt-3 flex-wrap text-[11px] mono text-mute"
  }, Object.entries(SEVERITY_META).map(([k, v]) => /*#__PURE__*/React.createElement("span", {
    key: k,
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full",
    style: {
      background: v.color
    }
  }), v.label))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(LiveSignalFeed, null))));
}
