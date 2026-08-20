/* =========================================================================
   TINY HASH ROUTER
   ========================================================================= */
function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash || '#/');
  useEffect(() => {
    const onChange = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash.replace(/^#/, '') || '/';
}
function navigate(path) {
  window.location.hash = path;
  window.scrollTo(0, 0);
}
function Link({
  to,
  className,
  children,
  onClick
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: `#${to}`,
    className: className,
    onClick: onClick
  }, children);
}
