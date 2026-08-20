/* =========================================================================
   SIGNATURE MARK — pulse waveform intersecting a location pin
   ========================================================================= */
function Mark({
  size = 28
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 40 40",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 3C12.3 3 6 9.3 6 17c0 10.5 14 20 14 20s14-9.5 14-20c0-7.7-6.3-14-14-14z",
    stroke: "#4CD3E8",
    strokeWidth: "1.6",
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 20h6l2.5 7 4-14 3.5 10 2-4h13.5",
    stroke: "#4CD3E8",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "pulse-path"
  }));
}
function Logo({
  withText = true,
  size = 'text-lg'
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(Mark, {
    size: 26
  }), withText && /*#__PURE__*/React.createElement("span", {
    className: `display font-semibold ${size} tracking-tight`
  }, "CivicPulse"));
}
