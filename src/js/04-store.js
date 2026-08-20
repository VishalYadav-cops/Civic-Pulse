/* =========================================================================
   GLOBAL STORE
   ========================================================================= */
function loadPersisted() {
  try {
    const raw = localStorage.getItem('civicpulse_state_v1');
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return null;
}
const initialState = {
  incidents: INITIAL_INCIDENTS,
  signals: [],
  notifications: [{
    id: 1,
    text: 'Critical incident detected — GW-042',
    time: '2m ago',
    type: 'critical',
    read: false
  }, {
    id: 2,
    text: 'Duplicate cluster identified on Streetlight signal',
    time: '14m ago',
    type: 'info',
    read: false
  }, {
    id: 3,
    text: 'GW-063 approaching SLA window',
    time: '41m ago',
    type: 'warning',
    read: false
  }],
  city: 'Gwalior'
};
function reducer(state, action) {
  switch (action.type) {
    case 'ADD_SIGNAL':
      return {
        ...state,
        signals: [action.payload, ...state.signals].slice(0, 30)
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications].slice(0, 20)
      };
    case 'READ_ALL_NOTIFICATIONS':
      return {
        ...state,
        notifications: state.notifications.map(n => ({
          ...n,
          read: true
        }))
      };
    case 'UPDATE_INCIDENT':
      return {
        ...state,
        incidents: state.incidents.map(i => i.id === action.id ? {
          ...i,
          ...action.payload
        } : i)
      };
    case 'ADD_INCIDENT':
      return {
        ...state,
        incidents: [action.payload, ...state.incidents]
      };
    case 'BUMP_REPORTS':
      return {
        ...state,
        incidents: state.incidents.map(i => i.id === action.id ? {
          ...i,
          reports: i.reports + 1,
          lastDetected: '2026-08-14'
        } : i)
      };
    default:
      return state;
  }
}
const StoreCtx = createContext(null);
function StoreProvider({
  children
}) {
  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => {
    try {
      localStorage.setItem('civicpulse_state_v1', JSON.stringify({
        notifications: state.notifications
      }));
    } catch (e) {}
  }, [state.notifications]);
  return /*#__PURE__*/React.createElement(StoreCtx.Provider, {
    value: {
      state,
      dispatch
    }
  }, children);
}
function useStore() {
  return useContext(StoreCtx);
}
