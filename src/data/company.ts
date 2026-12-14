export type ClientIndustry =
  | 'Hotels'
  | 'Industries'
  | 'Financial Institutions'
  | 'E-commerce & Software'
  | 'Banks'
  | 'Retail';

export interface ClientGroup {
  industry: ClientIndustry;
  countLabel: string;
  clients: string[];
}

export const CLIENT_GROUPS: ClientGroup[] = [
  {
    industry: 'Hotels',
    countLabel: '09',
    clients: [
      'Four Points By Sheraton',
      'Courtyard by Marriott',
      'Fairfield by Marriott',
      'Hyatt Regency',
      'DoubleTree by Hilton',
      'Novotel',
      'Taj Hotels',
      'Southern Spice Restaurants',
      'Amalapuram Heights',
    ],
  },
  {
    industry: 'Industries',
    countLabel: '19',
    clients: [
      'Andhra Paper Mill',
      'Gemini Edible Oils',
      'Vizag Foods Pvt Ltd',
      'SAIL',
      'Adani Wilmar',
      'Victory Ferro Alloys',
      'Sri Venkateswara Ferro Alloys',
      'Vasanth Chemicals',
      'Green Tech Pharma',
      'Sneha Pharma',
      'GMFC Labs',
      'Pilkington Automotive India Private Limited',
      'Hobell Bellow Co',
      'Net Matrix Seeds',
      'Mandeo Motors',
      'Laxmi Samanvi Fuels',
      'RS Associates',
      'R Techh Prowess',
      'Sri Ayyappa Bala Sai Nursery',
    ],
  },
  {
    industry: 'Financial Institutions',
    countLabel: '06',
    clients: [
      'Edelwise Housing Finance',
      'Bajaj Finance',
      'Shriram Finance',
      'Mahindra Finance',
      'Muthoot FinCorp',
      'IIFL Finance',
    ],
  },
  {
    industry: 'E-commerce & Software',
    countLabel: '09',
    clients: [
      'Mahathi Software',
      'Securius Global',
      'SE Techie',
      'SS Infotech',
      'Flipkart',
      'Lenskart',
      'Swiggy',
      'V4U Computer Inc',
      'Delhivery',
    ],
  },
  {
    industry: 'Banks',
    countLabel: '10',
    clients: [
      'HSBC',
      'HDFC Bank',
      'State Bank of India (SBI)',
      'Kotak Mahindra Bank',
      'Vijaya Bank',
      'South Indian Bank',
      'HDFC ERGO',
      'Canara Bank',
      'IndusInd Bank',
      'Federal Bank',
    ],
  },
  {
    industry: 'Retail',
    countLabel: '08',
    clients: [
      'Varun Motors Pvt Ltd',
      'Lifestyle',
      'Max Fashion',
      'Splash',
      "Spencer's Retail",
      'ANR Shopping Mall',
      'Blackberrys',
      'Reliance Fresh',
    ],
  },
];

export const INDUSTRIES_SERVED = [
  { name: 'Healthcare', tag: 'HIPAA Compliant' },
  { name: 'Finance', tag: 'Bank-Grade Cyber' },
  { name: 'Manufacturing', tag: 'Smart ERP' },
  { name: 'Retail', tag: 'High-Yield Commerce' },
  { name: 'Education', tag: 'EdTech Portals' },
  { name: 'Government', tag: 'Civic Security' },
  { name: 'Hospitality', tag: 'PMS Systems' },
  { name: 'Real Estate', tag: 'Smart CRM' },
  { name: 'Logistics', tag: 'Fleet Tracking' },
  { name: 'Startups', tag: 'MVP Acceleration' },
];

export const PRACTICE_PILLARS = [
  { number: '01', title: 'Software and AI', description: 'Enterprise systems, mobile apps and applied computer vision.' },
  { number: '02', title: 'Cybersecurity', description: 'Assessment, hardening and training for IT and camera estates.' },
  { number: '03', title: 'Cloud and networking', description: 'Cloud integration, structured cabling and wireless links.' },
  { number: '04', title: 'Turnkey projects', description: 'Surveillance, access control, fire safety and civil works on site.' },
];

export const VALUE_PILLARS = [
  { title: 'Security First Approach', badge: 'ISO-27001 Certified' },
  { title: 'Enterprise Architecture', badge: 'Sub-500ms Speeds' },
  { title: 'AI Powered Automations', badge: 'Custom AI Engines' },
  { title: 'Highly Scalable Systems', badge: '99.9% Uptime SLA' },
  { title: 'Dedicated Solutions Team', badge: 'Direct Access' },
  { title: 'Transparent Development', badge: 'Real-Time Tracking' },
  { title: 'Long Term Support SLA', badge: '24/7 SLA Support' },
];

export const WORKFLOW_STAGES = [
  { number: '01', title: 'Discovery', detail: 'Research & Scoping' },
  { number: '02', title: 'Planning', detail: 'Roadmap & Sprint' },
  { number: '03', title: 'Architecture', detail: 'System Design' },
  { number: '04', title: 'UI/UX', detail: 'Experience Design' },
  { number: '05', title: 'Development', detail: 'Core Engineering' },
  { number: '06', title: 'Testing', detail: 'Quality Assurance' },
  { number: '07', title: 'Security Audit', detail: 'Cyber Defense' },
  { number: '08', title: 'Deployment', detail: 'Cloud Release' },
  { number: '09', title: 'Support', detail: 'Maintenance & Ops' },
];

export const DEPLOYMENT_STEPS = [
  {
    number: '01',
    title: 'Compatibility assessment',
    description: 'We review your cameras, NVRs, network and the locations you want covered.',
  },
  {
    number: '02',
    title: 'Product configuration',
    description: 'Zones, lines, thresholds, schedules and alert routing are set per camera.',
  },
  {
    number: '03',
    title: 'Operator onboarding',
    description: 'Your security team learns the dashboards, alert workflow and reports.',
  },
  {
    number: '04',
    title: 'Review and tune',
    description: 'Thresholds and zones are tuned against real events during the first weeks.',
  },
];

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  linkedin?: string;
  extra?: string;
}

export const LEADERSHIP_HIGHLIGHT = {
  name: 'D. Rajmohan',
  role: 'Founder & MD',
  bio: 'Rajmohan leads global delivery, enterprise execution, technical strategy, client success, and the complete project lifecycle at SHM Technologies.',
  phone: '+91 7989264965',
  email: 'md@shmtechnologies.com',
  responsibilities: ['Operations Execution', 'Project Governance', 'Client Delivery'],
  linkedin: 'https://www.linkedin.com/in/desilla-rajmohan-67b6623a3/',
  portfolio: 'https://rajmohandr.in/',
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'D. Rajmohan',
    role: 'Founder & MD',
    focus: 'Operations Execution · Project Governance · Client Delivery',
    linkedin: 'https://www.linkedin.com/in/desilla-rajmohan-67b6623a3/',
    extra: 'https://rajmohandr.in/',
  },
  {
    name: 'D. Anila Grace',
    role: 'Chief Executive Officer (CEO)',
    focus: 'Executive Strategy & Enterprise Partnerships',
    linkedin: 'https://linkedin.com/in/grace-dundangi-807275299',
  },
  {
    name: 'G. Jai Manikanta',
    role: 'Cyber Security Analyst (Team Lead)',
    focus: 'VAPT, OWASP Hardening & SOC Defense',
    linkedin: 'https://linkedin.com/in/jaicybersecurityenthusiast',
  },
  {
    name: 'Sumithra Vadisala',
    role: 'Cybersecurity Trainer',
    focus: 'Security Awareness & Ethical Hacking Programs',
    linkedin: 'https://www.linkedin.com/in/sumithra-vadisala-b11baa3ba/',
  },
  {
    name: 'Seeram Meghana',
    role: 'Data Analyst Trainer',
    focus: 'Analytics Pipelines & Telemetry Reporting',
    linkedin: 'https://www.linkedin.com/in/seeram-meghana/',
  },
  {
    name: 'Lokesh Munakala',
    role: 'Full Stack Developer',
    focus: 'React 19, TypeScript, Node & Enterprise APIs',
    linkedin: 'https://www.linkedin.com/in/lokesh-munakala-417241311/',
  },
  {
    name: 'Tharun Kumar',
    role: 'Full Stack Developer',
    focus: 'React, TypeScript, Node & Web Platforms',
    linkedin: 'https://www.linkedin.com/in/tharun-kumar-bathula-652585298',
  },
  {
    name: 'Laveti Hariprasad',
    role: 'AI Engineer',
    focus: 'Computer Vision, LLM Pipelines & RAG Systems',
    linkedin: 'https://www.linkedin.com/in/l-hariprasad-25765a414',
  },
  {
    name: 'Siva Sundar Srisailapu',
    role: 'Graphic Designer & Video Editor',
    focus: 'Brand Systems, UI Visuals & Product Media',
    linkedin: 'https://www.linkedin.com/in/sivasundarsrisailapu',
  },
];

export const CAMPUS_AND_EVENTS = [
  {
    type: 'Campus Drive',
    title: 'MVGR College, Vizianagaram',
    date: '10 Sep 2026',
    detail: 'Campus Recruitment Drive for Full Stack Web Developer and IoT Engineer roles.',
    stat: '13 Moments',
  },
  {
    type: 'Cyber Session',
    title: 'Sankethika College',
    date: '30 Sep 2026',
    detail: 'Cybersecurity Awareness Session: VAPT methodology, VAPT vs SOC, and live Kali Linux demonstration.',
    stat: '10 Moments',
  },
  {
    type: 'AI Workshop',
    title: 'BITS Vizag · IBM SkillsBuild',
    date: '3-Day Hands-On',
    detail: 'Exploring AI with IBM SkillsBuild organized with Mechanical & ECE departments; speaker felicitated by faculty.',
    stat: '1 Featured',
  },
  {
    type: 'Campus Session',
    title: 'LBRCE, Mylavaram',
    date: 'Campus Talk',
    detail: 'SHM Technologies company and leadership engineering presentation.',
    stat: '6 Moments',
  },
];

export const CONTACT_INFO = {
  email: 'info@shmtechnologies.com',
  mdEmail: 'md@shmtechnologies.com',
  phone: '+91 8985756795',
  mdPhone: '+91 7989264965',
  whatsappUrl:
    'https://wa.me/918985756795?text=Hello%20SHM%20Technologies%2C%20I%20am%20interested%20in%20your%20software%2C%20AI%20CCTV%20and%20IT%20infrastructure%20solutions.',
  address: 'R985+423, Vinayaka Swamy Temple Rd, Krishna Nagar, Srinivasa Nagar, Madhurawada, Visakhapatnam, AP 530048',
  mapsUrl: 'https://maps.app.goo.gl/JKxEePTKEdZVCcX39',
  hours: 'Mon – Fri, 9:00 AM – 5:30 PM IST',
  slaNote: '24/7 SLA support for active enterprise clients · Reply within 24 hours',
  officialSite: 'https://shmtechnologies.com/',
  productsPortal: 'https://shm-products-services.web.app/',
  socials: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/shmtechnologies/' },
    { name: 'YouTube', url: 'https://www.youtube.com/@SHMTECHNOLOGIES' },
    { name: 'Instagram', url: 'https://www.instagram.com/shm_technologies/' },
    { name: 'X', url: 'https://x.com/shmtechoffical' },
  ],
};
