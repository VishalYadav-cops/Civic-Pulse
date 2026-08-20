/* =========================================================================
   TOP NOTIFICATION BELL
   ========================================================================= */
function NotifBell() {
  const {
    state,
    dispatch
  } = useStore();
  const [open, setOpen] = useState(false);
  const unread = state.notifications.filter(n => !n.read).length;
  const iconFor = type => type === 'critical' ? {
    i: ICONS.alert,
    c: '#F2495C'
  } : type === 'warning' ? {
    i: ICONS.clock,
    c: '#F0B23D'
  } : {
    i: ICONS.check,
    c: '#4CD3E8'
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "relative"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setOpen(o => !o);
      if (!open) dispatch({
        type: 'READ_ALL_NOTIFICATIONS'
      });
    },
    className: "relative w-9 h-9 rounded-lg border border-line2 flex items-center justify-center hover:bg-panel2 text-mute hover:text-ink"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.bell,
    className: "w-4 h-4"
  }), unread > 0 && /*#__PURE__*/React.createElement("span", {
    className: "absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red text-[9px] mono flex items-center justify-center text-white"
  }, unread)), open && /*#__PURE__*/React.createElement("div", {
    className: "absolute right-0 mt-2 w-80 bg-panel border border-line rounded-xl shadow-2xl z-50 fade-up overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-4 py-3 border-b border-line text-xs mono text-mute uppercase tracking-wider"
  }, "Notifications"), /*#__PURE__*/React.createElement("div", {
    className: "max-h-80 overflow-y-auto no-scrollbar"
  }, state.notifications.map(n => {
    const ic = iconFor(n.type);
    return /*#__PURE__*/React.createElement("div", {
      key: n.id,
      className: "px-4 py-3 border-b border-line/60 flex gap-3 hover:bg-panel2/50"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-7 h-7 rounded-md flex items-center justify-center shrink-0",
      style: {
        background: ic.c + '18',
        color: ic.c
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      path: ic.i,
      className: "w-3.5 h-3.5"
    })), /*#__PURE__*/React.createElement("div", {
      className: "min-w-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-sm text-ink leading-snug"
    }, n.text), /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] text-mute2 mono mt-0.5"
    }, n.time)));
  }))));
}
