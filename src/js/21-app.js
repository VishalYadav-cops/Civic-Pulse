/* =========================================================================
   ROOT APP
   ========================================================================= */
function App() {
  const route = useHashRoute();
  let page = null;
  if (route === '/') page = /*#__PURE__*/React.createElement(LandingPage, null);else if (route.startsWith('/report')) page = /*#__PURE__*/React.createElement(ReportPage, null);else if (route.startsWith('/incidents/')) page = /*#__PURE__*/React.createElement(Shell, {
    route: route
  }, /*#__PURE__*/React.createElement(IncidentDetailPage, {
    id: route.split('/')[2]
  }));else if (route.startsWith('/incidents')) page = /*#__PURE__*/React.createElement(Shell, {
    route: route
  }, /*#__PURE__*/React.createElement(IncidentsPage, null));else if (route.startsWith('/command-center')) page = /*#__PURE__*/React.createElement(Shell, {
    route: route
  }, /*#__PURE__*/React.createElement(CommandCenterPage, null));else if (route.startsWith('/field-operations')) page = /*#__PURE__*/React.createElement(Shell, {
    route: route
  }, /*#__PURE__*/React.createElement(FieldOpsPage, null));else if (route.startsWith('/risk-map')) page = /*#__PURE__*/React.createElement(Shell, {
    route: route
  }, /*#__PURE__*/React.createElement(RiskMapPage, null));else if (route.startsWith('/analytics')) page = /*#__PURE__*/React.createElement(Shell, {
    route: route
  }, /*#__PURE__*/React.createElement(AnalyticsPage, null));else if (route.startsWith('/settings')) page = /*#__PURE__*/React.createElement(Shell, {
    route: route
  }, /*#__PURE__*/React.createElement(SettingsPage, null));else page = /*#__PURE__*/React.createElement(LandingPage, null);
  return /*#__PURE__*/React.createElement(StoreProvider, null, page);
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
