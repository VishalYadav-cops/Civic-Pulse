/* =========================================================================
   MOCK DATA
   ========================================================================= */
const CATEGORY_META = {
  Road: {
    icon: ICONS.road,
    color: '#F0B23D'
  },
  Streetlight: {
    icon: ICONS.bolt,
    color: '#5B8CFF'
  },
  Drainage: {
    icon: ICONS.droplet,
    color: '#4CD3E8'
  },
  Garbage: {
    icon: ICONS.layers,
    color: '#8A93A6'
  },
  Water: {
    icon: ICONS.droplet,
    color: '#5B8CFF'
  },
  'Traffic Signal': {
    icon: ICONS.target,
    color: '#FF8A4C'
  },
  'Public Facility': {
    icon: ICONS.building,
    color: '#34C77B'
  },
  Other: {
    icon: ICONS.dots,
    color: '#8A93A6'
  }
};
const SEVERITY_META = {
  Low: {
    color: '#34C77B',
    label: 'Low'
  },
  Moderate: {
    color: '#F0B23D',
    label: 'Moderate'
  },
  Emerging: {
    color: '#FF8A4C',
    label: 'Emerging'
  },
  Critical: {
    color: '#F2495C',
    label: 'Critical'
  }
};
let ID_SEQ = 100;
function makeIncident(overrides) {
  ID_SEQ += 1;
  const base = {
    id: `GW-0${ID_SEQ}`,
    title: 'Unnamed Segment',
    category: 'Road',
    severity: 'Moderate',
    status: 'Active',
    reports: 12,
    images: 6,
    videos: 1,
    zone: 120,
    confidence: 80,
    firstDetected: '2026-07-20',
    lastDetected: '2026-08-12',
    x: 40,
    y: 40,
    team: null,
    sla: null,
    verified: false,
    description: 'Infrastructure signal cluster under review.',
    riskBreakdown: {
      safety: 18,
      recurrence: 14,
      density: 10,
      duration: 10,
      population: 7,
      visual: 6,
      sensitive: 2
    },
    factors: []
  };
  return {
    ...base,
    ...overrides
  };
}
const INITIAL_INCIDENTS = [makeIncident({
  id: 'GW-042',
  title: 'City Center Road — Jhansi Rd Segment',
  category: 'Road',
  severity: 'Critical',
  status: 'Active',
  reports: 37,
  images: 18,
  videos: 4,
  zone: 240,
  confidence: 91,
  firstDetected: '2026-07-18',
  lastDetected: '2026-08-14',
  x: 46,
  y: 38,
  description: 'Large potholes near school gate with recurring waterlogging after rainfall.',
  riskBreakdown: {
    safety: 24,
    recurrence: 18,
    density: 14,
    duration: 14,
    population: 9,
    visual: 8,
    sensitive: 4
  },
  factors: ['37 independent reports', '18 unique images, 87% visual similarity', '31 days recurring, unresolved', 'Located near a school zone', '3 previous unresolved incidents nearby']
}), makeIncident({
  id: 'GW-058',
  title: 'Morar Bridge Streetlight Row',
  category: 'Streetlight',
  severity: 'Critical',
  status: 'Active',
  reports: 22,
  images: 9,
  videos: 0,
  zone: 180,
  confidence: 88,
  firstDetected: '2026-07-28',
  lastDetected: '2026-08-13',
  x: 64,
  y: 26,
  description: 'Six consecutive streetlights non-functional along the bridge approach, reported nightly since late July.',
  riskBreakdown: {
    safety: 23,
    recurrence: 16,
    density: 12,
    duration: 11,
    population: 8,
    visual: 5,
    sensitive: 3
  },
  factors: ['22 independent reports', 'Consistent nightly recurrence', 'Zero-lighting corridor of 180m', 'Near a transit interchange']
}), makeIncident({
  id: 'GW-071',
  title: 'Lashkar Drainage Backup',
  category: 'Drainage',
  severity: 'Emerging',
  status: 'Active',
  reports: 16,
  images: 7,
  videos: 2,
  zone: 140,
  confidence: 76,
  firstDetected: '2026-08-02',
  lastDetected: '2026-08-14',
  x: 34,
  y: 58,
  description: 'Chronic waterlogging after moderate rainfall, worsening trend over the last 10 days.',
  riskBreakdown: {
    safety: 14,
    recurrence: 16,
    density: 10,
    duration: 7,
    population: 6,
    visual: 6,
    sensitive: 1
  },
  factors: ['Reports increasing week over week', 'Standing water observed in 6 of 7 recent reports', 'Adjacent to 2 unresolved drainage incidents']
}), makeIncident({
  id: 'GW-063',
  title: 'Thatipur Traffic Signal Fault',
  category: 'Traffic Signal',
  severity: 'Moderate',
  status: 'Active',
  reports: 9,
  images: 4,
  videos: 1,
  zone: 60,
  confidence: 81,
  firstDetected: '2026-08-05',
  lastDetected: '2026-08-12',
  x: 58,
  y: 64,
  description: 'Intermittent signal timing fault at a high-traffic junction during evening hours.',
  riskBreakdown: {
    safety: 12,
    recurrence: 9,
    density: 6,
    duration: 5,
    population: 6,
    visual: 3,
    sensitive: 1
  },
  factors: ['9 reports concentrated in evening peak window', 'Junction carries high cross-traffic volume']
}), makeIncident({
  id: 'GW-035',
  title: 'Gole Ka Mandir Garbage Point',
  category: 'Garbage',
  severity: 'Moderate',
  status: 'Active',
  reports: 14,
  images: 8,
  videos: 0,
  zone: 40,
  confidence: 84,
  firstDetected: '2026-07-15',
  lastDetected: '2026-08-10',
  x: 28,
  y: 32,
  description: 'Overflowing community collection point, uncollected for extended periods.',
  riskBreakdown: {
    safety: 6,
    recurrence: 14,
    density: 9,
    duration: 11,
    population: 5,
    visual: 7,
    sensitive: 1
  },
  factors: ['Collection point overflow observed repeatedly', 'No collection recorded in 9+ days on 3 occasions']
}), makeIncident({
  id: 'GW-090',
  title: 'Hazira Water Supply Leak',
  category: 'Water',
  severity: 'Emerging',
  status: 'Active',
  reports: 11,
  images: 5,
  videos: 1,
  zone: 90,
  confidence: 72,
  firstDetected: '2026-08-06',
  lastDetected: '2026-08-14',
  x: 72,
  y: 48,
  description: 'Underground line leak surfacing near a residential intersection, road surface softening.',
  riskBreakdown: {
    safety: 11,
    recurrence: 9,
    density: 6,
    duration: 5,
    population: 5,
    visual: 5,
    sensitive: 1
  },
  factors: ['Surface softening reported in latest 3 signals', 'Leak volume trending upward']
}), makeIncident({
  id: 'GW-021',
  title: 'Padav Public Park Facility',
  category: 'Public Facility',
  severity: 'Low',
  status: 'Resolved',
  reports: 6,
  images: 3,
  videos: 0,
  zone: 20,
  confidence: 79,
  firstDetected: '2026-06-30',
  lastDetected: '2026-07-12',
  x: 20,
  y: 70,
  description: 'Broken park bench and fencing repaired following field verification.',
  riskBreakdown: {
    safety: 2,
    recurrence: 3,
    density: 2,
    duration: 3,
    population: 2,
    visual: 2,
    sensitive: 0
  },
  team: 'Parks & Facilities Unit',
  sla: '72h',
  verified: true
}), makeIncident({
  id: 'GW-088',
  title: 'Birla Nagar Road Cracking',
  category: 'Road',
  severity: 'Moderate',
  status: 'Active',
  reports: 13,
  images: 6,
  videos: 1,
  zone: 110,
  confidence: 77,
  firstDetected: '2026-07-30',
  lastDetected: '2026-08-11',
  x: 52,
  y: 52,
  description: 'Longitudinal cracking spreading across a 110m stretch, accelerating under heavy vehicle load.',
  riskBreakdown: {
    safety: 13,
    recurrence: 10,
    density: 8,
    duration: 8,
    population: 5,
    visual: 6,
    sensitive: 1
  },
  factors: ['Crack length increased 40% in 2 weeks', 'Route used by heavy freight traffic']
})];
const EMERGING_ZONES = [{
  id: 'GW-078',
  title: 'Sarafa Bazaar Drainage Corridor',
  x: 38,
  y: 44,
  score: 78,
  factors: ['Reports up 65% over 14 days', '2 unresolved drainage incidents within 300m', 'Recent rainfall stress on aging infrastructure', 'No maintenance record in 6+ months']
}, {
  id: 'GW-104',
  title: 'Phoolbagh Streetlight Cluster',
  x: 60,
  y: 60,
  score: 64,
  factors: ['Intermittent outages reported nightly', 'Adjacent to a resolved-but-recurring incident', 'Seasonal load increase on the local grid']
}, {
  id: 'GW-112',
  title: 'Deendayal Nagar Road Shoulder',
  x: 70,
  y: 34,
  score: 58,
  factors: ['New reports in the last 5 days', 'Similar failure pattern to GW-088', 'Moderate traffic volume corridor']
}];
const SIGNAL_TEMPLATES = [{
  category: 'Road',
  text: 'Road damage reported',
  loc: 'Jhansi Rd, near GW-042'
}, {
  category: 'Streetlight',
  text: 'Streetlight failure detected',
  loc: 'Morar Bridge approach'
}, {
  category: 'Drainage',
  text: 'Drainage blockage reported',
  loc: 'Lashkar, Sarafa Bazaar'
}, {
  category: 'Road',
  text: 'Duplicate signal matched to GW-042',
  loc: 'Jhansi Rd Segment'
}, {
  category: 'Garbage',
  text: 'Overflow reported at collection point',
  loc: 'Gole Ka Mandir'
}, {
  category: 'Water',
  text: 'Supply leak reported',
  loc: 'Hazira intersection'
}, {
  category: 'Traffic Signal',
  text: 'Signal timing fault reported',
  loc: 'Thatipur junction'
}];
