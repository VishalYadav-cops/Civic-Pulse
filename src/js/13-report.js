/* =========================================================================
   PAGE: CITIZEN REPORT FLOW
   ========================================================================= */
const REPORT_CATEGORIES = ['Road', 'Streetlight', 'Drainage', 'Garbage', 'Water', 'Traffic Signal', 'Public Facility', 'Other'];
function ReportPage() {
  const {
    dispatch
  } = useStore();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState(null);
  const [files, setFiles] = useState([]);
  const [desc, setDesc] = useState('');
  const [loc, setLoc] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [procLog, setProcLog] = useState([]);
  const [result, setResult] = useState(null);
  const PROC_STEPS = ['Uploading evidence...', 'Analyzing visual damage...', 'Understanding report...', 'Checking nearby incidents...', 'Comparing similar evidence...', 'Calculating risk...'];
  function onDrop(e) {
    e.preventDefault();
    const f = Array.from(e.dataTransfer.files).map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
      type: file.type
    }));
    setFiles(prev => [...prev, ...f]);
  }
  function onPick(e) {
    const f = Array.from(e.target.files).map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
      type: file.type
    }));
    setFiles(prev => [...prev, ...f]);
  }
  async function submitReport() {
    setStep(6);
    setProcessing(true);
    setProcLog([]);
    for (let i = 0; i < PROC_STEPS.length; i++) {
      await delay(550);
      setProcLog(prev => [...prev, PROC_STEPS[i]]);
    }
    const analysis = await MockAI.analyzeReport({
      category
    });
    setResult(analysis);
    setProcessing(false);
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: Date.now(),
        text: `New signal analyzed — ${analysis.category} (${analysis.duplicate ? 'matched to ' + analysis.relatedIncident : 'new incident'})`,
        time: 'just now',
        type: 'info',
        read: false
      }
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen bg-base text-ink"
  }, /*#__PURE__*/React.createElement("header", {
    className: "max-w-3xl mx-auto px-6 py-6 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "/"
  }, /*#__PURE__*/React.createElement(Logo, {
    size: "text-base"
  })), /*#__PURE__*/React.createElement(Link, {
    to: "/command-center",
    className: "text-xs text-mute hover:text-ink flex items-center gap-1"
  }, "Command Center ", /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-3.5 h-3.5"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "max-w-3xl mx-auto px-6 pb-24"
  }, step <= 5 && /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 mb-8"
  }, [1, 2, 3, 4, 5].map(s => /*#__PURE__*/React.createElement("div", {
    key: s,
    className: `h-1 flex-1 rounded-full transition-colors ${s <= step ? 'bg-cyan' : 'bg-line'}`
  }))), step === 1 && /*#__PURE__*/React.createElement("div", {
    className: "fade-up"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold mb-1.5"
  }, "What did you notice?"), /*#__PURE__*/React.createElement("p", {
    className: "text-mute text-sm mb-7"
  }, "Pick the category that best matches the issue."), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3"
  }, REPORT_CATEGORIES.map(c => {
    const m = CATEGORY_META[c];
    const sel = category === c;
    return /*#__PURE__*/React.createElement("button", {
      key: c,
      onClick: () => setCategory(c),
      className: `flex flex-col items-center gap-2.5 py-6 rounded-xl border text-sm transition-all ${sel ? 'border-cyan bg-cyan/10 text-cyan' : 'border-line bg-panel text-mute hover:border-line2 hover:text-ink'}`
    }, /*#__PURE__*/React.createElement(Icon, {
      path: m.icon,
      className: "w-5 h-5"
    }), c);
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end mt-8"
  }, /*#__PURE__*/React.createElement(Btn, {
    disabled: !category,
    onClick: () => setStep(2)
  }, "Continue ", /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-4 h-4"
  })))), step === 2 && /*#__PURE__*/React.createElement("div", {
    className: "fade-up"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold mb-1.5"
  }, "Add evidence"), /*#__PURE__*/React.createElement("p", {
    className: "text-mute text-sm mb-7"
  }, "Photos or a short video help our AI verify the issue faster."), /*#__PURE__*/React.createElement("div", {
    onDragOver: e => e.preventDefault(),
    onDrop: onDrop,
    className: "border-2 border-dashed border-line2 rounded-xl py-14 flex flex-col items-center justify-center text-center hover:border-cyan/40 transition-colors"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-12 h-12 rounded-full bg-cyan/10 text-cyan flex items-center justify-center mb-4"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.upload,
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-ink mb-1"
  }, "Drag and drop images or video"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2 mb-4"
  }, "or"), /*#__PURE__*/React.createElement("label", {
    className: "text-xs text-cyan border border-cyan/30 rounded-lg px-4 py-2 cursor-pointer hover:bg-cyan/10"
  }, "Browse files", /*#__PURE__*/React.createElement("input", {
    type: "file",
    multiple: true,
    accept: "image/*,video/*",
    className: "hidden",
    onChange: onPick
  }))), files.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 sm:grid-cols-4 gap-3 mt-5"
  }, files.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "relative rounded-lg overflow-hidden border border-line group aspect-square bg-panel2"
  }, f.type.startsWith('image') ? /*#__PURE__*/React.createElement("img", {
    src: f.url,
    className: "w-full h-full object-cover"
  }) : /*#__PURE__*/React.createElement("div", {
    className: "w-full h-full flex items-center justify-center text-mute"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.file,
    className: "w-6 h-6"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setFiles(files.filter((_, j) => j !== i)),
    className: "absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.x,
    className: "w-3 h-3"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between mt-8"
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "ghost",
    onClick: () => setStep(1)
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevLeft,
    className: "w-4 h-4"
  }), " Back"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setStep(3)
  }, "Continue ", /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-4 h-4"
  })))), step === 3 && /*#__PURE__*/React.createElement("div", {
    className: "fade-up"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold mb-1.5"
  }, "Describe the issue"), /*#__PURE__*/React.createElement("p", {
    className: "text-mute text-sm mb-7"
  }, "A short description helps our AI understand context evidence alone can't capture."), /*#__PURE__*/React.createElement("textarea", {
    value: desc,
    onChange: e => setDesc(e.target.value),
    rows: 6,
    placeholder: "Large potholes near the school gate. Water accumulates here after rainfall.",
    className: "w-full bg-panel border border-line rounded-xl px-4 py-3.5 text-sm text-ink placeholder-mute2 focus:outline-none focus:border-cyan/50 resize-none"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between mt-8"
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "ghost",
    onClick: () => setStep(2)
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevLeft,
    className: "w-4 h-4"
  }), " Back"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setStep(4)
  }, "Continue ", /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-4 h-4"
  })))), step === 4 && /*#__PURE__*/React.createElement("div", {
    className: "fade-up"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold mb-1.5"
  }, "Location"), /*#__PURE__*/React.createElement("p", {
    className: "text-mute text-sm mb-7"
  }, "Tap the map to drop a pin at the issue location."), /*#__PURE__*/React.createElement("div", {
    className: "cursor-crosshair",
    onClick: e => {
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width * 100;
      const py = (e.clientY - rect.top) / rect.height * 100;
      setLoc({
        x: px,
        y: py,
        lat: (26.2183 + (50 - py) * 0.001).toFixed(5),
        lng: (78.1828 + (px - 50) * 0.001).toFixed(5)
      });
    }
  }, /*#__PURE__*/React.createElement(CityMap, {
    incidents: loc ? [{
      id: 'pin',
      x: loc.x,
      y: loc.y,
      severity: 'Moderate'
    }] : [],
    height: 300
  })), loc ? /*#__PURE__*/React.createElement(Panel, {
    className: "mt-4 p-4 grid grid-cols-3 gap-3 text-center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] mono text-mute2 uppercase"
  }, "Latitude"), /*#__PURE__*/React.createElement("div", {
    className: "mono text-sm mt-1"
  }, loc.lat)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] mono text-mute2 uppercase"
  }, "Longitude"), /*#__PURE__*/React.createElement("div", {
    className: "mono text-sm mt-1"
  }, loc.lng)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] mono text-mute2 uppercase"
  }, "Nearby Landmark"), /*#__PURE__*/React.createElement("div", {
    className: "text-sm mt-1"
  }, "Jhansi Rd Junction"))) : /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-mute2 mt-3"
  }, "No location selected yet — tap the map above."), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between mt-8"
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "ghost",
    onClick: () => setStep(3)
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevLeft,
    className: "w-4 h-4"
  }), " Back"), /*#__PURE__*/React.createElement(Btn, {
    disabled: !loc,
    onClick: () => setStep(5)
  }, "Continue ", /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-4 h-4"
  })))), step === 5 && /*#__PURE__*/React.createElement("div", {
    className: "fade-up"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display text-2xl font-semibold mb-1.5"
  }, "Review & submit"), /*#__PURE__*/React.createElement("p", {
    className: "text-mute text-sm mb-7"
  }, "Confirm the details before CivicPulse's AI analyzes your report."), /*#__PURE__*/React.createElement(Panel, {
    className: "p-5 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Category"), /*#__PURE__*/React.createElement(CategoryTag, {
    category: category
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Evidence"), /*#__PURE__*/React.createElement("span", null, files.length, " file(s)")), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Description"), /*#__PURE__*/React.createElement("span", {
    className: "text-right max-w-xs truncate"
  }, desc || '—')), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, "Location"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, loc ? `${loc.lat}, ${loc.lng}` : '—'))), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between mt-8"
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "ghost",
    onClick: () => setStep(4)
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevLeft,
    className: "w-4 h-4"
  }), " Back"), /*#__PURE__*/React.createElement(Btn, {
    onClick: submitReport
  }, "Submit Report ", /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.send,
    className: "w-4 h-4"
  })))), step === 6 && /*#__PURE__*/React.createElement("div", {
    className: "fade-up max-w-lg mx-auto pt-4"
  }, processing ? /*#__PURE__*/React.createElement(Panel, {
    className: "p-8 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-14 h-14 mx-auto mb-6 relative"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 rounded-full border-2 border-cyan/20"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 rounded-full border-2 border-t-cyan animate-spin"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 flex items-center justify-center"
  }, /*#__PURE__*/React.createElement(Mark, {
    size: 22
  }))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5 text-left max-w-xs mx-auto"
  }, PROC_STEPS.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s,
    className: `flex items-center gap-2.5 text-sm transition-opacity ${procLog.includes(s) ? 'opacity-100' : 'opacity-25'}`
  }, procLog.includes(s) ? /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.check,
    className: "w-3.5 h-3.5 text-green shrink-0"
  }) : /*#__PURE__*/React.createElement("span", {
    className: "w-3.5 h-3.5 rounded-full border border-line2 shrink-0"
  }), /*#__PURE__*/React.createElement("span", {
    className: procLog.includes(s) ? 'text-ink' : 'text-mute'
  }, s))))) : result && /*#__PURE__*/React.createElement("div", {
    className: "fade-up"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5 mb-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 rounded-full bg-green/10 text-green flex items-center justify-center"
  }, /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.check,
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "display font-semibold text-lg"
  }, "AI Analysis Complete"), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-mute2 mono uppercase"
  }, "Demo Data"))), /*#__PURE__*/React.createElement(Panel, {
    className: "divide-y divide-line"
  }, [['Category', result.category], ['Issue', result.issue], ['Visual confidence', `${result.visualConfidence}%`], ['Safety risk', result.safetyRisk], ['Potential duplicate', result.duplicate ? 'Yes' : 'No'], result.duplicate && ['Related incident', result.relatedIncident], result.duplicate && ['Similarity', `${result.similarity}%`]].filter(Boolean).map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    className: "flex justify-between px-5 py-3.5 text-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-mute"
  }, k), /*#__PURE__*/React.createElement("span", {
    className: "text-ink font-medium"
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-3 mt-6"
  }, /*#__PURE__*/React.createElement(Link, {
    to: result.duplicate ? `/incidents/${result.relatedIncident}` : '/command-center',
    className: "flex-1"
  }, /*#__PURE__*/React.createElement(Btn, {
    className: "w-full"
  }, "View Incident ", /*#__PURE__*/React.createElement(Icon, {
    path: ICONS.chevRight,
    className: "w-4 h-4"
  }))), /*#__PURE__*/React.createElement(Link, {
    to: "/report",
    onClick: () => {
      setStep(1);
      setCategory(null);
      setFiles([]);
      setDesc('');
      setLoc(null);
      setResult(null);
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary"
  }, "New Report")))))));
}
