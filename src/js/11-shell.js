/* =========================================================================
   APP SHELL — sidebar + header for internal product pages
   ========================================================================= */
const NAV_ITEMS = [{
  to: '/command-center',
  label: 'Command Center',
  icon: ICONS.grid
}, {
  to: '/incidents',
  label: 'Incidents',
  icon: ICONS.layers
}, {
  to: '/field-operations',
  label: 'Field Operations',
  icon: ICONS.truck
}, {
  to: '/risk-map',
  label: 'Risk Map',
  icon: ICONS.target
}, {
  to: '/analytics',
  label: 'Analytics',
  icon: ICONS.chart
}, {
  to: '/settings',
  label: 'Settings',
  icon: ICONS.settings
}];
function Shell({
  children,
  route
}) {
  const [mobileNav, setMobileNav] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen bg-base text-ink flex"
  }, /*#__PURE__*/React.createElement("aside", {
    className: "hidden lg:flex flex-col w-60 shrink-0 border-r border-line bg-panel/60 sticky top-0 h-screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-5 py-5 border-b border-line"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/"
  }, /*#__PURE__*/React.createElement(Logo, null))), /*#__PURE__*/React.createElement("nav", {
    className: "flex-1 py-4 px-3 space-y-1"
  }, NAV_ITEMS.map(item => {
    const active = route.startsWith(item.to);
    return /*#__PURE__*/React.createElement(Link, {
      key: item.to,
      to: item.to,
      className: `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? 'bg-cyan/10 text-cyan border border-cyan/25' : 'text-mute hover:text-ink hover:bg-panel2 border border-transparent'}`
    }, /*#__PURE__*/React.createElement(Icon, {
      path: item.icon,
      className: "w-4 h-4"
    }), item.label);
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-4 border-t border-line"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5 px-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-8 h-8 rounded-full bg-panel2 border border-line2 flex items-center justify-center text-xs mono text-cyan"
  }, "AO"), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-ink truncate"
  }, "Admin Operator"), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-mute2 mono"
  }, "Gwalior Cell"))))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lg:hidden flex items-center justify-between px-4 py-3 border-b border-line bg-panel/60 sticky top-0 z-40"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/"
  }, /*#__PURE__*/React.createElement(Logo, {
    size: "text-base"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setMobileNav(v => !v),
    className: "w-9 h-9 flex items-center justify-center border border-line2 rounded-lg text-mute"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: mobileNav ? ICONS.x : ICONS.dots,
    className: "w-4 h-4"
  }))), mobileNav && /*#__PURE__*/React.createElement("div", {
    className: "lg:hidden border-b border-line bg-panel px-3 py-3 grid grid-cols-2 gap-2 fade-up"
  }, NAV_ITEMS.map(item => /*#__PURE__*/React.createElement(Link, {
    key: item.to,
    to: item.to,
    onClick: () => setMobileNav(false),
    className: `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm border ${route.startsWith(item.to) ? 'border-cyan/30 text-cyan bg-cyan/10' : 'border-line2 text-mute'}`
  }, /*#__PURE__*/React.createElement(Icon, {
    path: item.icon,
    className: "w-4 h-4"
  }), item.label))), children));
}
