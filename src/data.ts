// All content below is taken from greatsupports.in (Home, About, Supports, Training, Blog).

export const CONTACT = {
  phone: '+91 80760-53900',
  phoneHref: 'tel:+918076053900',
  email: 'info@greatsupports.in',
  address: ['New No: 31/4, Old No: 89/4, Indira Colony,', 'Ashok Nagar, Chennai – 600083', '(Behind Udhayam Theater)'],
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Indira+Colony+Ashok+Nagar+Chennai+600083',
}

export type Group = 'Compliance' | 'Quality & Operations' | 'People & Growth'

export interface Support {
  id: string
  title: string
  short: string
  lead: string
  group: Group
  items: string[]
  extra?: { label: string; value: string }[]
}

export const SUPPORTS: Support[] = [
  {
    id: 'social', group: 'Compliance', title: 'Social Compliance', short: 'Labour standards',
    lead: 'Assess legal labour standards across your workforce and supply chain.',
    items: ['Child labour', 'Forced / prison labour', 'Health and safety', 'Freedom of association & collective bargaining', 'Non-discrimination', 'Disciplinary practices', 'Harassment or abuse', 'Compensation and benefits', 'Hours of work', 'Environment', 'Subcontracting', 'Home work', 'Monitoring and documentation', 'Management system'],
  },
  {
    id: 'legal', group: 'Compliance', title: 'Legal Compliance', short: 'Local law',
    lead: 'Assess whether the entity complies with all applicable local laws.',
    items: ['Licenses', 'Certificates', 'Benefit records', 'Registers', 'Documents', 'Receipts', 'Approvals'],
  },
  {
    id: 'hs', group: 'Compliance', title: 'Health & Safety', short: 'Workplace safety',
    lead: 'Assess that every legal safety requirement is met on the floor.',
    items: ['Notices', 'Building safety', 'Fire safety', 'Electrical safety', 'Chemical safety', 'Personal protective equipment', 'Workplace safety — light, ventilation etc.', 'Machine safety', 'Hygiene — water, food', 'Child care', 'Ambulance room', 'First aid', 'Toilets / wash rooms', 'Occupational health', 'Ergonomics'],
  },
  {
    id: 'env', group: 'Compliance', title: 'Environmental · ISO 14000', short: 'EMS standards',
    lead: 'Assess your environmental management system against ISO 14000.',
    items: ['Environmental management system', 'General requirements', 'Environmental policy', 'Planning', 'Environmental aspects', 'Legal and other requirements', 'Objectives, targets and programmes', 'Implementation and operations', 'Resources, roles, responsibility & authority', 'Competency, training and awareness', 'Communication', 'Documentation', 'Control of documents', 'Operational control', 'Emergency preparedness', 'Checking', 'Monitoring and measurement', 'Evaluation of compliance', 'Non-conformity, corrective & preventive action', 'Control of records', 'Internal audits', 'Management review'],
  },
  {
    id: 'ctpat', group: 'Compliance', title: 'Security · C-TPAT', short: 'Supply-chain security',
    lead: 'Security compliance aligned with C-TPAT supply-chain requirements.',
    items: ['Access control', 'Personnel security', 'Procedural security', 'Security training', 'Physical security', 'Container security'],
  },
  {
    id: 'food', group: 'Compliance', title: 'Food Safety', short: 'HACCP · BRC · ISO 22000',
    lead: 'From initial assessment through to food-safety certification.',
    items: ['Initial assessment', 'HACCP implementation', 'HACCP certification', 'Implement BRC or ISO 22000 requirements', 'BRC or ISO 22000 certification'],
  },
  {
    id: 'tech', group: 'Quality & Operations', title: 'Technical / Factory Audits', short: 'Capability',
    lead: 'Evaluate technical capability and factory readiness end to end.',
    items: ['Business overview', 'Product development and sampling', 'Pre-production control', 'QA system', 'Training', 'Material management', 'Product control', 'Process control', 'Documentation', 'Customer care'],
  },
  {
    id: 'product', group: 'Quality & Operations', title: 'Product Safety', short: 'Risk & controls',
    lead: 'Identify product safety risk and verify the controls behind it.',
    items: ['Identify product safety risk', 'Assess adequacy of safety policy and standard', 'Assess safety training standard', 'Observe product safety implementation and practice', 'Monitoring and control procedure and practice', 'Customer complaints', 'Management review'],
  },
  {
    id: 'qi', group: 'Quality & Operations', title: 'Product Quality Inspection', short: 'AQL inspection',
    lead: 'Statistical inspection to ANSI/ASQ Z1.4 (formerly MIL-STD-105E).',
    items: ['General appearance', 'Quantity & assortment', 'Workmanship', 'Measurement', 'Conformity: labelling / printing / marking'],
    extra: [
      { label: 'Sampling plan', value: 'G-2 · Single' },
      { label: 'Inspection level', value: 'Normal / II' },
      { label: 'AQL critical', value: '0' },
      { label: 'AQL major', value: '2.5' },
      { label: 'AQL minor', value: '4.0' },
    ],
  },
  {
    id: 'ms', group: 'Quality & Operations', title: 'Management System', short: 'QMS',
    lead: 'Build and assess a quality management system that holds.',
    items: ['Quality management system', 'Product control', 'Process control', 'Quality control', 'Training', 'Customer care', 'Management review'],
  },
  {
    id: 'lean', group: 'Quality & Operations', title: 'Lean Management', short: 'Kaizen',
    lead: 'Remove waste at the root and build a cycle of continual improvement.',
    items: ['Value', 'Wastes', 'Removing', 'Root causes', 'Solutions', 'Implement', 'Cycle of continual improvement (Kaizen)', 'Team building', 'Goals', 'Leadership', 'Change', 'Motivation', 'Inventory'],
  },
  {
    id: 'kbsg', group: 'People & Growth', title: 'Knowledge Based Sustainable Growth', short: 'KBSG',
    lead: 'Organise knowledge into documented, repeatable performance.',
    items: ['Organise', 'Describe', 'Instruction', 'Document', 'Performance', 'Vision'],
    extra: [{ label: 'Techniques', value: 'PDCA · 5S · LEAN · WIN-WIN · 5 WHY · ALP' }],
  },
  {
    id: 'hr', group: 'People & Growth', title: 'Human Resource', short: 'HR development',
    lead: 'Identify HR needs and build a confident, motivated team.',
    items: ['Identify the need of HR', 'Identify HR training', 'Motivational', 'Confidence building', 'Team building', 'Time management', 'Strategic training'],
  },
]

export const STANDARDS = ['SA8000', 'WRAP', 'ETI', 'BSCI', 'SLCP', 'ISO 14000', 'C-TPAT', 'HACCP', 'ISO 22000', 'BRC', 'ANSI/ASQ Z1.4']

export const STRENGTHS = [
  { title: 'Accurate delivery', body: 'Findings you can act on, reported exactly as observed.' },
  { title: 'Quality', body: 'Audits and inspections held to international practice.' },
  { title: 'Speed', body: 'Fast turnaround from site visit to submitted report.' },
  { title: 'Updated technology', body: 'Current standards, current tools, current law.' },
  { title: 'Responsive to commerce', body: 'We work to your buyers’ timelines and demands.' },
  { title: 'Long experience', body: 'Years in the service industry across factory floors.' },
]

export const TRAINING = {
  title: 'Social Compliance Standards Specialist',
  subtitle: 'SCS · Lead Auditor Training',
  intro: 'For people building a career in labour and employee-standards compliance, and for industries that need such professionals. Covers the core elements of social compliance and a summary of SA8000, WRAP, ETI, BSCI and client codes of conduct.',
  facts: [
    { k: '5', u: 'days', l: 'Programme length' },
    { k: '40', u: 'hrs', l: '36 classroom + 4 onsite' },
    { k: '15–20', u: '', l: 'Candidates per batch' },
  ],
  modules: ['Social compliance standards & knowledge', 'Auditing, training & implementation skills', 'International audit practices', 'Employee interviews, factory tour & document review', 'Opening & closing meetings', 'Correlating information, report writing & audit types'],
  includes: ['Course materials & standards', 'Videos & presentations', 'Audit forms', 'Assessment after every module', 'Final assessment', 'Certificate on results'],
  coordinator: { name: 'G. Siva Sundara Ganesan', phones: ['+91 98412 79594', '+91 87543 28634'] },
}
