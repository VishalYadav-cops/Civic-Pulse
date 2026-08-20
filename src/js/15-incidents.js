/* =========================================================================
   PAGE: INCIDENTS LIST (searchable table)
   ========================================================================= */
function IncidentsPage() {
  const {
    state
  } = useStore();
  const [q, setQ] = useState('');
  const [sev, setSev] = useState('All');
  const [cat, setCat] = useState('All');
  const [status, setStatus] = useState('All');
  const [sortKey, setSortKey] = useState('reports');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const perPage = 6;
  let rows = state.incidents.filter(i => {
    const matchesQ = !q || i.title.toLowerCase().includes(q.toLowerCase()) || i.id.toLowerCase().includes(q.toLowerCase());
    const matchesSev = sev === 'All' || i.severity === sev;
    const matchesCat = cat === 'All' || i.category === cat;
    const matchesStatus = status === 'All' || i.status === status;
    return matchesQ && matchesSev && matchesCat && matchesStatus;
  });
  rows = rows.sort((a, b) => {
    const dir = sortDir === 'asc' ? 1 : -1;
    if (typeof a[sortKey] === 'number') return (a[sortKey] - b[sortKey]) * dir;
    return String(a[sortKey]).localeCompare(String(b[sortKey])) * dir;
  });
  const totalPages = Math.max(1, Math.ceil(rows.length / perPage));
  const pageRows = rows.slice((page - 1) * perPage, page * perPage);
  function toggleSort(k) {
    if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc');else {
      setSortKey(k);
      setSortDir('desc');
    }
  }
  const cols = [['id', 'Incident'], ['category', 'Category'], ['title', 'Location'], ['reports', 'Reports'], ['severity', 'Severity'], ['confidence', 'Confidence'], ['status', 'Status'], ['lastDetected', 'Updated']];
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 sm:px-6 py-6 max-w-[1600px] mx-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold"
  }, "Incidents"), /*#__PURE__*/React.createElement(NotifBell, null)), /*#__PURE__*/React.createElement(Panel, {
    className: "p-4 mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-3 items-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative flex-1 min-w-[200px]"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.search,
    className: "w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-mute2"
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => {
      setQ(e.target.value);
      setPage(1);
    },
    placeholder: "Search incident ID or location...",
    className: "w-full bg-panel2 border border-line rounded-lg pl-8 pr-3 py-2 text-sm focus:outline-none focus:border-cyan/40"
  })), /*#__PURE__*/React.createElement("select", {
    value: sev,
    onChange: e => {
      setSev(e.target.value);
      setPage(1);
    },
    className: "bg-panel2 border border-line rounded-lg px-3 py-2 text-xs text-mute"
  }, /*#__PURE__*/React.createElement("option", null, "All"), Object.keys(SEVERITY_META).map(s => /*#__PURE__*/React.createElement("option", {
    key: s
  }, s))), /*#__PURE__*/React.createElement("select", {
    value: cat,
    onChange: e => {
      setCat(e.target.value);
      setPage(1);
    },
    className: "bg-panel2 border border-line rounded-lg px-3 py-2 text-xs text-mute"
  }, /*#__PURE__*/React.createElement("option", null, "All"), Object.keys(CATEGORY_META).map(s => /*#__PURE__*/React.createElement("option", {
    key: s
  }, s))), /*#__PURE__*/React.createElement("select", {
    value: status,
    onChange: e => {
      setStatus(e.target.value);
      setPage(1);
    },
    className: "bg-panel2 border border-line rounded-lg px-3 py-2 text-xs text-mute"
  }, /*#__PURE__*/React.createElement("option", null, "All"), /*#__PURE__*/React.createElement("option", null, "Active"), /*#__PURE__*/React.createElement("option", null, "Resolved")))), /*#__PURE__*/React.createElement(Panel, {
    className: "overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-sm min-w-[820px]"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    className: "border-b border-line text-left"
  }, cols.map(([k, label]) => /*#__PURE__*/React.createElement("th", {
    key: k,
    onClick: () => toggleSort(k),
    className: "px-4 py-3 text-[11px] mono uppercase tracking-wider text-mute cursor-pointer select-none whitespace-nowrap"
  }, label, " ", sortKey === k && (sortDir === 'asc' ? '↑' : '↓'))))), /*#__PURE__*/React.createElement("tbody", null, pageRows.map(i => /*#__PURE__*/React.createElement("tr", {
    key: i.id,
    className: "border-b border-line/60 hover:bg-panel2/50"
  }, /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-3 mono text-cyan"
  }, /*#__PURE__*/React.createElement(Link, {
    to: `/incidents/${i.id}`
  }, i.id)), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-3"
  }, /*#__PURE__*/React.createElement(CategoryTag, {
    category: i.category
  })), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-3 max-w-[220px] truncate"
  }, i.title), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-3 mono"
  }, i.reports), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-3"
  }, /*#__PURE__*/React.createElement(Badge, {
    severity: i.severity
  })), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-3 mono"
  }, i.confidence, "%"), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: `text-xs ${i.status === 'Active' ? 'text-amber' : 'text-green'}`
  }, i.status)), /*#__PURE__*/React.createElement("td", {
    className: "px-4 py-3 text-xs text-mute mono"
  }, i.lastDetected))), pageRows.length === 0 && /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 8,
    className: "px-4 py-10 text-center text-sm text-mute2"
  }, "No incidents match your filters."))))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mt-4 text-xs text-mute"
  }, /*#__PURE__*/React.createElement("span", null, "Page ", page, " of ", totalPages, " · ", rows.length, " incidents"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    disabled: page <= 1,
    onClick: () => setPage(p => p - 1),
    className: "px-2.5 py-1.5 border border-line2 rounded-md disabled:opacity-30"
  }, "Prev"), /*#__PURE__*/React.createElement("button", {
    disabled: page >= totalPages,
    onClick: () => setPage(p => p + 1),
    className: "px-2.5 py-1.5 border border-line2 rounded-md disabled:opacity-30"
  }, "Next"))));
}
