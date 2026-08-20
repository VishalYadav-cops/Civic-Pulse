/* =========================================================================
   PAGE: FIELD OPERATIONS
   ========================================================================= */
const STATUS_FLOW = ['Detected', 'Verified', 'Assigned', 'In Progress', 'Resolved'];
function FieldOpsPage() {
  const {
    state,
    dispatch
  } = useStore();
  const [confirmId, setConfirmId] = useState(null);
  const assigned = state.incidents.filter(i => i.team);
  function advance(id) {
    const inc = state.incidents.find(i => i.id === id);
    const currentIdx = inc.status === 'Resolved' ? 4 : inc.fieldStatus ? STATUS_FLOW.indexOf(inc.fieldStatus) : 2;
    const next = STATUS_FLOW[Math.min(currentIdx + 1, STATUS_FLOW.length - 1)];
    if (next === 'Resolved') {
      setConfirmId(id);
      return;
    }
    dispatch({
      type: 'UPDATE_INCIDENT',
      id,
      payload: {
        fieldStatus: next
      }
    });
  }
  function confirmResolve(id) {
    dispatch({
      type: 'UPDATE_INCIDENT',
      id,
      payload: {
        fieldStatus: 'Resolved',
        status: 'Resolved'
      }
    });
    setConfirmId(null);
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 sm:px-6 py-6 max-w-[1400px] mx-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-6"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold"
  }, "Field Operations"), /*#__PURE__*/React.createElement(NotifBell, null)), confirmId && /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4"
  }, /*#__PURE__*/React.createElement(Panel, {
    className: "w-full max-w-sm p-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-2"
  }, "Confirm resolution"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute mb-5"
  }, "Mark ", confirmId, " as resolved? Resolution evidence should be uploaded before confirming in production."), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2.5"
  }, /*#__PURE__*/React.createElement(Btn, {
    className: "flex-1",
    onClick: () => confirmResolve(confirmId)
  }, "Confirm"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "flex-1",
    onClick: () => setConfirmId(null)
  }, "Cancel")))), /*#__PURE__*/React.createElement("div", {
    className: "mb-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-3"
  }, "Assigned Incidents"), assigned.length === 0 && /*#__PURE__*/React.createElement(Panel, {
    className: "p-8 text-center text-sm text-mute2"
  }, "No incidents assigned yet. Assign a team from an incident's detail page."), /*#__PURE__*/React.createElement("div", {
    className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
  }, assigned.map(inc => {
    const fs = inc.fieldStatus || (inc.status === 'Resolved' ? 'Resolved' : 'Assigned');
    return /*#__PURE__*/React.createElement(Panel, {
      key: inc.id,
      className: "p-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono text-xs text-cyan"
    }, inc.id), /*#__PURE__*/React.createElement(Badge, {
      severity: inc.severity
    })), /*#__PURE__*/React.createElement("div", {
      className: "text-sm font-medium mb-2 line-clamp-1"
    }, inc.title), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-mute space-y-1 mb-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between"
    }, /*#__PURE__*/React.createElement("span", null, "Team"), /*#__PURE__*/React.createElement("span", {
      className: "text-ink"
    }, inc.team)), /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between"
    }, /*#__PURE__*/React.createElement("span", null, "SLA"), /*#__PURE__*/React.createElement("span", {
      className: "mono text-ink"
    }, inc.sla)), /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between"
    }, /*#__PURE__*/React.createElement("span", null, "Status"), /*#__PURE__*/React.createElement("span", {
      className: fs === 'Resolved' ? 'text-green' : 'text-amber'
    }, fs))), /*#__PURE__*/React.createElement("div", {
      className: "flex gap-2"
    }, /*#__PURE__*/React.createElement(Btn, {
      variant: "secondary",
      className: "!text-xs !py-1.5 flex-1",
      onClick: () => setToastNav(inc.id)
    }, "Navigate"), /*#__PURE__*/React.createElement(Btn, {
      variant: "secondary",
      className: "!text-xs !py-1.5 flex-1",
      onClick: () => advance(inc.id),
      disabled: fs === 'Resolved'
    }, fs === 'Resolved' ? 'Done' : 'Advance')));
  }))), /*#__PURE__*/React.createElement(FieldWorkerView, {
    incidents: assigned,
    onAdvance: advance
  }));
}
function setToastNav() {/* no-op placeholder for navigate action in demo */}
function FieldWorkerView({
  incidents,
  onAdvance
}) {
  const target = incidents.find(i => i.status !== 'Resolved') || incidents[0];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium display mb-3"
  }, "Field Worker View"), /*#__PURE__*/React.createElement(Panel, {
    className: "p-5 max-w-sm mx-auto sm:mx-0"
  }, target ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "mono text-xs text-cyan mb-1"
  }, target.id), /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-medium mb-4"
  }, target.title), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5 mb-6 flex-wrap"
  }, STATUS_FLOW.map((s, i) => {
    const curIdx = STATUS_FLOW.indexOf(target.fieldStatus || 'Assigned');
    const done = i <= curIdx;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: s
    }, /*#__PURE__*/React.createElement("span", {
      className: `text-[10px] mono px-2 py-1 rounded ${done ? 'text-cyan bg-cyan/10' : 'text-mute2 bg-panel2'}`
    }, s), i < STATUS_FLOW.length - 1 && /*#__PURE__*/React.createElement("span", {
      className: "text-mute2 text-xs"
    }, "→"));
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "!py-3"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.navigate,
    className: "w-4 h-4"
  }), " Navigate"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "!py-3"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.check,
    className: "w-4 h-4"
  }), " Verify Incident"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    className: "!py-3"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.camera,
    className: "w-4 h-4"
  }), " Upload Evidence"), /*#__PURE__*/React.createElement(Btn, {
    className: "!py-3",
    onClick: () => onAdvance(target.id)
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.refresh,
    className: "w-4 h-4"
  }), " Update Status"))) : /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-mute2"
  }, "No active field assignments.")));
}
