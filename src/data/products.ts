export type SeverityLevel = 'Normal' | 'Warning' | 'Critical';

export interface EnterpriseProduct {
  id: string;
  number: string;
  badge: string;
  category: string;
  name: string;
  tagline: string;
  idealFor: string;
  features: string[];
  stack: string[];
  metricsLabel: string;
  metricsValue: string;
}

export interface AiCctvProduct {
  id: string;
  number: string;
  name: string;
  dashboardName: string;
  severity: SeverityLevel;
  description: string;
  typicalUse: string;
  capabilities: string[];
  disclaimer: string;
  simulatedTelemetry: {
    cameraId: string;
    zone: string;
    primaryMetricLabel: string;
    primaryMetricValue: string;
    statusText: string;
  };
}

export const ENTERPRISE_PRODUCTS: EnterpriseProduct[] = [
  {
    id: 'ai-smart-cctv-attendance',
    number: '01',
    badge: 'AI VISION',
    category: 'Workplace Security',
    name: 'AI Smart CCTV Attendance System',
    tagline:
      'Turn existing compatible IP cameras into an automated, touch-free biometric attendance & entry/exit analytics platform with live photo verification.',
    idealFor: 'Offices, Workplaces, Factories & Commercial Facilities',
    features: [
      'Touch-Free Face Recognition',
      'Automatic Entry & Exit Tracking',
      'Working-Hours Calculation',
      'Live Dashboard & Photo Proof',
    ],
    stack: ['Python', 'Computer Vision', 'RTSP / NVR', 'React 19', 'PostgreSQL'],
    metricsLabel: 'VERIFICATION',
    metricsValue: 'Live Photo Proof',
  },
  {
    id: 'shm-hrms',
    number: '02',
    badge: 'WORKFORCE OS',
    category: 'People & Productivity',
    name: 'SHM HRMS',
    tagline:
      'Unified workforce operations suite combining AI face-recognition attendance, geo-fenced mobile check-ins, dynamic shift rosters, and automated payroll.',
    idealFor: 'Growing Organizations & Enterprises',
    features: [
      'Employee Management',
      'Face Recognition Attendance',
      'Geo-Fenced Attendance',
      'Leave & Shift Management',
      'Payroll & Payslips',
    ],
    stack: ['React 19', 'TypeScript', 'Node.js', 'Flutter', 'MySQL / PostgreSQL'],
    metricsLabel: 'SCOPE',
    metricsValue: 'End-to-End HR & Payroll',
  },
  {
    id: 'school-management-system',
    number: '03',
    badge: 'EDUTECH SUITE',
    category: 'Education Management',
    name: 'School Management System',
    tagline:
      'Complete academic & campus operations hub managing admissions, classroom allocations, automated fee gateways, and examination report workflows.',
    idealFor: 'Schools, Colleges & Educational Institutions',
    features: [
      'Student Information & Admissions Vault',
      'Dynamic Timetable & Classroom Allocation',
      'Automated Fee Billing & Payment Gateway',
      'Examinations, Grading & Report Cards',
    ],
    stack: ['Next.js', 'TypeScript', 'PHP 8.3', 'Payment APIs', 'AWS'],
    metricsLabel: 'MODULES',
    metricsValue: 'Admissions to Alumni',
  },
  {
    id: 'hospital-management-system',
    number: '04',
    badge: 'HEALTHCARE OS',
    category: 'Clinical Operations',
    name: 'Hospital Management System',
    tagline:
      'HIPAA-aligned clinical operations system orchestrating OPD/IPD patient queues, EMR/EHR records, diagnostic telemetry, and pharmacy inventory.',
    idealFor: 'Hospitals, Clinics & Diagnostic Centers',
    features: [
      'OPD & IPD Patient Flow Management',
      'Electronic Medical Records (EMR / EHR)',
      'Laboratory & Radiology Telemetry',
      'Pharmacy & Medical Inventory Control',
    ],
    stack: ['React 19', 'Python', 'PostgreSQL', 'Redis', 'HIPAA Security'],
    metricsLabel: 'COMPLIANCE',
    metricsValue: 'HIPAA Ready',
  },
];

export const AI_CCTV_PRODUCTS: AiCctvProduct[] = [
  {
    id: 'desk-tracker',
    number: '01',
    name: 'Employee Desk Detection',
    dashboardName: 'Desk Tracker',
    severity: 'Normal',
    description: 'Monitor desk occupancy and attendance patterns in suitable office environments.',
    typicalUse: 'Property management office',
    capabilities: [
      'Shows who is at their desk and who is away',
      'Records arrival time, breaks and total hours each day',
      'Displays live desk occupancy status',
      'Shows daily activity summaries',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-OFC-04',
      zone: 'Desk Zone B',
      primaryMetricLabel: 'Active Desks',
      primaryMetricValue: '18 / 22',
      statusText: 'Shift active · Normal occupancy',
    },
  },
  {
    id: 'loiter-alert',
    number: '02',
    name: 'Loitering Detection',
    dashboardName: 'Loiter Alert',
    severity: 'Warning',
    description: 'Detect when a person remains in a configured area longer than the set threshold.',
    typicalUse: 'Main entrance',
    capabilities: [
      'Configurable monitored zones',
      'Configurable loitering duration',
      'Alert with a captured image',
      'Live elapsed-time indicator',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-ENT-01',
      zone: 'North Lobby Gate',
      primaryMetricLabel: 'Dwell Elapsed',
      primaryMetricValue: '04m 18s',
      statusText: 'Threshold 180s exceeded',
    },
  },
  {
    id: 'restricted-area',
    number: '03',
    name: 'Restricted Area Detection',
    dashboardName: 'Restricted Area',
    severity: 'Critical',
    description: 'Alert when a person enters a designated no-entry zone.',
    typicalUse: 'Electrical rooms',
    capabilities: [
      'Configurable restricted zones',
      'Event image',
      'Immediate event notification',
      'Optional monitoring schedules for selected hours',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-UTL-09',
      zone: 'HV Switchgear Room',
      primaryMetricLabel: 'Zone State',
      primaryMetricValue: 'BREACH',
      statusText: 'After-hours entry · Snapshot captured',
    },
  },
  {
    id: 'line-guard',
    number: '04',
    name: 'Line Crossing Detection',
    dashboardName: 'Line Guard',
    severity: 'Normal',
    description: 'Monitor people crossing a configured virtual line.',
    typicalUse: 'Main entrance gates',
    capabilities: [
      'Counts people entering and exiting',
      'Configurable crossing lines',
      'Optional alerts for each crossing',
      'Directional count visualisation',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-GATE-02',
      zone: 'Perimeter Turnstile',
      primaryMetricLabel: 'In / Out Flow',
      primaryMetricValue: '412 / 389',
      statusText: 'Virtual boundary armed',
    },
  },
  {
    id: 'fall-alert',
    number: '05',
    name: 'Fall Detection',
    dashboardName: 'Fall Alert',
    severity: 'Critical',
    description: 'Detect a person falling or lying on the floor and raise an alert for review.',
    typicalUse: 'Common corridors',
    capabilities: [
      'Event notification',
      'Before-and-after event images, when available',
      'Incident timestamp',
      'Response-time display',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-COR-07',
      zone: 'Level 3 East Corridor',
      primaryMetricLabel: 'Posture Alert',
      primaryMetricValue: '1.8s Trigger',
      statusText: 'Before/after frames queued for triage',
    },
  },
  {
    id: 'fight-alert',
    number: '06',
    name: 'Fight Detection',
    dashboardName: 'Fight Alert',
    severity: 'Critical',
    description: 'Detect movements classified as potential fighting or violent incidents.',
    typicalUse: 'Parking areas',
    capabilities: [
      'Alert within the configured detection workflow',
      'Incident timestamp',
      'Short incident video clip, where supported',
      'Captured event image',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-PKG-11',
      zone: 'Basement Bay B2',
      primaryMetricLabel: 'Motion Spike',
      primaryMetricValue: 'Priority P1',
      statusText: 'Short incident clip archived',
    },
  },
  {
    id: 'left-object',
    number: '07',
    name: 'Abandoned Object Detection',
    dashboardName: 'Left Object',
    severity: 'Warning',
    description: 'Detect an object left unattended beyond a configured threshold and track when it is picked up again.',
    typicalUse: 'Reception areas',
    capabilities: [
      'Configurable unattended duration',
      'Event image',
      'Object status',
      'Alerts when configured conditions are met',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-REC-01',
      zone: 'Main Reception Desk',
      primaryMetricLabel: 'Unattended Timer',
      primaryMetricValue: '06m 40s',
      statusText: 'Static parcel tracked in ROI',
    },
  },
  {
    id: 'theft-guard',
    number: '08',
    name: 'Theft Detection',
    dashboardName: 'Theft Guard',
    severity: 'Critical',
    description: 'Monitor configured objects and alert when one is detected as removed from its designated position.',
    typicalUse: 'Property management offices',
    capabilities: [
      'Configured objects of interest',
      'Event image',
      'Timestamped alert',
      'Historical incident records',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-STR-05',
      zone: 'Valuables & Tool Crib',
      primaryMetricLabel: 'Asset Anchor',
      primaryMetricValue: '1 Asset Missing',
      statusText: 'Designated anchor state changed',
    },
  },
  {
    id: 'safety-gear',
    number: '09',
    name: 'Safety Gear / PPE Detection',
    dashboardName: 'Safety Gear',
    severity: 'Warning',
    description: 'Detect configured personal protective equipment requirements such as helmets and safety vests.',
    typicalUse: 'Active construction projects',
    capabilities: [
      'Helmet compliance detection',
      'Safety-vest compliance detection',
      'Event alerts',
      'Daily compliance percentage',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-IND-03',
      zone: 'Assembly Floor Sector A',
      primaryMetricLabel: 'PPE Compliance',
      primaryMetricValue: '96.4%',
      statusText: '2 missing vest flags logged today',
    },
  },
  {
    id: 'people-count',
    number: '10',
    name: 'People Counting / Crowd Detection',
    dashboardName: 'People Count',
    severity: 'Warning',
    description: 'Count people visible to configured cameras and flag when a crowd threshold is exceeded.',
    typicalUse: 'Clubhouse entrances',
    capabilities: [
      'Camera-wise people counts',
      'Real-time dashboard visualisation',
      'Configurable crowd threshold',
      'Threshold-exceeded alert',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-CLB-01',
      zone: 'Clubhouse Atrium',
      primaryMetricLabel: 'Live Headcount',
      primaryMetricValue: '54 / 50 Cap',
      statusText: 'Capacity alert · Review threshold',
    },
  },
  {
    id: 'animal-watch',
    number: '11',
    name: 'Animal Detection',
    dashboardName: 'Animal Watch',
    severity: 'Warning',
    description: 'Detect configured animal classes appearing in monitored areas.',
    typicalUse: 'Property boundaries',
    capabilities: [
      'Animal detection events',
      'Captured event images',
      'Event notifications',
      'Historical records',
    ],
    disclaimer: 'Simulated demo footage. Results depend on camera placement, lighting and configuration.',
    simulatedTelemetry: {
      cameraId: 'CAM-PRM-08',
      zone: 'West Boundary Wall',
      primaryMetricLabel: 'Boundary Alert',
      primaryMetricValue: '2 Events',
      statusText: 'Perimeter animal class logged',
    },
  },
];

export const OFFERING_VALUE_PROPS = [
  {
    number: '01',
    title: 'Real-time event detection and alerts',
    description: 'Alerts carry an image, camera ID, timestamp and configured severity.',
  },
  {
    number: '02',
    title: 'Centralised camera monitoring',
    description: 'One operator view across locations, products and cameras.',
  },
  {
    number: '03',
    title: 'Historical records and daily reports',
    description: 'Searchable event history with exportable daily summaries.',
  },
  {
    number: '04',
    title: 'Configurable to your requirements',
    description: 'Zones, thresholds, schedules and priorities per camera.',
  },
];
