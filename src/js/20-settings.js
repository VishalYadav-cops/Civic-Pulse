function SettingsPage() {
  const [dark, setDark] = useState(true);
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 sm:px-6 py-6 max-w-[800px] mx-auto"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold mb-6"
  }, "Settings"), /*#__PURE__*/React.createElement(Panel, {
    className: "p-5 divide-y divide-line"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between py-3.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm"
  }, "Dark command-center theme"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-mute2 mt-0.5"
  }, "Optimized for high-density operations viewing.")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setDark(v => !v),
    className: `w-10 h-5.5 rounded-full relative transition-colors ${dark ? 'bg-cyan' : 'bg-line2'}`,
    style: {
      height: '22px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all",
    style: {
      left: dark ? '20px' : '2px'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between py-3.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm"
  }, "City"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-mute2 mt-0.5"
  }, "Active operations region.")), /*#__PURE__*/React.createElement("span", {
    className: "text-sm mono text-cyan"
  }, "Gwalior")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between py-3.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm"
  }, "Notification channel"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-mute2 mt-0.5"
  }, "Where critical alerts are delivered.")), /*#__PURE__*/React.createElement("span", {
    className: "text-sm text-mute"
  }, "In-app")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between py-3.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm"
  }, "Demo data mode"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-mute2 mt-0.5"
  }, "All incidents, signals and predictions in this prototype are demonstration data.")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] mono text-orange bg-orange/10 border border-orange/25 rounded-full px-2 py-0.5"
  }, "Enabled"))), !dark && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2 mt-3"
  }, "Light mode is not yet available in this prototype build."));
}
