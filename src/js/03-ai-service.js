/* =========================================================================
   MOCK AI SERVICE — modular so a real API can replace it later
   ========================================================================= */
const delay = ms => new Promise(res => setTimeout(res, ms));
const MockAI = {
  async analyzeReport(report) {
    await delay(900);
    const cat = report.category || 'Road';
    const duplicate = Math.random() > 0.35;
    const related = duplicate ? INITIAL_INCIDENTS.find(i => i.category === cat && i.status === 'Active') : null;
    return {
      category: cat,
      issue: cat === 'Road' ? 'Pothole / surface degradation' : cat === 'Streetlight' ? 'Outage / non-functional fixture' : cat === 'Drainage' ? 'Blockage / waterlogging' : cat === 'Garbage' ? 'Overflow / uncollected waste' : cat === 'Water' ? 'Supply leak / line fault' : cat === 'Traffic Signal' ? 'Timing fault / malfunction' : 'Facility damage',
      visualConfidence: 84 + Math.floor(Math.random() * 12),
      safetyRisk: ['Moderate', 'High', 'High', 'Critical'][Math.floor(Math.random() * 4)],
      duplicate,
      relatedIncident: related ? related.id : null,
      similarity: duplicate ? 88 + Math.floor(Math.random() * 10) : null
    };
  },
  async calculateRisk(incident) {
    await delay(400);
    const b = incident.riskBreakdown;
    return Object.values(b).reduce((a, c) => a + c, 0);
  },
  async generateActionPlan(incident) {
    await delay(1100);
    const plans = {
      Road: ['Physical inspection of affected segment', 'Temporary safety barricading', 'Drainage inspection at adjoining points', 'Road resurfacing assessment'],
      Streetlight: ['On-site fixture inspection', 'Temporary lighting deployment', 'Grid connection diagnostic', 'Fixture replacement scheduling'],
      Drainage: ['Blockage clearance inspection', 'Pump-out of standing water', 'Pipeline camera inspection', 'Long-term capacity assessment'],
      Garbage: ['Immediate collection dispatch', 'Bin capacity audit', 'Collection schedule review', 'Community notice posting'],
      Water: ['Leak source verification', 'Emergency line isolation', 'Repair crew dispatch', 'Road surface integrity check'],
      'Traffic Signal': ['Controller diagnostic check', 'Manual traffic control deployment', 'Timing recalibration', 'Junction safety audit'],
      'Public Facility': ['Facility damage assessment', 'Safety cordon if required', 'Repair crew scheduling', 'Post-repair verification'],
      Other: ['Field verification visit', 'Issue categorization review', 'Department routing', 'Resolution scheduling']
    };
    return {
      steps: plans[incident.category] || plans.Other,
      priority: incident.severity,
      department: incident.category === 'Road' ? 'Road & Public Works' : incident.category === 'Streetlight' ? 'Electrical Maintenance' : incident.category === 'Drainage' ? 'Storm Water Management' : incident.category === 'Water' ? 'Water Supply Board' : incident.category === 'Traffic Signal' ? 'Traffic Engineering' : 'General Field Operations',
      window: incident.severity === 'Critical' ? '48 hours' : incident.severity === 'Emerging' ? '5 days' : '10 days'
    };
  },
  async predictEmergingRisk() {
    await delay(700);
    return EMERGING_ZONES;
  }
};
