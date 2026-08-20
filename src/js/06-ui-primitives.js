/* =========================================================================
   SHARED UI PRIMITIVES
   ========================================================================= */
function Badge({
  severity,
  size = 'sm'
}) {
  const m = SEVERITY_META[severity] || SEVERITY_META.Moderate;
  const pad = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs';
  return /*#__PURE__*/React.createElement("span", {
    className: `inline-flex items-center gap-1.5 rounded-full border ${pad} font-mono font-medium tracking-wide uppercase`,
    style: {
      borderColor: m.color + '55',
      color: m.color,
      background: m.color + '14'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-1.5 h-1.5 rounded-full",
    style: {
      background: m.color
    }
  }), m.label);
}
function CategoryTag({
  category
}) {
  const m = CATEGORY_META[category] || CATEGORY_META.Other;
  return /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center gap-1.5 text-xs text-mute"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: m.icon,
    className: "w-3.5 h-3.5",
    strokeWidth: 1.8
  }), category);
}
function Panel({
  children,
  className = '',
  ...props
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `bg-panel border border-line rounded-xl ${className}`,
    ...props
  }, children);
}
function Btn({
  children,
  variant = 'primary',
  className = '',
  ...props
}) {
  const base = "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium px-4 py-2.5 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-cyan text-base hover:brightness-110 shadow-glow-cyan",
    secondary: "bg-panel2 text-ink border border-line2 hover:border-mute2",
    ghost: "text-mute hover:text-ink hover:bg-panel2",
    danger: "bg-red/10 text-red border border-red/30 hover:bg-red/20"
  };
  return /*#__PURE__*/React.createElement("button", {
    className: `${base} ${variants[variant]} ${className}`,
    ...props
  }, children);
}
function AnimatedCounter({
  value,
  duration = 900,
  className = ''
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    let start = null;
    const from = 0,
      to = value;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (p < 1) ref.current = requestAnimationFrame(step);
    }
    ref.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(ref.current);
  }, [value]);
  return /*#__PURE__*/React.createElement("span", {
    className: `mono count-tick ${className}`
  }, display);
}
