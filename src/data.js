import oscarPhoto from './assets/oscar_eduardo.jpeg'
import yazminPhoto from './assets/yazmin_mariela.jpeg'
import mariaPhoto from './assets/maria_del.jpeg'
import indiraPhoto from './assets/indira_torres.jpeg'
import elmerPhoto from './assets/elmer.jpeg'
import gajPhoto from './assets/gaj_gurung.jpeg'
import kathleenPhoto from './assets/kathleen_agres.jpeg'
import maxinePhoto from './assets/maxine_caws.jpeg'
import sriramPhoto from './assets/sriram_haridass.jpeg'
import parasPhoto from './assets/paras_nath.png'
import syedPhoto from './assets/syed_abdul.jpg'

/* ---------- Registration Google Form URL (replace with your live Google Form link) ---------- */
export const registrationFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdw6Tj-OJyYEx-GkyxWUeOzTFWimmkDgXxXla0NQPgWyMIjnw/viewform?usp=sharing&ouid=104607720127040270089"

/* ---------- Tentative Schedule (from Winter School 2027 PDF: NPT AM / CST PM previous day) ---------- */
export const winterSchoolSchedule = [
  {
    day: 'DAY 1',
    date: 'Monday, 11 January 2027',
    rows: [
      { npt: '07:45 – 08:00', cst: '20:00 – 20:15', session: 'Registration', lead: '' },
      { npt: '08:00 – 09:00', cst: '20:15 – 21:15', session: 'Lecture: Artificial Intelligence in Oncology: Transforming Cancer Detection and Diagnosis (online)', lead: 'Prof. Dr. Oscar Eduardo Cigarroa Mayorga' },
      { npt: '09:00 – 09:15', cst: '21:15 – 21:30', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:15 – 10:00', cst: '21:30 – 22:15', session: 'Invited Speech (in person)', lead: 'TBD' },
      { npt: '10:00 – 10:15', cst: '22:15 – 22:30', session: 'Short Break', lead: '', isBreak: true },
      { npt: '10:15 – 11:00', cst: '22:30 – 23:15', session: 'Keynote Lecture (in person)', lead: 'Mr. Sriram Haridass, Country Representative UNFPA (Health Law)' },
      { npt: '11:00 – 11:30', cst: '23:15 – 23:45', session: 'Formal Inauguration Ceremony', lead: '' },
    ],
  },
  {
    day: 'DAY 2',
    date: 'Tuesday, 12 January 2027',
    rows: [
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Lecture: Functional Nanomaterials for Next-Generation Cancer Diagnostics (online)', lead: 'Prof. Dr. Yazmín Mariela Hernández Rodríguez' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 09:45', cst: '21:15 – 22:00', session: 'Keynote Lecture (in person)', lead: 'Prof. Dr. Syed Abdul Hamid, University of Dhaka (Health Economics)' },
      { npt: '09:45 – 10:00', cst: '22:00 – 22:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '10:00 – 10:45', cst: '22:15 – 23:00', session: 'Keynote Lecture (in person)', lead: 'Prof. Dr. Paras Nath Yadav, Tribhuvan University' },
      { npt: '14:00 – 17:00', cst: '—', session: 'Heritage Visit', lead: '' },
    ],
  },
  {
    day: 'DAY 3',
    date: 'Wednesday, 13 January 2027',
    rows: [
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Lecture: Decoding Cancer: Molecular Mechanisms, Biomarkers and Precision Medicine (online)', lead: 'Prof. Dr. María del Rosario Munguía Fuentes' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 09:45', cst: '21:15 – 22:00', session: 'Invited Speech (in person)', lead: 'TBD' },
      { npt: '09:45 – 10:00', cst: '22:00 – 22:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '10:00 – 10:45', cst: '22:15 – 23:00', session: 'Keynote Lecture (in person)', lead: 'Dr. Kathleen Rose Agres, National University of Singapore (Music and Health)' },
      { npt: '11:00 – 15:00', cst: '—', session: 'Hike', lead: '' },
    ],
  },
  {
    day: 'DAY 4',
    date: 'Thursday, 14 January 2027',
    rows: [
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Lecture: Nanomedicine in Oncology: Emerging Therapeutic Strategies (online)', lead: 'Dr. Elmer Joel Millán Casarrubias' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 09:45', cst: '21:15 – 22:00', session: 'Invited Speech (in person)', lead: 'TBD' },
      { npt: '09:45 – 10:00', cst: '22:00 – 22:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '10:00 – 10:45', cst: '22:15 – 23:00', session: 'Keynote Lecture (in person)', lead: 'Dr. Gaj Gurung, Harm Reduction International (Health Finance/ Economics)' },
      { npt: '19:00 – 21:00', cst: '—', session: 'Musical Night', lead: '' },
    ],
  },
  {
    day: 'DAY 5',
    date: 'Friday, 15 January 2027',
    rows: [
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Integrated Session: Sustainable Oncology: Mexican Environmental Regulations, Waste Management and Emerging Technologies for Pollution Control (online)', lead: 'Prof. Dr. Indira Torres Sandoval' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 09:45', cst: '21:15 – 22:00', session: 'Keynote Lecture (in person)', lead: 'Dr. Maxine Caws, Liverpool School of Tropical Medicine' },
      { npt: '09:45 – 10:15', cst: '22:00 – 22:30', session: 'Closing Ceremony', lead: '' },
    ],
  },
]

/* ---------- Institutes (logos live in /public/, add the files named below) ---------- */
export const institutes = {
  ipn: {
    short: 'IPN',
    name: 'Laboratory of Systems for Diagnosis and Treatment of Cancer (LSDTC)',
    sub: 'Instituto Politécnico Nacional, Mexico',
    url: 'https://www.ipn.mx/',
    logo: '/ipn.png',
  },
  nus: {
    short: '',
    name: 'National University of Singapore',
    sub: 'Singapore',
    url: 'https://www.nus.edu.sg/',
    logo: '/nus.png',
  },
  lshtm: {
    short: '',
    name: 'Liverpool School of Tropical Medicine',
    sub: 'Liverpool, England',
    url: 'https://lstmed.ac.uk/',
    logo: '/lstm.png',
  },
  unfpa: {
    short: '',
    name: 'UNFPA',
    sub: 'United Nations Population Fund',
    url: 'https://www.unfpa.org/',
    logo: '/unfpa.png',
  },
  hri: {
    short: '',
    name: 'Harm Reduction International',
    sub: 'London, United Kingdom',
    url: 'https://hri.global/',
    logo: '/hri.png',
  }
  
}

/* ---------- LSDTC instructors (photo: null -> initials avatar) ---------- */
export const instructors = {
  oscar: { surname: 'Cigarroa', name: 'Prof. Dr. Oscar Eduardo Cigarroa Mayorga', photo: oscarPhoto, pos: '50% 30%', day: 1 },
  yazmin: { surname: 'Hernández', name: 'Prof. Dr. Yazmín Mariela Hernández Rodríguez', photo: yazminPhoto, pos: '50% 40%', day: 2 },
  maria: { surname: 'Munguía', name: 'Prof. Dr. María del Rosario Munguía Fuentes', photo: mariaPhoto, pos: '50% 35%', day: 3 },
  elmer: { surname: 'Millán', name: 'Dr. Elmer Joel Millán Casarrubias', photo: elmerPhoto, pos: '50% 50%', day: 4 },
  indira: { surname: 'Torres', name: 'Prof. Dr. Indira Torres Sandoval', photo: indiraPhoto, pos: '50% 35%', day: 5 },
}

export const keynoteSpeakers = [
  { name: 'Dr. Gaj Gurung', role: 'Harm Reduction International', photo: gajPhoto, pos: '50% 30%' },
  { name: 'Dr. Kathleen Rose Agres', role: 'National University of Singapore', photo: kathleenPhoto, pos: '50% 30%' },
  { name: 'Dr. Maxine Caws', role: 'Liverpool School of Tropical Medicine', photo: maxinePhoto, pos: '50% 30%' },
  { name: 'Mr. Sriram Haridass', role: 'Country Representative, UNFPA', photo: sriramPhoto, pos: '50% 30%' },
  { name: 'Prof. Dr. Paras Nath Yadav', role: 'Tribhuvan University', photo: parasPhoto, pos: '50% 30%' },
  { name: 'Prof. Dr. Syed Abdul Hamid', role: 'University of Dhaka (Health Economics)', photo: syedPhoto, pos: '50% 30%' }
]

/* ---------- Detailed Academic Programme (from the Academic Programme Proposal) ---------- */
export const programme = [
  {
    id: 'day-1', day: 'Day 1', date: 'Monday, 11 January 2027',
    theme: 'Artificial Intelligence and Medical Imaging in Oncology',
    lead: 'oscar', assistant: 'Yeschúa López de la Rosa',
    sessions: [
      {
        label: 'Session 1', kind: 'Academic Lecture',
        title: 'Artificial Intelligence in Oncology: Transforming Cancer Detection and Diagnosis',
        mexico: '20:15 – 21:15', nepal: '08:00 – 09:00', minutes: 60,
        objective: 'Introduce AI fundamentals and their application to medical image processing for computer-assisted cancer detection and diagnosis.',
        contentTitle: 'Lecture content',
        content: [
          'Introduction to AI in healthcare',
          'Machine learning and deep learning fundamentals',
          'Medical image processing and analysis',
          'Convolutional neural networks in oncology',
          'Medical datasets, labeling and data quality',
          'AI for breast cancer detection',
          'Performance, explainability, bias and limitations',
          'Case study: IxChel-I.A. — Research and Development of an AI-Based Computer-Assisted Breast Cancer Diagnostic Platform',
        ],
      },
    ],
  },
  {
    id: 'day-2', day: 'Day 2', date: 'Tuesday, 12 January 2027',
    theme: 'Functional Nanomaterials and Cancer Diagnostics',
    lead: 'yazmin', assistant: 'Carlos Ricardo Martínez Álvarez',
    sessions: [
      {
        label: 'Session 1', kind: 'Academic Lecture',
        title: 'Functional Nanomaterials for Next-Generation Cancer Diagnostics',
        mexico: '20:00 – 21:00', nepal: '07:45 – 08:45', minutes: 60,
        objective: 'Understand how nanomaterial structure, composition and physicochemical properties enable innovative cancer diagnostic technologies.',
        contentTitle: 'Lecture content',
        content: [
          'Nanoscience and nanotechnology in oncology',
          'Biomedical nanomaterial classification',
          'Metallic and semiconductor nanomaterials: optical, electrical and surface properties',
          'Synthesis, structure, morphology and functional properties',
          'Surface functionalization and molecular recognition',
          'Optical, fluorescence-based and electrochemical detection',
          'Biosensors and cancer diagnostic platforms',
          'Sensitivity, selectivity and detection limits',
          'Emerging nanodiagnostic technologies',
        ],
      },
    ],
  },
  {
    id: 'day-3', day: 'Day 3', date: 'Wednesday, 13 January 2027',
    theme: 'Molecular Biology, Biomarkers and Precision Medicine',
    lead: 'maria', assistant: 'Natalia Escarpulli Ochoa',
    sessions: [
      {
        label: 'Session 1', kind: 'Academic Lecture',
        title: 'Decoding Cancer: Molecular Mechanisms, Biomarkers and Precision Medicine',
        mexico: '20:00 – 21:00', nepal: '07:45 – 08:45', minutes: 60,
        objective: 'Understand cancer molecular mechanisms and the role of biomarkers in detection, characterization and therapeutic selection.',
        contentTitle: 'Lecture content',
        content: [
          'Cellular and molecular cancer biology',
          'Hallmarks of cancer',
          'Genetic and epigenetic alterations',
          'Tumor microenvironment and heterogeneity',
          'Protein, DNA and RNA biomarkers',
          'Diagnostic, prognostic and predictive biomarkers',
          'Liquid biopsy and molecular detection',
          'Precision medicine applications',
          'Limitations and clinical implementation challenges',
        ],
      },
    ],
  },
  {
    id: 'day-4', day: 'Day 4', date: 'Thursday, 14 January 2027',
    theme: 'Nanomedicine and Emerging Therapeutic Strategies',
    lead: 'elmer', assistant: 'Josué Said Zerqueda Gordillo',
    sessions: [
      {
        label: 'Session 1', kind: 'Academic Lecture',
        title: 'Nanomedicine in Oncology: Emerging Therapeutic Strategies',
        mexico: '20:00 – 21:00', nepal: '07:45 – 08:45', minutes: 60,
        objective: 'Analyze nanomedicine strategies for cancer treatment, emphasizing encapsulation, delivery and controlled release of therapeutic agents.',
        contentTitle: 'Lecture content',
        content: [
          'Conventional treatments and limitations',
          'Nanomedicine fundamentals',
          'Lipid-based, polymeric and inorganic nanocarriers',
          'Passive and active tumor targeting',
          'Encapsulation and controlled release',
          'Stimuli-responsive delivery systems',
          'Biocompatibility, stability and toxicity',
          'Photodynamic and photothermal therapies',
          'Theranostics',
        ],
      },
    ],
  },
  {
    id: 'day-5', day: 'Day 5', date: 'Friday, 15 January 2027',
    theme: 'Environmental Health, Regulations and Sustainable Oncology',
    lead: 'indira', assistant: 'Seyzu Guadalupe Juárez Galindo',
    sessions: [
      {
        label: 'Session 1', kind: 'Integrated Lecture & Workshop',
        title: 'Sustainable Oncology: Mexican Environmental Regulations, Waste Management and Emerging Technologies for Pollution Control',
        mexico: '20:00 – 21:00', nepal: '07:45 – 08:45', minutes: 60,
        objective: 'Analyze environmental health and cancer, pollutant exposure, the environmental impact of oncology activities, Mexican waste regulations and nanomaterial-based remediation.',
        contentTitle: 'Lecture content',
        content: [
          'Environmental health and cancer prevention',
          'Pollutants and carcinogenic exposure',
          'Environmental impact of oncology research and healthcare',
          'Chemical, infectious and cytotoxic waste',
          'Emerging pharmaceutical pollutants',
          'Mexican hazardous waste classification and management',
          'Mexican wastewater discharge regulations',
          'Nanomaterials and advanced oxidation processes',
          'Photocatalysis for pharmaceutical pollutant degradation',
        ],
        references: [
          'LGPGIR — general framework for waste prevention and management.',
          'NOM-052-SEMARNAT-2005 — hazardous waste identification and classification.',
          'NOM-087-SEMARNAT-SSA1-2002 — infectious biological hazardous waste.',
          'NOM-001-SEMARNAT-2021 — wastewater discharges into nationally owned receiving bodies.',
        ],
        practical: {
          title: 'Integrated practical activity: Environmental Challenges in Oncology — Waste Management and Pollution Mitigation',
          note: 'Held within the 60-minute integrated session.',
          objective: 'Identify environmental challenges and propose waste management and remediation strategies using regulatory and technological considerations.',
          activities: [
            'Analyze a hypothetical oncology hospital',
            'Identify waste and pollutants',
            'Classify waste and identify applicable regulations',
            'Identify pharmaceutical pollutants in wastewater',
            'Select a conceptual remediation technology',
            'Discuss degradation efficiency, residual toxicity and sustainability',
          ],
        },
        approach: 'Case-based environmental problem-solving integrating chemistry, materials science, environmental engineering, public health and Mexican regulations.',
        outcome: 'Simplified matrix of waste types, applicable regulations and mitigation alternatives.',
        breakdown: [
          ['Environmental health and cancer', 10],
          ['Waste management and Mexican regulations', 15],
          ['Nanomaterials for remediation', 15],
          ['Practical activity', 15],
          ['Conclusions', 5],
        ],
      },
    ],
  },
]

export const programmeInfo = [
  ['Teaching methodology', 'Active interdisciplinary learning combines lectures, guided demonstrations, case studies, experimental data interpretation and conceptual design. Each instructor is supported by a teaching assistant. Online workshops use accessible digital tools, public or simulated datasets and worksheets, without specialized experimental infrastructure.'],
  ['Teaching language', 'English.'],
  ['Learning resources', 'Educational materials, selected scientific references, guided worksheets, case studies and public or simulated datasets to support the interactive learning activities.'],
]
