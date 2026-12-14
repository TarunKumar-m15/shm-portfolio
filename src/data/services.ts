export interface ServiceItem {
  number: string;
  name: string;
  description: string;
  category: 'Digital Service' | 'Physical Infrastructure';
  practiceArea: string;
  technologies: string[];
}

export interface PracticeArea {
  id: string;
  number: string;
  title: string;
  summary: string;
  serviceNames: string[];
  technologies: string[];
}

export interface CoverageCapability {
  title: string;
  tag: string;
  description: string;
  useCases: string[];
  relatedDashboard?: string;
}

export interface CoverageArea {
  id: string;
  number: string;
  label: string;
  shortLabel: string;
  summary: string;
  note: string;
  ctaLabel: string;
  items: CoverageCapability[];
}

export interface LocationGroup {
  title: string;
  locations: string[];
  pairedWith: string;
}

export const ALL_27_SERVICES: ServiceItem[] = [
  // 12 Digital Services
  {
    number: '01',
    name: 'Cyber Security',
    description: 'Assessment, hardening and monitoring for applications, networks and camera estates.',
    category: 'Digital Service',
    practiceArea: 'Security, Access & Surveillance',
    technologies: ['OWASP Hardening', 'VAPT / Kali Linux', 'OAuth2', 'CSP Headers', 'ISO-27001'],
  },
  {
    number: '02',
    name: 'Cloud Infrastructure',
    description: 'Design, migration and managed hosting on public or private cloud.',
    category: 'Digital Service',
    practiceArea: 'Cloud, Networks & Data Infrastructure',
    technologies: ['AWS VPC', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
  },
  {
    number: '03',
    name: 'Enterprise Software',
    description: 'Back-office, operations and management systems built to your workflow.',
    category: 'Digital Service',
    practiceArea: 'Software & Web Engineering',
    technologies: ['Python', 'Go Services', 'C# / Java', 'PHP 8.3', 'PostgreSQL'],
  },
  {
    number: '04',
    name: 'Web Applications',
    description: 'Dashboards, portals and operator tools on modern web stacks.',
    category: 'Digital Service',
    practiceArea: 'Software & Web Engineering',
    technologies: ['React 19', 'TypeScript', 'Next.js', 'Vite Edge', 'Tailwind CSS'],
  },
  {
    number: '05',
    name: 'Mobile Apps',
    description: 'Resident, guard and manager apps for Android and iOS.',
    category: 'Digital Service',
    practiceArea: 'Software & Web Engineering',
    technologies: ['Flutter', 'React Native', 'iOS (Swift)', 'Android (Kotlin)'],
  },
  {
    number: '06',
    name: 'AI Solutions',
    description: 'Computer vision, language models and custom detection products.',
    category: 'Digital Service',
    practiceArea: 'AI, Automation & Advisory',
    technologies: ['LLM Pipelines', 'RAG Systems', 'Vector Search', 'Python / ML', 'Computer Vision'],
  },
  {
    number: '07',
    name: 'Business Automation',
    description: 'Automated approvals, reporting and routing across your tools.',
    category: 'Digital Service',
    practiceArea: 'AI, Automation & Advisory',
    technologies: ['Workflow Engines', 'Cron Engines', 'REST APIs', 'Webhook Routing'],
  },
  {
    number: '08',
    name: 'Digital Transformation',
    description: 'Moving paper and legacy processes onto connected digital systems.',
    category: 'Digital Service',
    practiceArea: 'AI, Automation & Advisory',
    technologies: ['Legacy Linkers', 'Cloud Migration', 'MySQL / PostgreSQL', 'Redis Cache'],
  },
  {
    number: '09',
    name: 'IT Consulting',
    description: 'Technology strategy, architecture reviews and vendor selection.',
    category: 'Digital Service',
    practiceArea: 'AI, Automation & Advisory',
    technologies: ['Enterprise Architecture', 'GDPR / HIPAA Audits', 'ISO-27001 Governance'],
  },
  {
    number: '10',
    name: 'E-Commerce Solutions',
    description: 'Online stores, payments and order management integrations.',
    category: 'Digital Service',
    practiceArea: 'Software & Web Engineering',
    technologies: ['Shopify Plus', 'WooCommerce', 'Payment APIs', 'Next.js Commerce'],
  },
  {
    number: '11',
    name: 'UI/UX Design',
    description: 'Research, interface design and design systems for web and mobile.',
    category: 'Digital Service',
    practiceArea: 'Design, Growth & Turnkey Solutions',
    technologies: ['Figma Prototypes', 'Design Tokens', 'Accessibility Systems'],
  },
  {
    number: '12',
    name: 'SEO & Analytics',
    description: 'Search visibility, tracking setup and performance reporting.',
    category: 'Digital Service',
    practiceArea: 'Design, Growth & Turnkey Solutions',
    technologies: ['Core Web Vitals', 'Schema Markup', 'Lighthouse 100', 'Telemetry'],
  },

  // 15 Physical Infrastructure Services
  {
    number: '13',
    name: 'Turnkey Projects',
    description: 'End-to-end design, supply, installation, and commissioning of integrated site solutions.',
    category: 'Physical Infrastructure',
    practiceArea: 'Design, Growth & Turnkey Solutions',
    technologies: ['Site Survey', 'End-to-End Integration', 'Commissioning & SLA'],
  },
  {
    number: '14',
    name: 'Surveillance',
    description: 'CCTV coverage planning, camera supply, installation and NVR setup.',
    category: 'Physical Infrastructure',
    practiceArea: 'Security, Access & Surveillance',
    technologies: ['4K IP Cameras', 'H.265+', 'NVR & SAN Arrays', 'Hikvision / Dahua / CP PLUS'],
  },
  {
    number: '15',
    name: 'Intrusion Detection',
    description: 'Perimeter sensors, alarm panels and integration with monitoring.',
    category: 'Physical Infrastructure',
    practiceArea: 'Security, Access & Surveillance',
    technologies: ['Thermal Sensors', 'Laser / IR Tripwires', 'Vibration Sensors'],
  },
  {
    number: '16',
    name: 'Access Control',
    description: 'Card, biometric and boom-barrier systems for gates, lifts and doors.',
    category: 'Physical Infrastructure',
    practiceArea: 'Security, Access & Surveillance',
    technologies: ['Biometric Terminals', 'RFID Readers', 'Turnstiles', 'Boom Barriers'],
  },
  {
    number: '17',
    name: 'Fire Fighting',
    description: 'Hydrants, sprinklers and suppression systems to applicable codes.',
    category: 'Physical Infrastructure',
    practiceArea: 'Wireless, Power & Safety Systems',
    technologies: ['FM200 Gas Suppression', 'Novec 1230', 'Hydrants & Sprinklers'],
  },
  {
    number: '18',
    name: 'Servers & Storage',
    description: 'Server rooms, racks and storage sized for video retention and IT loads.',
    category: 'Physical Infrastructure',
    practiceArea: 'Cloud, Networks & Data Infrastructure',
    technologies: ['Dell / HP Enterprise', 'RAID Arrays', 'SAN / NAS Vaults', 'Seagate / Toshiba'],
  },
  {
    number: '19',
    name: 'Switches & Routing',
    description: 'Managed switching, routing and segmentation for CCTV and IT traffic.',
    category: 'Physical Infrastructure',
    practiceArea: 'Cloud, Networks & Data Infrastructure',
    technologies: ['Cisco / RUCKUS', 'L2/L3 Switches', '10GbE SFP+', 'VLAN Segmentation'],
  },
  {
    number: '20',
    name: 'Network Infrastructure',
    description: 'Structured cabling, fibre backbone and patching across the property.',
    category: 'Physical Infrastructure',
    practiceArea: 'Cloud, Networks & Data Infrastructure',
    technologies: ['Cat6A / Cat7 Shielded', 'Armored Fiber Backbone', 'Fluke Certification'],
  },
  {
    number: '21',
    name: 'Wireless Technology',
    description: 'Campus Wi-Fi and point-to-point links for remote cameras and gates.',
    category: 'Physical Infrastructure',
    practiceArea: 'Wireless, Power & Safety Systems',
    technologies: ['Wi-Fi 6 / 7 Mesh', 'PTP / PTMP RF Bridges', 'VoIP & SIP Trunks'],
  },
  {
    number: '22',
    name: 'Electrical & Electronics',
    description: 'Power distribution, UPS backup and earthing for security systems.',
    category: 'Physical Infrastructure',
    practiceArea: 'Wireless, Power & Safety Systems',
    technologies: ['Online UPS & Battery Banks', 'Automated Transfer Switches', 'PDUs & Earthing'],
  },
  {
    number: '23',
    name: 'Logistics & GPS',
    description: 'Vehicle tracking, fleet telematics and asset location systems.',
    category: 'Physical Infrastructure',
    practiceArea: 'Design, Growth & Turnkey Solutions',
    technologies: ['GPS Fleet Telematics', 'Barcode Scanners', 'Fixed RFID Docks', 'Conveyor Sensors'],
  },
  {
    number: '24',
    name: 'Fire Alarm Safety',
    description: 'Detectors, panels and evacuation alerting with integration to control rooms.',
    category: 'Physical Infrastructure',
    practiceArea: 'Wireless, Power & Safety Systems',
    technologies: ['Addressable Fire Panels', 'Optical Smoke Detectors', 'Heat Detectors'],
  },
  {
    number: '25',
    name: 'Public Address Systems',
    description: 'Zone-based announcements and emergency voice alarm across the site.',
    category: 'Physical Infrastructure',
    practiceArea: 'Wireless, Power & Safety Systems',
    technologies: ['Ahuja Radios', 'Zone PA Amplifiers', 'Emergency Voice Evac'],
  },
  {
    number: '26',
    name: 'Hardware & Tools',
    description: 'Supply of certified hardware, mounts, enclosures and field tools.',
    category: 'Physical Infrastructure',
    practiceArea: 'Wireless, Power & Safety Systems',
    technologies: ['Fiber Fusion Splicers', 'OTDR Testing Kits', 'Ethernet Certifiers'],
  },
  {
    number: '27',
    name: 'Civil Works',
    description: 'Trenching, poles, foundations and enclosures for outdoor installations.',
    category: 'Physical Infrastructure',
    practiceArea: 'Design, Growth & Turnkey Solutions',
    technologies: ['Duct Trenching', 'Camera Poles & Mast Foundations', 'Weatherproof Enclosures'],
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'software-web',
    number: '01',
    title: 'Software & Web Engineering',
    summary:
      'Custom enterprise platforms, React 19 & Next.js web applications, native/Flutter mobile apps, and high-conversion commerce builds.',
    serviceNames: ['Enterprise Software Development', 'Custom Web Applications', 'Mobile Applications', 'E-Commerce Solutions'],
    technologies: ['React 19', 'TypeScript', 'Next.js', 'Flutter', 'Node.js', 'Go', 'PHP 8.3', 'Shopify Plus'],
  },
  {
    id: 'ai-automation',
    number: '02',
    title: 'AI, Automation & Advisory',
    summary:
      'Computer vision pipelines, custom LLM & RAG intelligence, business workflow automation, and executive digital transformation consulting.',
    serviceNames: ['AI Solutions', 'Business Automation', 'Digital Transformation', 'IT Consulting'],
    technologies: ['Python / ML', 'LLM Pipelines', 'RAG Systems', 'Vector Search', 'Workflow Engines'],
  },
  {
    id: 'security-surveillance',
    number: '03',
    title: 'Security, Access & Surveillance',
    summary:
      'Zero-trust cybersecurity auditing alongside 4K IP CCTV networks, perimeter intrusion detection, and biometric/RFID access control.',
    serviceNames: ['Cyber Security', 'CCTV & Video Surveillance', 'Intrusion Detection Systems', 'Access Control & Biometrics'],
    technologies: ['OWASP / VAPT', 'Kali Linux', '4K IP & H.265+', 'Laser Tripwires', 'Biometric & RFID'],
  },
  {
    id: 'cloud-networks',
    number: '04',
    title: 'Cloud, Networks & Data Infrastructure',
    summary:
      'AWS & GCP cloud fabrics, enterprise L2/L3 switching, 10GbE fiber backbones, and redundant RAID/SAN data & NVR storage vaults.',
    serviceNames: ['Cloud Infrastructure', 'Networking & Telephony Solutions', 'Enterprise Switches & Storage', 'Network & Cabling Infrastructure'],
    technologies: ['AWS / GCP', 'Docker & K8s', 'Cisco / RUCKUS', '10GbE SFP+', 'Cat6A & Fiber'],
  },
  {
    id: 'wireless-power-safety',
    number: '05',
    title: 'Wireless, Power & Safety Systems',
    summary:
      'Campus Wi-Fi 6/7 & RF point-to-point links, online UPS/ATS power plants, FM200 fire suppression, PA voice alarms, and field instrumentation.',
    serviceNames: ['Wireless & RF Communications', 'Electrical & Electronic Systems', 'Fire Safety & Suppression Systems', 'Industrial Hardware & Tools'],
    technologies: ['Wi-Fi 6 / 7', 'PTP RF Bridges', 'Online UPS & ATS', 'FM200 / Novec 1230', 'OTDR & Splicers'],
  },
  {
    id: 'design-turnkey',
    number: '06',
    title: 'Design, Growth & Turnkey Solutions',
    summary:
      'Research-driven UI/UX systems, Core Web Vitals & SEO engineering, GPS logistics telematics, and civil-to-cloud turnkey deployments.',
    serviceNames: ['UI/UX & Interactive Design', 'Technical SEO & Web Analytics', 'Logistics & Supply Chain Systems', 'Turnkey Projects'],
    technologies: ['Figma', 'Lighthouse 100', 'GPS Telematics', 'RFID Docks', 'Turnkey Civil & Commissioning'],
  },
];

export const COVERAGE_AREAS: CoverageArea[] = [
  {
    id: 'employee-hr',
    number: '01',
    label: 'Employee & HR Monitoring',
    shortLabel: '01 · Employee & HR',
    summary: 'Occupancy, entry/exit and movement events that help HR and facility teams understand how people use a workplace.',
    note: 'AI-assisted occupancy and entry/exit events are observations for review, not verified attendance. Verified attendance needs a system of record such as access control or HR software. Face recognition and identity matching require appropriate implementation, employee notice and a privacy review before use.',
    ctaLabel: 'Request an assessment',
    items: [
      {
        title: 'Employee attendance detection',
        tag: 'HR & Access',
        description:
          'Raises desk-occupancy events such as arrival, breaks and time present, as observed by a configured desk camera, for a supervisor to review alongside the official attendance record.',
        useCases: ['Property management offices', 'Security control-room desks', 'Facility helpdesk counters'],
        relatedDashboard: 'Desk Tracker',
      },
      {
        title: 'Entry and exit tracking',
        tag: 'HR & Access',
        description:
          'Counts directional crossings of a configured virtual line at a door or gate. It records that a crossing happened, not who crossed.',
        useCases: ['Main entrance gates', 'Floor access points', 'Designated entry and exit lanes'],
        relatedDashboard: 'Line Guard',
      },
      {
        title: 'Employee crowd monitoring',
        tag: 'HR & Access',
        description:
          'Counts people visible in a configured area and raises an alert for review when a set threshold is exceeded.',
        useCases: ['Shift changeover areas', 'Canteens at peak hours', 'Assembly points during drills'],
        relatedDashboard: 'People Count',
      },
      {
        title: 'Restricted-area access monitoring',
        tag: 'HR & Access',
        description:
          'Raises an alert when a person enters a designated no-entry zone, with optional schedules so authorised maintenance windows pass without alerts.',
        useCases: ['Server and records rooms', 'Finance and HR offices after hours', 'Plant rooms'],
        relatedDashboard: 'Restricted Area',
      },
      {
        title: 'Late arrival / early departure detection',
        tag: 'HR & Access',
        description:
          'Compares desk or entry events against a configured shift schedule and flags exceptions for HR to review with the employee and the attendance record.',
        useCases: ['Shift-based operations', 'Control-room rosters', 'Contractor shift compliance'],
      },
      {
        title: 'Employee movement monitoring',
        tag: 'HR & Access',
        description:
          'Records zone-to-zone presence across several cameras, limited to areas where monitoring is expected and notified.',
        useCases: ['Movement between production halls', 'Access to restricted floors', 'Evacuation route checks'],
      },
      {
        title: 'Face recognition / employee identification',
        tag: 'HR & Access',
        description:
          'Matches a detected face against an enrolled employee list and presents the candidate match for human confirmation. Requires enrolment consent, employee notice and a privacy review.',
        useCases: ['Staff-only entrances', 'High-security office zones', 'Visitor desks'],
      },
      {
        title: 'Visitor identification',
        tag: 'HR & Access',
        description:
          'Flags people who are not on the enrolled staff list so reception or security can greet and register them. Subject to the same notice and privacy requirements as face recognition.',
        useCases: ['Reception areas', 'Visitor entrances', 'Campus gates'],
      },
    ],
  },
  {
    id: 'security-monitoring',
    number: '02',
    label: 'Security Monitoring',
    shortLabel: '02 · Security',
    summary: 'Event detection that gives a control room something specific to look at, instead of a wall of live feeds.',
    note: 'Every detection is an alert for human review. It is not a guaranteed identification and not proof of wrongdoing. Operators verify on the live view and record the outcome.',
    ctaLabel: 'Request an assessment',
    items: [
      {
        title: 'Loitering detection',
        tag: 'Security',
        description:
          'Raises an alert when a person remains in a configured zone beyond a set duration, with a captured image for the operator to review.',
        useCases: ['Main entrances after hours', 'Basement and parking access', 'Staircases and landings'],
        relatedDashboard: 'Loiter Alert',
      },
      {
        title: 'Intrusion detection',
        tag: 'Security',
        description: 'Raises an alert when a person enters a restricted polygon, optionally only during scheduled hours.',
        useCases: ['Rooftops and plant areas', 'Construction zones', 'Closed floors at night'],
        relatedDashboard: 'Restricted Area',
      },
      {
        title: 'Abandoned object detection',
        tag: 'Security',
        description: 'Flags an object left unattended beyond a configured threshold and notes when it is picked up again.',
        useCases: ['Lobbies and waiting areas', 'Transit and campus concourses', 'Retail entrances'],
        relatedDashboard: 'Left Object',
      },
      {
        title: 'Theft-related object-removal alerts',
        tag: 'Security',
        description:
          'Raises an alert when a configured object is no longer detected at its designated position, so staff can check whether the removal was authorised.',
        useCases: ['Display and sample counters', 'Tool cribs and stores', 'Cash and valuables rooms'],
        relatedDashboard: 'Theft Guard',
      },
      {
        title: 'Potential violence / fighting detection',
        tag: 'Security',
        description:
          'Flags movement patterns classified as a possible fight for immediate review. The operator confirms on the live view before responding.',
        useCases: ['Common areas and lobbies', 'Parking and loading areas', 'Campus gathering points'],
        relatedDashboard: 'Fight Alert',
      },
      {
        title: 'Door / gate monitoring',
        tag: 'Security',
        description: 'Counts crossings at doors and gates and can raise an alert for each crossing during selected hours.',
        useCases: ['Perimeter gates', 'Fire-exit doors', 'Loading-bay shutters'],
        relatedDashboard: 'Line Guard',
      },
      {
        title: 'Perimeter security',
        tag: 'Security',
        description:
          'Applies line-crossing and restricted-zone rules along a boundary so a crossing raises an alert for review. Effectiveness depends on camera placement, lighting and field of view.',
        useCases: ['Factory and warehouse boundaries', 'Residential community walls', 'Campus fences'],
        relatedDashboard: 'Line Guard',
      },
      {
        title: 'Unauthorized person detection',
        tag: 'Security',
        description:
          'Flags presence in a zone outside permitted hours, or presence without a matching access-control event, for security to verify.',
        useCases: ['Offices after hours', 'Server rooms', 'Restricted production lines'],
      },
      {
        title: 'Tailgating detection',
        tag: 'Security',
        description:
          'Flags more than one person passing through an access point for a single access event, using the door or turnstile controller signal.',
        useCases: ['Turnstile lobbies', 'Data-centre doors', 'Secure staff entrances'],
      },
      {
        title: 'Suspicious activity indicators',
        tag: 'Security',
        description:
          'Surfaces combinations of loitering, restricted-zone and off-hours events for review. Rules are agreed per site and indicate something to check, not a conclusion.',
        useCases: ['Parking areas at night', 'ATM and cash lobbies', 'Perimeter blind spots'],
      },
      {
        title: 'Weapon detection',
        tag: 'Security',
        description:
          'Flags objects classified as a possible weapon for immediate operator verification. Uses a dedicated model and a site-specific validation period before operational use.',
        useCases: ['Screened entrances', 'Reception lobbies', 'Event venues'],
      },
      {
        title: 'Emergency situation detection',
        tag: 'Security',
        description:
          'Combines fall, fight, fire/smoke and crowd signals into one emergency workflow so the right people are notified and the response is recorded.',
        useCases: ['Multi-building campuses', 'Industrial plants', 'Large residential communities'],
      },
    ],
  },
  {
    id: 'workplace-safety',
    number: '03',
    label: 'Workplace Safety',
    shortLabel: '03 · Workplace Safety',
    summary: 'Safety-related events in factories, warehouses, sites and common areas, raised quickly enough to matter.',
    note: 'Video-based safety alerts support, and never replace, certified fire-detection, access-control and building-safety systems. Camera, sensor and building-system requirements are confirmed during a site assessment.',
    ctaLabel: 'Request an assessment',
    items: [
      {
        title: 'PPE detection: helmets, safety vests and supported protective equipment',
        tag: 'Workplace Safety',
        description:
          'Checks people in a monitored area against configured PPE requirements and flags apparent non-compliance for a supervisor to confirm.',
        useCases: ['Production floors', 'Construction sites', 'Warehouse loading areas'],
        relatedDashboard: 'Safety Gear',
      },
      {
        title: 'Slip / fall detection',
        tag: 'Workplace Safety',
        description:
          'Flags posture classified as a fall or a person lying down, with before/after frames where available, so help can be dispatched quickly.',
        useCases: ['Corridors and stairwells', 'Senior-living common areas', 'Shop floors'],
        relatedDashboard: 'Fall Alert',
      },
      {
        title: 'Hazard-zone monitoring',
        tag: 'Workplace Safety',
        description: 'Raises an alert when a person enters a designated hazard zone such as an electrical room, generator area or rooftop.',
        useCases: ['Electrical and generator rooms', 'Rooftops', 'Maintenance pits'],
        relatedDashboard: 'Restricted Area',
      },
      {
        title: 'Blocked-exit detection',
        tag: 'Workplace Safety',
        description: 'Flags an object left in an exit zone beyond a configured time so it can be cleared.',
        useCases: ['Emergency exits', 'Fire-exit corridors', 'Loading-bay escape routes'],
        relatedDashboard: 'Left Object',
      },
      {
        title: 'Emergency-exit monitoring',
        tag: 'Workplace Safety',
        description:
          'Records door-open and crossing events at emergency exits and raises alerts during selected hours, using the door contact or access-control signal where fitted.',
        useCases: ['Office fire exits', 'Warehouse side doors', 'Campus stairwell exits'],
      },
      {
        title: 'Unsafe-behaviour indicators',
        tag: 'Workplace Safety',
        description:
          'Applies zone rules defined with the safety officer, such as people in vehicle lanes or under lifted loads, and flags events for review.',
        useCases: ['Forklift lanes', 'Crane and hoist areas', 'Conveyor zones'],
      },
      {
        title: 'Accident-related detection',
        tag: 'Workplace Safety',
        description: 'Combines fall, crowd and restricted-zone events into an incident record for the safety team to review and act on.',
        useCases: ['Production halls', 'Logistics yards', 'Construction sites'],
      },
      {
        title: 'Fire and smoke detection',
        tag: 'Workplace Safety',
        description:
          'Flags visible smoke or flame for operator verification, or relays alarms from the fire panel into the same alert workflow. Supplements certified fire-detection systems.',
        useCases: ['Warehouses and storage', 'Kitchens and canteens', 'Plant rooms'],
      },
    ],
  },
  {
    id: 'hr-compliance',
    number: '04',
    label: 'HR Compliance & Workplace Management',
    shortLabel: '04 · HR Compliance',
    summary: 'Observable events, occupancy and safety analytics that support workplace policies and investigations.',
    note: 'CCTV does not independently prove harassment, misconduct, productivity or compliance. These capabilities record observable events and occupancy so that authorised people can review them under policy.',
    ctaLabel: 'Request an assessment',
    items: [
      {
        title: 'Unauthorized access to sensitive areas',
        tag: 'HR & Access',
        description: 'Raises an alert when a person enters HR, finance, server or records rooms outside permitted schedules.',
        useCases: ['Records and archive rooms', 'Finance offices', 'IT and server rooms'],
        relatedDashboard: 'Restricted Area',
      },
      {
        title: 'Crowd and queue management',
        tag: 'Operations',
        description: 'Counts people at counters and gathering points and flags when a configured threshold is exceeded.',
        useCases: ['Helpdesk counters', 'Canteen queues', 'Security screening lines'],
        relatedDashboard: 'People Count',
      },
      {
        title: 'Meeting-room occupancy',
        tag: 'Operations',
        description: 'Shows occupied or free status for configured rooms and seats to support booking and space planning.',
        useCases: ['Meeting rooms', 'Hot-desk zones', 'Training rooms'],
        relatedDashboard: 'Desk Tracker',
      },
      {
        title: 'Employee safety monitoring',
        tag: 'Workplace Safety',
        description: 'Raises fall and lying-down alerts in corridors, stairwells and common areas so help can be sent promptly.',
        useCases: ['Night-shift corridors', 'Stairwells', 'Remote plant areas'],
        relatedDashboard: 'Fall Alert',
      },
      {
        title: 'Safety-related incident indicators',
        tag: 'Workplace Safety',
        description: 'Compiles fall, fight and PPE events into a reviewable incident timeline for the safety and HR teams.',
        useCases: ['Monthly safety reviews', 'Incident reporting', 'Contractor safety audits'],
      },
      {
        title: 'Cafeteria and parking occupancy',
        tag: 'Operations',
        description: 'Counts people in cafeteria seating and vehicles in parking areas to show current occupancy and peak times.',
        useCases: ['Cafeteria planning', 'Visitor parking', 'Staff parking allocation'],
      },
      {
        title: 'Workplace policy-related monitoring',
        tag: 'HR & Access',
        description:
          'Applies zone and schedule rules agreed with HR, such as access to restricted floors after hours, and records the observable events for authorised review.',
        useCases: ['After-hours floor access', 'Restricted-floor policies', 'Contractor working-hour rules'],
      },
      {
        title: 'Incident investigation using authorised video records',
        tag: 'HR & Access',
        description:
          'Lets authorised roles retrieve event clips and images for an approved investigation, within the retention policy, with access logged.',
        useCases: ['Workplace incident reviews', 'Insurance and liability claims', 'Audit requests'],
      },
    ],
  },
  {
    id: 'ai-analytics',
    number: '05',
    label: 'AI Analytics & Reporting',
    shortLabel: '05 · AI Analytics',
    summary: 'The analytics layer shared by every dashboard: alerts, counts, histories and reports.',
    note: 'Analytics describe observed events and counts. They support decisions by trained staff and do not replace operator judgement or a system of record.',
    ctaLabel: 'Request an assessment',
    items: [
      {
        title: 'Real-time alerts',
        tag: 'AI Analytics',
        description: 'Delivers event notifications with a captured image, timestamp and acknowledgement so operators can review and record the outcome.',
        useCases: ['Control rooms', 'Mobile security teams', 'Facility managers on call'],
      },
      {
        title: 'Facial recognition',
        tag: 'AI Analytics',
        description: 'Presents candidate identity matches against an enrolled list for human confirmation. Requires enrolment, notice and a privacy review.',
        useCases: ['Secure staff entrances', 'Visitor registration', 'Restricted-zone access'],
      },
      {
        title: 'Object detection',
        tag: 'AI Analytics',
        description: 'Raises abandoned-object and removed-object events for configured objects and areas.',
        useCases: ['Lobbies', 'Stores and tool cribs', 'Display counters'],
        relatedDashboard: 'Left Object',
      },
      {
        title: 'Person counting',
        tag: 'AI Analytics',
        description: 'Counts people in a configured area and raises threshold alerts.',
        useCases: ['Capacity limits', 'Event venues', 'Canteens'],
        relatedDashboard: 'People Count',
      },
      {
        title: 'People tracking',
        tag: 'AI Analytics',
        description: 'Records directional crossings and flow by hour and by camera, without identifying individuals.',
        useCases: ['Entrance flow', 'Campus circulation', 'Retail footfall'],
        relatedDashboard: 'Line Guard',
      },
      {
        title: 'Behaviour analysis',
        tag: 'AI Analytics',
        description: 'Classifies loitering, fall and fight patterns and raises them for operator review.',
        useCases: ['Night security', 'Common areas', 'Parking areas'],
        relatedDashboard: 'Loiter Alert',
      },
      {
        title: 'Number-plate recognition (ANPR)',
        tag: 'AI Analytics',
        description: 'Reads vehicle number plates at entrances and matches them against a vehicle register for gate staff to confirm.',
        useCases: ['Gated communities', 'Staff and visitor parking', 'Logistics yards'],
      },
      {
        title: 'Heat-map analysis',
        tag: 'AI Analytics',
        description: 'Visualises where people spend time across a camera view over a chosen period.',
        useCases: ['Retail layout planning', 'Office space planning', 'Queue design'],
      },
      {
        title: 'Dwell-time analysis',
        tag: 'AI Analytics',
        description: 'Measures how long people remain in a zone and reports averages and exceptions.',
        useCases: ['Reception waiting times', 'Service counters', 'Exhibition stands'],
      },
      {
        title: 'Occupancy analytics',
        tag: 'AI Analytics',
        description: 'Reports occupancy over time per zone, built from counting and desk events.',
        useCases: ['Desk utilisation', 'Meeting-room demand', 'Parking occupancy'],
      },
      {
        title: 'Incident classification',
        tag: 'AI Analytics',
        description: 'Tags events by severity and category to organise review queues and reporting.',
        useCases: ['Control-room triage', 'Shift handover reports', 'Management dashboards'],
      },
      {
        title: 'Automated reports and dashboards',
        tag: 'AI Analytics',
        description: 'Produces daily summaries and event histories per dashboard for review and record keeping.',
        useCases: ['Daily security reports', 'Safety committee packs', 'Client reporting'],
      },
    ],
  },
  {
    id: 'coverage-planning',
    number: '06',
    label: 'CCTV Coverage Planning',
    shortLabel: '06 · Coverage Plan',
    summary: 'Typical locations reviewed during a professional camera-placement assessment, grouped by how a site is used.',
    note: 'These are typical assessment points, not a claim that every location needs a camera. Private spaces such as toilets, changing rooms and rest areas are excluded from coverage planning.',
    ctaLabel: 'Request a coverage assessment',
    items: [],
  },
];

export const COVERAGE_LOCATION_GROUPS: LocationGroup[] = [
  {
    title: 'Entrances & visitor access',
    locations: ['Main entrance', 'Employee entrance', 'Reception', 'Visitor entrance', 'Security cabin'],
    pairedWith: 'Line Guard, Loiter Alert, People Count',
  },
  {
    title: 'Outdoor & perimeter',
    locations: ['Parking area', 'Loading / unloading area', 'Perimeter / boundary', 'Outdoor / common areas'],
    pairedWith: 'Restricted Area, Loiter Alert, Animal Watch',
  },
  {
    title: 'Operational areas',
    locations: ['Production / work area', 'Warehouse', 'Cash / valuable-material areas'],
    pairedWith: 'Safety Gear, Theft Guard, Fall Alert',
  },
  {
    title: 'Building access & circulation',
    locations: [
      'HR / administration entrance',
      'Server / IT room entrance',
      'Emergency exits',
      'Fire-exit routes',
      'Staircases',
      'Corridors',
      'Elevators / lifts',
      'Restricted / sensitive areas',
    ],
    pairedWith: 'Restricted Area, Left Object, Fall Alert',
  },
];
