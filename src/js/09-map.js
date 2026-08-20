/* =========================================================================
   MOCK MAP — stylized SVG city grid with incident markers
   ========================================================================= */
function CityMap({
  incidents,
  onSelect,
  selectedId,
  height = 420,
  showLabels = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "relative w-full rounded-lg overflow-hidden border border-line bg-[#0B0F16]",
    style: {
      height
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none",
    className: "absolute inset-0 w-full h-full"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
    id: "grid",
    width: "6.25",
    height: "6.25",
    patternUnits: "userSpaceOnUse"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 6.25 0 L 0 0 0 6.25",
    fill: "none",
    stroke: "#151C28",
    strokeWidth: "0.25"
  })), /*#__PURE__*/React.createElement("radialGradient", {
    id: "mapglow",
    cx: "50%",
    cy: "40%",
    r: "70%"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "#12181F"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "#090C11"
  }))), /*#__PURE__*/React.createElement("rect", {
    width: "100",
    height: "100",
    fill: "url(#mapglow)"
  }), /*#__PURE__*/React.createElement("rect", {
    width: "100",
    height: "100",
    fill: "url(#grid)"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M-5 78 Q 20 68 35 74 T 65 70 T 105 62",
    stroke: "#16324A",
    strokeWidth: "3.5",
    fill: "none",
    opacity: "0.7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0 40 H100 M50 0 V100 M0 60 H100 M25 0 V100 M75 0 V100",
    stroke: "#1B2331",
    strokeWidth: "0.4",
    fill: "none"
  }), incidents.map(inc => {
    const m = SEVERITY_META[inc.severity] || SEVERITY_META.Moderate;
    const isSel = selectedId === inc.id;
    return /*#__PURE__*/React.createElement("g", {
      key: inc.id,
      transform: `translate(${inc.x} ${inc.y})`,
      onClick: () => onSelect && onSelect(inc),
      style: {
        cursor: onSelect ? 'pointer' : 'default'
      }
    }, (inc.severity === 'Critical' || inc.severity === 'Emerging') && /*#__PURE__*/React.createElement("circle", {
      r: "3",
      fill: "none",
      stroke: m.color,
      strokeWidth: "0.4",
      opacity: "0.6",
      className: "ping-ring",
      style: {
        transformOrigin: `${inc.x}px ${inc.y}px`
      }
    }), /*#__PURE__*/React.createElement("circle", {
      r: isSel ? 2.4 : 1.7,
      fill: m.color,
      stroke: "#090C11",
      strokeWidth: "0.5"
    }));
  })), showLabels && incidents.map(inc => {
    const m = SEVERITY_META[inc.severity] || SEVERITY_META.Moderate;
    return /*#__PURE__*/React.createElement("div", {
      key: inc.id,
      className: "absolute text-[9px] mono px-1 rounded pointer-events-none",
      style: {
        left: `${inc.x}%`,
        top: `${inc.y + 3}%`,
        color: m.color,
        transform: 'translate(-50%,0)'
      }
    }, inc.id);
  }));
}
