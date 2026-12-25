// GS-CSA study curriculum. Legal references reflect India's four Labour Codes (in force 21 Nov 2025,
// central rules notified May 2026) plus the ILO conventions that buyer codes are built on.
// Review with your lead auditor before each batch: state rules and buyer codes change.

export type Track = 'Labour standards' | 'Health & safety' | 'Welfare'

export interface Question {
  q: string
  options: string[]
  answer: number // index into options
  why: string
}

export interface Module {
  id: string
  no: number
  track: Track
  title: string
  summary: string
  refs: string[]
  verify: string[]
  evidence: string[]
  redFlags: string[]
  practice: Question[]
}

export const CERT = {
  name: 'GS-CSA',
  title: 'GS-CSA Certification',
  tagline: 'Study, practise and get certified in social-compliance auditing.',
  intro:
    'A structured study programme for people who audit, or prepare factories for, social-compliance assessments. Twelve modules cover what an auditor must verify, the evidence to review and the red flags to catch, each with practice questions.',
  path: [
    { t: 'Study', d: '12 modules across labour standards, health & safety and welfare.' },
    { t: 'Practise', d: 'Exam-style questions with explanations after every module.' },
    { t: 'Assess', d: 'Module assessments and a final certification exam.' },
    { t: 'Certify', d: 'Earn the GS-CSA certificate on your results.' },
  ],
  forWho: ['Aspiring social auditors', 'Factory compliance & HR teams', 'Brand and buyer QA staff', 'Graduates entering compliance careers'],
}

export const MODULES: Module[] = [
  {
    id: 'forced-labour', no: 1, track: 'Labour standards', title: 'Forced labour',
    summary: 'All work must be voluntary. Workers must be free to leave employment, move freely and keep control of their own documents and money.',
    refs: ['ILO C29 & Protocol P29 (Forced Labour)', 'ILO C105 (Abolition of Forced Labour)', 'Bonded Labour System (Abolition) Act, 1976'],
    verify: [
      'No retention of original identity documents, certificates or bank cards',
      'No recruitment fees, deposits or debts that tie a worker to the job',
      'Workers can resign with reasonable notice and receive full dues',
      'Freedom of movement, including in hostels and during breaks',
      'Overtime is voluntary; no penalty for refusing it',
      'No prison, bonded or trafficked labour, including via subcontractors and agencies',
    ],
    evidence: ['Personnel files and document-custody practice', 'Resignation and full-and-final settlement records', 'Recruitment-agency contracts and fee policy', 'Hostel rules and gate registers', 'Confidential worker interviews'],
    redFlags: ['Employer holds original IDs or certificates', 'Wages withheld until the end of a contract (lump-sum or "camp-coolie" style schemes)', 'Loans repaid through wage deductions with no end date', 'Locked hostels or escorted movement'],
    practice: [
      { q: 'Which practice is an indicator of forced labour?', options: ['Issuing ID cards to all workers', 'Keeping workers’ original identity documents', 'Paying wages by bank transfer', 'Recording overtime hours'], answer: 1, why: 'Retaining original documents restricts a worker’s freedom to leave and is a recognised ILO forced-labour indicator. Copies for personnel files are acceptable.' },
      { q: 'A worker must leave a "security deposit" of one month’s wage, returned after three years. What is the finding?', options: ['Acceptable if written in the contract', 'Acceptable for migrant workers only', 'Non-compliance: a deposit that restricts leaving is a forced-labour risk', 'A wage-calculation issue only'], answer: 2, why: 'Deposits and withheld wages create a financial penalty for leaving, which compromises voluntary employment.' },
    ],
  },
  {
    id: 'child-labour', no: 2, track: 'Labour standards', title: 'Child labour & young workers',
    summary: 'No child labour, and young workers protected from hazardous work, night work and excessive hours, with reliable age verification at hiring.',
    refs: ['ILO C138 (Minimum Age)', 'ILO C182 (Worst Forms of Child Labour)', 'Child and Adolescent Labour (Prohibition and Regulation) Act, 1986'],
    verify: [
      'Age is verified with reliable documents before hiring, and copies are kept',
      'No children below the legal minimum age anywhere on site, including subcontractors',
      'Young workers (under 18) are kept out of hazardous work and night shifts',
      'A young-worker register is maintained where applicable',
      'A written remediation procedure exists if a child is found',
    ],
    evidence: ['Age-proof copies in personnel files', 'Hiring procedure and HR checklist', 'Young-worker register and job assignments', 'Floor observation and worker interviews'],
    redFlags: ['Missing or inconsistent age documents', 'Workers who appear very young', 'Children present on the production floor', 'Young workers on chemical, machine or night work'],
    practice: [
      { q: 'Under ILO C182, hazardous work is prohibited for anyone under what age?', options: ['14', '15', '16', '18'], answer: 3, why: 'C182 defines hazardous work by persons under 18 as one of the worst forms of child labour.' },
      { q: 'An auditor finds a 13-year-old working in packing. What should the factory’s policy require first?', options: ['Dismiss the child immediately', 'Remediate in the child’s best interest, e.g. remove from work, support schooling and family income', 'Move the child to a lighter task', 'Record the child as a trainee'], answer: 1, why: 'Good practice (and most buyer codes) require remediation that protects the child; instant dismissal can push the child into worse work.' },
    ],
  },
  {
    id: 'working-hours', no: 3, track: 'Labour standards', title: 'Working hours',
    summary: 'Regular hours, overtime and rest days must stay within the law and the applicable code, and every hour worked must be recorded and paid.',
    refs: ['ILO C1 (Hours of Work, Industry)', 'Occupational Safety, Health and Working Conditions Code, 2020', 'Code on Wages, 2019 (overtime rate)', 'Buyer codes (e.g. ETI Base Code, SA8000)'],
    verify: [
      'Regular hours within the legal daily and weekly limits (8 hours a day under the OSH Code)',
      'Overtime is voluntary, within legal and code limits, and paid at the premium rate',
      'At least one rest day in every seven days',
      'Statutory breaks and spread-over limits are respected',
      'Time records are complete and match actual working time',
    ],
    evidence: ['Attendance and time-punch records', 'Overtime registers and approvals', 'Gate logs, production and dispatch records for cross-checking', 'Payroll for the same period', 'Worker interviews'],
    redFlags: ['Identical in/out punches for every worker', 'Production output that is impossible within recorded hours', 'Two sets of records ("double books")', 'Sunday or holiday work with no compensatory day off'],
    practice: [
      { q: 'Which is the strongest way to detect unrecorded working hours?', options: ['Ask the HR manager', 'Review the written hours policy', 'Cross-check attendance with gate logs, production output and payroll', 'Count the number of shifts'], answer: 2, why: 'Triangulating independent records with interviews exposes hours that the attendance system does not show.' },
      { q: 'Most social-compliance codes require that overtime is:', options: ['Mandatory during peak season', 'Voluntary and paid at a premium rate', 'Unpaid if under 2 hours', 'Compensated with gifts'], answer: 1, why: 'Overtime must be voluntary and paid at a premium; in India the Code on Wages, 2019 sets overtime at no less than twice the normal rate of wages.' },
    ],
  },
  {
    id: 'wages', no: 4, track: 'Labour standards', title: 'Compensation & benefits',
    summary: 'Workers receive at least the legal minimum wage, correct overtime, all statutory benefits and clear payslips, paid on time with only lawful deductions.',
    refs: ['Code on Wages, 2019', 'Code on Social Security, 2020 (PF, ESI, maternity benefit, gratuity)', 'ILO C131 (Minimum Wage Fixing)'],
    verify: [
      'Every worker earns at least the applicable minimum wage, including piece-rate workers',
      'Overtime is calculated and paid at the legal premium',
      'Wages are paid on time, in full, with an itemised payslip',
      'Deductions are only those allowed by law (no disciplinary fines outside the law)',
      'Statutory benefits paid: PF, ESI, bonus, leave, maternity benefit, gratuity',
      'Equal pay for equal work regardless of gender',
    ],
    evidence: ['Wage registers and payslips', 'Bank transfer statements', 'PF and ESI challans and returns', 'Minimum-wage notification for the state and category', 'Leave and maternity records'],
    redFlags: ['Piece-rate earnings below minimum wage for the hours worked', 'Cash payments with no payslip', 'Unexplained deductions', 'PF/ESI paid for only part of the workforce'],
    practice: [
      { q: 'A piece-rate worker’s earnings fall below minimum wage for the hours worked. What applies?', options: ['Acceptable: piece rate is output-based', 'Employer must make up the difference to at least the minimum wage', 'Acceptable if the worker agreed', 'Only an issue for permanent workers'], answer: 1, why: 'Minimum wage applies to all workers for the time worked; piece-rate pay must be topped up where it falls short.' },
      { q: 'Under India’s Code on Social Security, 2020, maternity benefit is generally up to:', options: ['12 weeks', '18 weeks', '26 weeks', '52 weeks'], answer: 2, why: 'Paid maternity benefit is up to 26 weeks for eligible women (shorter in some cases, e.g. after two children).' },
    ],
  },
  {
    id: 'discrimination', no: 5, track: 'Labour standards', title: 'Anti-discrimination',
    summary: 'Hiring, pay, promotion, training and dismissal decisions are based on ability to do the job, never on gender, caste, religion, age, disability, union membership or similar grounds.',
    refs: ['ILO C100 (Equal Remuneration)', 'ILO C111 (Discrimination in Employment and Occupation)', 'Code on Wages, 2019 (no gender discrimination)', 'Rights of Persons with Disabilities Act, 2016'],
    verify: [
      'Written non-discrimination policy, communicated to workers',
      'Job adverts and hiring criteria are free of discriminatory requirements',
      'No pregnancy testing or contraception requirements',
      'Pay, promotion and training are comparable across groups doing similar work',
      'No dismissal linked to pregnancy, marriage, union activity or illness',
    ],
    evidence: ['Recruitment adverts and application forms', 'Pay comparison by gender and grade', 'Promotion and termination records', 'Medical check-up forms at hiring', 'Worker interviews'],
    redFlags: ['Ads specifying gender, age or marital status', 'Pregnancy tests at hiring', 'Women concentrated in lower grades with lower pay for similar work', 'Terminations clustered after pregnancy declarations'],
    practice: [
      { q: 'Which hiring practice is discriminatory?', options: ['Skills test for machine operators', 'Pregnancy test as a condition of employment', 'Verifying age documents', 'Reference checks'], answer: 1, why: 'Pregnancy testing discriminates on the basis of sex and is prohibited by virtually every social-compliance code.' },
      { q: 'What is the best evidence of equal remuneration?', options: ['A signed policy', 'Comparison of pay for men and women in the same job and grade', 'Number of women employed', 'Training attendance'], answer: 1, why: 'Only a pay comparison by role shows whether equal work receives equal pay.' },
    ],
  },
  {
    id: 'harassment', no: 6, track: 'Labour standards', title: 'Anti-harassment & abuse',
    summary: 'Workers are treated with dignity. No physical, verbal, sexual or psychological harassment, and discipline is fair, documented and free of fines or corporal punishment.',
    refs: ['ILO C190 (Violence and Harassment)', 'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH)'],
    verify: [
      'Anti-harassment policy, displayed and explained to workers',
      'Internal Committee (IC) constituted under POSH where required, with an external member',
      'Confidential grievance channels that workers know and trust',
      'Disciplinary procedure is written, progressive and documented',
      'Supervisors trained; complaints investigated without retaliation',
    ],
    evidence: ['POSH policy and IC constitution order', 'Complaint and grievance registers with outcomes', 'Disciplinary records', 'Training records for supervisors', 'Worker interviews (especially women and young workers)'],
    redFlags: ['No IC, or IC with no external member', 'Workers unaware of how to complain', 'Monetary fines as punishment', 'Shouting, threats or humiliation observed on the floor'],
    practice: [
      { q: 'Under the POSH Act, 2013, an Internal Committee is required at workplaces with at least how many employees?', options: ['5', '10', '50', '100'], answer: 1, why: 'Every employer with 10 or more employees must constitute an Internal Committee, presided over by a senior woman employee.' },
      { q: 'Which disciplinary practice is non-compliant?', options: ['Written warning after a verbal warning', 'Deducting a fine from wages for being late without legal basis', 'Recording the disciplinary meeting', 'Allowing the worker to respond'], answer: 1, why: 'Fines outside what the law permits are an abusive disciplinary practice and an unlawful deduction.' },
    ],
  },
  {
    id: 'chemical', no: 7, track: 'Health & safety', title: 'Chemical safety',
    summary: 'Every chemical on site is identified, labelled, stored safely and handled by trained workers with the right protective equipment and emergency facilities.',
    refs: ['ILO C170 (Chemicals)', 'OSH Code, 2020 and state rules', 'Globally Harmonized System (GHS) labelling'],
    verify: [
      'Up-to-date chemical inventory',
      'Safety Data Sheet (SDS) for every chemical, in a language workers understand, at the point of use',
      'All containers labelled, including decanted ones',
      'Segregated storage with secondary containment and ventilation',
      'PPE matches the SDS; eyewash and spill kits are available and working',
      'Workers handling chemicals are trained',
    ],
    evidence: ['Chemical inventory and SDS file', 'Storage area inspection', 'Training records', 'PPE issue records', 'Eyewash and emergency shower check logs'],
    redFlags: ['Unlabelled bottles at workstations', 'SDS missing or only in English', 'Incompatible chemicals stored together', 'No containment under drums'],
    practice: [
      { q: 'Which document tells a worker a chemical’s hazards, safe handling and first aid?', options: ['Purchase invoice', 'Safety Data Sheet (SDS)', 'Gate pass', 'Chemical inventory'], answer: 1, why: 'The SDS carries hazard identification, handling, storage, PPE and first-aid information.' },
      { q: 'A worker decants solvent into an unmarked bottle. The finding is:', options: ['Acceptable for small quantities', 'Non-compliance: secondary containers must be labelled', 'Acceptable if the supervisor knows the contents', 'Only a housekeeping issue'], answer: 1, why: 'Every container, including decanted ones, must be labelled so that anyone can identify the hazard.' },
    ],
  },
  {
    id: 'electrical', no: 8, track: 'Health & safety', title: 'Electrical safety',
    summary: 'Electrical installations are designed, maintained and worked on safely so that no worker is exposed to shock, burns or electrical fire.',
    refs: ['OSH Code, 2020', 'Central Electricity Authority (Measures relating to Safety and Electric Supply) Regulations', 'Relevant IS standards'],
    verify: [
      'Panels closed, labelled and free of obstruction, with insulating mats in front',
      'Earthing and residual-current protection (ELCB/RCCB) installed and tested',
      'No exposed, damaged or temporary wiring',
      'Only qualified, authorised persons do electrical work',
      'Lockout/tagout is used during maintenance',
    ],
    evidence: ['Earth-pit test reports', 'Electrical inspection and maintenance logs', 'Electrician qualifications', 'LOTO procedure and tags', 'Floor observation'],
    redFlags: ['Open panels or missing covers', 'Loose wires, multi-plug overloads', 'Panels blocked by materials', 'Maintenance on live equipment'],
    practice: [
      { q: 'What is the purpose of lockout/tagout (LOTO)?', options: ['Track attendance', 'Isolate energy so equipment cannot start during maintenance', 'Lock the store room', 'Label finished goods'], answer: 1, why: 'LOTO isolates and locks off energy sources so machines cannot be energised while someone works on them.' },
      { q: 'What should be in front of an electrical panel?', options: ['Stored cartons', 'An insulating rubber mat and clear access', 'A water bucket', 'Nothing is required'], answer: 1, why: 'Panels need clear access and insulating mats to protect the operator from shock.' },
    ],
  },
  {
    id: 'fire', no: 9, track: 'Health & safety', title: 'Fire safety',
    summary: 'People can always get out. Exits, alarms, extinguishers, drills and trained teams are in place and work, every shift.',
    refs: ['OSH Code, 2020 and state rules', 'National Building Code of India (Part 4: Fire and Life Safety)', 'Local fire-service NOC'],
    verify: [
      'Exits and aisles unlocked and unobstructed during working hours',
      'Adequate exits per floor, with signs and emergency lighting',
      'Correct extinguisher types, accessible, inspected and in date',
      'Alarm system audible in all areas and tested',
      'Evacuation drills held regularly, with records, on all shifts',
      'Trained fire-fighting and first-aid team; evacuation plans posted',
    ],
    evidence: ['Fire NOC', 'Extinguisher and alarm inspection logs', 'Drill records with evacuation times', 'Fire-team training records', 'Walk-through of every exit route'],
    redFlags: ['Locked or chained exit doors', 'Blocked aisles and stairways', 'Expired or missing extinguishers', 'Drills on day shift only'],
    practice: [
      { q: 'Which is the most critical fire-safety finding?', options: ['Extinguisher tag due next month', 'An exit door locked during working hours', 'Drill record missing a signature', 'Evacuation plan slightly faded'], answer: 1, why: 'A locked exit can trap workers in a fire. It is a zero-tolerance finding in most codes.' },
      { q: 'Fire drills should be conducted:', options: ['Only when the buyer visits', 'Regularly, covering all shifts, with records kept', 'Once at factory opening', 'Only for supervisors'], answer: 1, why: 'Drills must reach every worker on every shift and be documented to prove it.' },
    ],
  },
  {
    id: 'building', no: 10, track: 'Health & safety', title: 'Building safety',
    summary: 'The building is legally approved, structurally sound and used only as designed, so the structure itself never puts workers at risk.',
    refs: ['National Building Code of India', 'State building and factory-licence rules', 'Lessons from the Rana Plaza collapse (2013)'],
    verify: [
      'Building plan approval and occupancy permission',
      'Structural stability certificate from a qualified engineer, renewed as required',
      'No unauthorised floors, extensions or change of use',
      'Floor loading is within design; heavy machinery and stock placed accordingly',
      'Stairs, handrails and floors in good condition; no visible structural cracks',
    ],
    evidence: ['Approved building plans and occupancy certificate', 'Stability certificate', 'Factory licence and its permitted layout', 'Site walk-through comparing actual use with approved plans'],
    redFlags: ['Extra floors not on approved plans', 'Cracks in columns or beams', 'Heavy machines or generators on upper floors without assessment', 'Expired stability certificate'],
    practice: [
      { q: 'Which document confirms a building is structurally safe for its current use?', options: ['Electricity bill', 'Structural stability certificate from a qualified engineer', 'Rental agreement', 'Fire extinguisher log'], answer: 1, why: 'A stability certificate from a competent engineer confirms the structure can safely carry its current load and use.' },
      { q: 'The auditor finds a fifth floor not shown on the approved plans. This is:', options: ['A minor documentation gap', 'A serious building-safety non-compliance', 'Acceptable if no machines are there', 'Only a local-authority matter'], answer: 1, why: 'Unauthorised floors can overload the structure; Rana Plaza had illegal upper floors and collapsed in 2013.' },
    ],
  },
  {
    id: 'personal-safety', no: 11, track: 'Health & safety', title: 'Personal & machine safety',
    summary: 'Workers are protected from injury at their workstation through machine guarding, suitable PPE, first aid and a working accident-reporting system.',
    refs: ['ILO C155 (Occupational Safety and Health)', 'OSH Code, 2020'],
    verify: [
      'Moving parts guarded: needle, pulley, belt and eye guards; cutting gloves where needed',
      'PPE is risk-appropriate, provided free of charge, worn and replaced',
      'Workers trained on PPE and safe machine operation',
      'First-aid boxes stocked and trained first-aiders on every shift',
      'Accidents and near misses recorded, investigated and corrected',
      'Ergonomics, lighting, ventilation and noise managed',
    ],
    evidence: ['Risk assessment', 'PPE issue register', 'Machine guarding observation', 'First-aid box checklist and first-aider certificates', 'Accident and injury register'],
    redFlags: ['Guards removed to "work faster"', 'Workers charged for PPE', 'Empty or expired first-aid boxes', 'No injuries recorded in a large factory (under-reporting)'],
    practice: [
      { q: 'Who pays for required personal protective equipment?', options: ['The worker', 'Shared 50/50', 'The employer, free of charge to the worker', 'The buyer'], answer: 2, why: 'PPE must be provided free of charge. Charging workers for safety equipment is non-compliant.' },
      { q: 'A large factory’s accident register shows zero entries for a year. The auditor should:', options: ['Accept it as excellent performance', 'Probe for under-reporting via first-aid usage, clinic records and interviews', 'Ignore the register', 'Close the finding'], answer: 1, why: 'A blank register usually signals under-reporting; cross-check first-aid consumption and worker interviews.' },
    ],
  },
  {
    id: 'amenities', no: 12, track: 'Welfare', title: 'Amenities & welfare',
    summary: 'Workers have safe drinking water, clean sanitation, rest and eating areas, childcare and decent accommodation where provided, as the law and codes require.',
    refs: ['OSH Code, 2020 (welfare provisions) and state rules', 'Buyer codes on hygiene and dormitories'],
    verify: [
      'Safe drinking water, tested periodically, close to work areas',
      'Clean toilets in adequate number, separate for men and women, with water and soap',
      'Free access to toilets and water, with no time restrictions or permission slips',
      'Canteen, rest room, crèche and first-aid/ambulance room where statutory thresholds apply',
      'Dormitories (if provided) safe, separate by gender, with fire exits and no locked doors',
    ],
    evidence: ['Water test reports', 'Toilet count against headcount', 'Canteen and crèche records', 'Dormitory inspection', 'Worker interviews'],
    redFlags: ['Toilets locked or access restricted', 'No soap or water', 'Crèche on paper only', 'Overcrowded dormitories with single exits'],
    practice: [
      { q: 'Which toilet arrangement is compliant?', options: ['Shared single toilet for 150 workers', 'Toilets locked during shift with keys at supervisor', 'Adequate, clean, gender-separate toilets with water, soap and free access', 'Toilets outside the premises'], answer: 2, why: 'Toilets must be adequate in number, clean, separate by gender, supplied with water and soap, and freely accessible.' },
      { q: 'Drinking water should be:', options: ['Available only at lunch', 'Safe, tested and freely accessible near work areas', 'Brought by workers from home', 'Sold at the canteen'], answer: 1, why: 'Safe, tested drinking water must be freely available close to where people work.' },
    ],
  },
]

export const TRACKS: Track[] = ['Labour standards', 'Health & safety', 'Welfare']
