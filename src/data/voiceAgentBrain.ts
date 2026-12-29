// Rule-based "brain" for the free in-browser SHM voice agent.
// No API keys, no paid services: answers come from the site's own data files.
import { CONTACT_INFO, LEADERSHIP_HIGHLIGHT } from './company';
import { ENTERPRISE_PRODUCTS, AI_CCTV_PRODUCTS } from './products';
import { ALL_27_SERVICES, COVERAGE_AREAS } from './services';

export interface AgentReply {
  /** What the transcript shows. */
  text: string;
  /** What the voice says (defaults to text). Numbers and emails are spelled out for clearer speech. */
  speech?: string;
  /** Follow-up actions rendered as buttons under the reply. */
  actions?: { label: string; href: string }[];
  /** End the call after speaking. */
  endCall?: boolean;
}

export type LeadStage = 'idle' | 'name' | 'need' | 'phone' | 'done';

export interface LeadState {
  stage: LeadStage;
  name?: string;
  need?: string;
  phone?: string;
  /** How many replies at the name step weren't a name. */
  nameTries?: number;
}

const digitsForSpeech = (phone: string) =>
  phone
    .replace(/^\+91\s*/, 'plus 9 1, ')
    .replace(/\d/g, (d) => `${d} `)
    .trim();

const emailForSpeech = (email: string) =>
  email.replace('@', ' at ').replace(/\./g, ' dot ').replace('shmtechnologies', 'S H M technologies');

const PHONE_SPEECH = digitsForSpeech(CONTACT_INFO.phone);
const EMAIL_SPEECH = emailForSpeech(CONTACT_INFO.email);

const WHATSAPP_NUMBER = CONTACT_INFO.whatsappUrl.match(/wa\.me\/(\d+)/)?.[1] ?? '918985756795';

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const CONTACT_ACTIONS = [
  { label: 'Call SHM', href: `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}` },
  { label: 'WhatsApp', href: CONTACT_INFO.whatsappUrl },
];

export const GREETING: AgentReply = {
  text: "Hi, I'm the SHM Technologies voice assistant. Ask me about our software, AI CCTV, cybersecurity or IT infrastructure, or say \"get a quote\" and I'll pass your details to the team.",
  speech:
    "Hi, I'm the S H M Technologies voice assistant. You can ask me about our software, A I C C T V, cybersecurity, or I T infrastructure. Or say, get a quote, and I'll pass your details to our team.",
};

const normalize = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[^a-z0-9@.+ ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;

// Short words (hi, ok, md, app...) must match whole words; longer ones also match plurals/suffixes.
const has = (t: string, words: string[]) =>
  words.some((w) => (w.length <= 3 ? t.includes(` ${w} `) : t.includes(` ${w}`)));

const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

const listJoin = (items: string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

// ---------- product / service lookups ----------

const PRODUCT_KEYWORDS: Record<string, string[]> = {
  'ai-smart-cctv-attendance': ['attendance', 'face recognition', 'biometric attendance'],
  'shm-hrms': ['hrms', 'hr software', 'payroll', 'leave management', 'human resource'],
  'school-management-system': ['school', 'college management', 'education software', 'fee management', 'erp for school'],
  'hospital-management-system': ['hospital', 'clinic', 'emr', 'ehr', 'pharmacy', 'patient'],
};

const DETECTION_KEYWORDS: [string, string[]][] = [
  ['Employee Desk Detection', ['desk', 'idle', 'employee presence']],
  ['Loitering Detection', ['loiter']],
  ['Restricted Area Detection', ['restricted', 'intrusion zone', 'no entry']],
  ['Line Crossing Detection', ['line cross', 'tripwire', 'boundary cross']],
  ['Fall Detection', ['fall', 'slip']],
  ['Fight Detection', ['fight', 'violence']],
  ['Abandoned Object Detection', ['abandoned', 'left object', 'unattended bag']],
  ['Theft Detection', ['theft', 'stealing', 'shoplift']],
  ['Safety Gear / PPE Detection', ['ppe', 'helmet', 'safety gear', 'vest']],
  ['People Counting / Crowd Detection', ['people count', 'crowd', 'footfall', 'counting']],
  ['Animal Detection', ['animal', 'dog', 'cattle', 'snake']],
];

// Wider AI CCTV capabilities (from COVERAGE_AREAS), matched by the start of the item title.
const CAPABILITY_KEYWORDS: [string, string[]][] = [
  ['Number-plate recognition', ['number plate', 'numberplate', 'anpr', 'license plate', 'licence plate', 'vehicle plate']],
  ['Weapon detection', ['weapon', 'gun', 'knife']],
  ['Tailgating detection', ['tailgat', 'piggyback']],
  ['Heat-map analysis', ['heat map', 'heatmap']],
  ['Dwell-time analysis', ['dwell', 'waiting time']],
  ['Fire and smoke detection', ['smoke detection', 'fire detection', 'flame']],
  ['Visitor identification', ['visitor']],
  ['Late arrival', ['late arrival', 'late coming', 'early departure', 'latecomer']],
  ['Meeting-room occupancy', ['meeting room', 'conference room', 'room occupancy']],
  ['Cafeteria and parking occupancy', ['parking', 'cafeteria', 'canteen']],
  ['Crowd and queue management', ['queue']],
  ['Hazard-zone monitoring', ['hazard']],
  ['Blocked-exit detection', ['blocked exit', 'exit blocked']],
  ['Perimeter security', ['perimeter', 'compound wall']],
  ['Door / gate monitoring', ['gate monitoring', 'door monitoring']],
  ['Unsafe-behaviour indicators', ['forklift', 'unsafe behaviour', 'unsafe behavior']],
  ['Entry and exit tracking', ['entry exit', 'entry and exit', 'in and out']],
  ['Emergency situation detection', ['emergency detection', 'emergency alert']],
];

function capabilityReply(t: string): AgentReply | null {
  for (const [title, words] of CAPABILITY_KEYWORDS) {
    if (!has(t, words)) continue;
    for (const area of COVERAGE_AREAS) {
      const item = area.items.find((i) => i.title.startsWith(title));
      if (!item) continue;
      const desc = item.description.split(/(?<=\.)\s/)[0];
      const uses = item.useCases.slice(0, 2).map((u) => u.toLowerCase());
      return {
        text: `Yes, ${lowerFirst(item.title.replace(/:.*$/, ''))} is part of our AI CCTV ${area.label.replace('AI ', '')}. ${desc} It's used for ${listJoin(uses)}, and every alert goes to a person to verify. Want our team to check your cameras and site?`,
      };
    }
  }
  return null;
}

// Industry solutions listed on shmtechnologies.com.
const INDUSTRY_SOLUTIONS: [string[], string][] = [
  [['hotel', 'resort', 'hospitality', 'booking software', 'booking system', 'room booking'], 'For hotels we build property management software, online booking and remote network setup.'],
  [['real estate', 'property portal', 'builder', 'apartment'], 'For real estate we build property portals, contract-signing dashboards and automated lead processing.'],
  [['bank', 'banking', 'finance company', 'nbfc', 'fintech'], 'For banks and finance companies we build banking applications with transaction logs and end-to-end payment encryption, plus bank-grade cybersecurity.'],
  [['manufactur', 'factory erp', 'supply chain'], 'For manufacturing we build ERP for supply chains, material tracking and automated invoices.'],
  [['retail', 'shop', 'supermarket', 'loyalty'], 'For retail we build e-commerce systems, inventory control and loyalty databases.'],
  [['government', 'municipal', 'civic'], 'For government we build secure municipal systems, public portals and cloud setups.'],
  [['startup', 'mvp'], 'For startups we build MVP software, plan the database and design it to scale.'],
  [['fleet', 'transport', 'trucking'], 'For logistics we build live transport tracking maps, fleet dashboards and data sync.'],
];

function industryReply(t: string): AgentReply | null {
  // "CCTV for my shop" is a hardware question, not industry software.
  if (has(t, ['cctv', 'camera', 'surveillance', 'alarm', 'fire', 'access', 'security', 'network', 'wifi', 'cabling', 'biometric'])) return null;
  const hit = INDUSTRY_SOLUTIONS.find(([words]) => has(t, words));
  return hit ? { text: `${hit[1]} Every project is built custom to your workflow. What would you like it to do?` } : null;
}

function productReply(t: string): AgentReply | null {
  const specific = detectionReply(t) ?? capabilityReply(t);
  if (specific) return specific;
  for (const [id, words] of Object.entries(PRODUCT_KEYWORDS)) {
    if (has(t, words)) {
      const p = ENTERPRISE_PRODUCTS.find((x) => x.id === id);
      if (!p) continue;
      return {
        text: `${p.name}: ${p.tagline} It's built for ${p.idealFor.toLowerCase()}. Key features: ${listJoin(p.features)}. Would you like a demo or a quote?`,
      };
    }
  }
  return industryReply(t);
}

function detectionReply(t: string): AgentReply | null {
  for (const [name, words] of DETECTION_KEYWORDS) {
    if (has(t, words)) {
      const d = AI_CCTV_PRODUCTS.find((x) => x.name === name);
      if (!d) continue;
      return {
        text: `${d.name}: ${d.description} Typical use: ${d.typicalUse.replace(/[.\s]*$/, '').toLowerCase()}. It runs on your existing compatible IP cameras. Want our team to check your site?`,
      };
    }
  }
  return null;
}

const SERVICE_ALIASES: [string, string[]][] = [
  ['Web Applications', ['website', 'web app', 'web development', 'portal']],
  ['Mobile Apps', ['mobile app', 'android', 'ios', 'flutter']],
  ['AI Solutions', ['ai', 'artificial intelligence', 'machine learning', 'chatbot', 'llm']],
  ['Business Automation', ['automation', 'automate', 'workflow']],
  ['Cloud Infrastructure', ['cloud', 'aws', 'azure', 'hosting']],
  ['E-Commerce Solutions', ['ecommerce', 'e commerce', 'online store', 'shopify']],
  ['UI/UX Design', ['ui', 'ux', 'design']],
  ['SEO & Analytics', ['seo', 'google ranking', 'analytics']],
  ['Access Control', ['access control', 'biometric', 'rfid', 'door lock', 'boom barrier']],
  ['Intrusion Detection', ['intrusion', 'burglar', 'alarm system']],
  ['Fire Alarm Safety', ['fire alarm', 'smoke detector']],
  ['Fire Fighting', ['fire', 'sprinkler', 'extinguisher', 'fm200']],
  ['Network Infrastructure', ['network', 'cabling', 'lan', 'fiber', 'fibre']],
  ['Wireless Technology', ['wifi', 'wi fi', 'wireless', 'point to point']],
  ['Switches & Routing', ['switch', 'router', 'routing']],
  ['Servers & Storage', ['server', 'storage', 'nas', 'nvr']],
  ['Electrical & Electronics', ['ups', 'electrical', 'power backup', 'inverter']],
  ['Logistics & GPS', ['gps', 'fleet', 'vehicle tracking', 'logistics']],
  ['Enterprise Software', ['erp', 'crm', 'hotel software', 'property management', 'booking software', 'billing software', 'inventory']],
  ['Cyber Security', ['vapt', 'penetration', 'pentest', 'audit', 'hacking']],
  ['Public Address Systems', ['pa system', 'public address', 'announcement', 'speaker']],
  ['IT Consulting', ['consulting', 'consultant', 'advice']],
  ['Turnkey Projects', ['turnkey', 'civil', 'end to end project']],
];

const TELEPHONY_WORDS = ['voip', 'telephony', 'ip phone', 'intercom', 'epabx', 'pbx', 'sip trunk'];

function serviceReply(t: string): AgentReply | null {
  if (has(t, TELEPHONY_WORDS)) {
    return {
      text: 'Yes, networking and telephony is one of our services, including VoIP and SIP trunks, along with managed switching, Wi-Fi and structured cabling. Shall I take your details so an engineer can call you back?',
    };
  }
  const byName = ALL_27_SERVICES.find((s) => t.includes(normalize(s.name).trimEnd()));
  const aliasName = SERVICE_ALIASES.find(([, words]) => has(t, words))?.[0];
  const hit = byName ?? ALL_27_SERVICES.find((s) => s.name === aliasName);
  if (!hit) return null;
  return {
    text: `Yes, we do ${hit.name.replace('UI/UX', 'UI and UX').toLowerCase()}. ${hit.description} Shall I take your details so an engineer can call you back?`,
  };
}

// ---------- intents ----------

interface Intent {
  words: string[];
  reply: () => AgentReply;
  startsLead?: boolean;
  /** Always answered by these rules, even when AI is on (they carry buttons or start lead capture). */
  fixed?: boolean;
}

const INTENTS: Intent[] = [
  {
    words: ['bye', 'goodbye', 'end call', 'hang up', 'thats all', 'that is all', 'nothing else', 'no thanks'],
    fixed: true,
    reply: () => ({ text: 'Thanks for calling SHM Technologies. Have a great day!', endCall: true }),
  },
  {
    words: ['quote', 'quotation', 'price', 'pricing', 'cost', 'how much', 'budget', 'estimate', 'charges', 'rate'],
    startsLead: true,
    fixed: true,
    reply: () => ({
      text: "Pricing depends on the scope, number of sites and cameras, so our team prepares a custom quote. Let me take a few details. What's your name?",
    }),
  },
  {
    words: ['call me', 'callback', 'call back', 'talk to a person', 'talk to someone', 'human', 'representative', 'sales', 'demo', 'meeting', 'interested', 'book a', 'book an', 'book me'],
    startsLead: true,
    fixed: true,
    reply: () => ({ text: "Sure, I'll arrange that. First, what's your name?" }),
  },
  {
    words: ['address', 'location', 'located', 'where are you', 'office', 'visit', 'directions', 'vizag', 'visakhapatnam'],
    reply: () => ({
      text: `Our office is in Madhurawada, Visakhapatnam, Andhra Pradesh: ${CONTACT_INFO.address}.`,
      speech: 'Our office is in Madhurawada, Visakhapatnam, Andhra Pradesh, on Vinayaka Swamy Temple Road, Krishna Nagar. I have put the map link on your screen.',
      actions: [{ label: 'Open in Maps', href: CONTACT_INFO.mapsUrl }],
    }),
  },
  {
    words: ['timing', 'timings', 'hours', 'open', 'working days', 'when can i', 'sunday', 'saturday'],
    reply: () => ({
      text: `We're open ${CONTACT_INFO.hours}. ${CONTACT_INFO.slaNote}.`,
      speech: "We're open Monday to Friday, 9 A M to 5 30 P M, India time. Active enterprise clients get 24 by 7 support, and we reply to every enquiry within 24 hours.",
    }),
  },
  {
    words: ['phone', 'number', 'contact', 'email', 'mail', 'reach you', 'reach out'],
    fixed: true,
    reply: () => ({
      text: `You can call us on ${CONTACT_INFO.phone} or email ${CONTACT_INFO.email}.`,
      speech: `You can call us on ${PHONE_SPEECH}, or email ${EMAIL_SPEECH}. Both are on your screen.`,
      actions: [...CONTACT_ACTIONS, { label: 'Email', href: `mailto:${CONTACT_INFO.email}` }],
    }),
  },
  {
    words: ['whatsapp'],
    fixed: true,
    reply: () => ({ text: 'Tap the WhatsApp button to chat with our team directly.', actions: [CONTACT_ACTIONS[1]] }),
  },
  {
    words: ['founder', 'owner', 'ceo', 'md', 'managing director', 'rajmohan', 'who runs', 'leadership'],
    reply: () => ({
      text: `SHM Technologies is led by ${LEADERSHIP_HIGHLIGHT.name}, ${LEADERSHIP_HIGHLIGHT.role}. ${LEADERSHIP_HIGHLIGHT.bio}`,
    }),
  },
  {
    words: ['client', 'customers', 'worked with', 'portfolio', 'references', 'experience'],
    reply: () => ({
      text: 'We build software, AI CCTV and IT systems for schools, hospitals, hotels, factories, shops and offices. Our people have more than 5 years of experience. Shall I ask our team to call you?',
      speech: 'We build software, A I C C T V and I T systems for schools, hospitals, hotels, factories, shops and offices. Our people have more than 5 years of experience. Shall I ask our team to call you?',
    }),
  },
  {
    words: ['training', 'course', 'data analyst', 'internship', 'intern', 'workshop', 'student', 'learn', 'certification', 'job', 'career', 'hiring'],
    reply: () => ({
      text: 'We offer hands-on internships for students on real projects, plus cybersecurity and data analyst training, and we run workshops with colleges such as MVGR, BITS Vizag and LBRCE. Fees and batch dates aren\'t published, so please email us or message us on WhatsApp and the team will share the current programs.',
      speech: `We offer hands-on internships for students on real projects, plus cybersecurity and data analyst training, and we run workshops with colleges such as M V G R, BITS Vizag, and L B R C E. Fees and batch dates aren't published, so email ${EMAIL_SPEECH}, or message us on WhatsApp.`,
      actions: [CONTACT_ACTIONS[1], { label: 'Email', href: `mailto:${CONTACT_INFO.email}` }],
    }),
  },
  {
    words: ['support', 'maintenance', 'amc', 'sla', 'complaint', 'not working', 'issue', 'problem'],
    reply: () => ({
      text: `${CONTACT_INFO.slaNote}. For an urgent issue, call ${CONTACT_INFO.phone} or WhatsApp us.`,
      speech: `Active enterprise clients get 24 by 7 support. For an urgent issue, call ${PHONE_SPEECH}, or message us on WhatsApp.`,
      actions: CONTACT_ACTIONS,
    }),
  },
  {
    words: ['cctv', 'camera', 'surveillance', 'ai vision', 'video analytics', 'detection'],
    reply: () => ({
      text: `Our AI CCTV analytics turn your existing compatible IP cameras into smart cameras. Detections include ${listJoin(AI_CCTV_PRODUCTS.slice(0, 6).map((d) => d.name.replace(' Detection', '').toLowerCase()))}, PPE checks, people counting and more. We also install new 4K CCTV systems. Which site is this for?`,
      speech: 'Our A I C C T V analytics turn your existing I P cameras into smart cameras. They detect loitering, restricted area entry, line crossing, falls, fights, theft, missing safety gear, crowds and animals. We also install new 4 K C C T V systems. Would you like a quote?',
    }),
  },
  {
    words: ['cyber', 'security', 'vapt', 'penetration', 'pentest', 'hacking', 'hacked', 'vulnerability', 'firewall', 'iso'],
    reply: () => ({
      text: 'We do cybersecurity assessments, VAPT, hardening and monitoring for applications, networks and camera systems, following OWASP practices. Shall I get a security engineer to call you?',
      speech: 'We do cybersecurity assessments, V A P T, hardening and monitoring for applications, networks and camera systems, following OWASP practices. Shall I get a security engineer to call you?',
    }),
  },
  {
    words: ['product', 'software', 'ready made', 'readymade', 'erp', 'app', 'apps'],
    reply: () => ({
      text: `Our ready-to-deploy products are ${listJoin(ENTERPRISE_PRODUCTS.map((p) => p.name))}, plus AI CCTV analytics. We also build custom web and mobile apps. Which one interests you?`,
      speech: `Our ready to deploy products are the A I Smart C C T V Attendance System, S H M H R M S, a School Management System, and a Hospital Management System, plus A I C C T V analytics. We also build custom web and mobile apps. Which one interests you?`,
    }),
  },
  {
    words: ['service', 'services', 'offer', 'what do you do', 'what you do', 'solutions', 'provide'],
    reply: () => ({
      text: 'We cover four areas: software and AI, cybersecurity, cloud and networking, and turnkey projects like CCTV, access control, fire safety and civil works. What are you looking for?',
      speech: 'We cover four areas. Software and A I. Cybersecurity. Cloud and networking. And turnkey projects like C C T V, access control, fire safety and civil works. What are you looking for?',
    }),
  },
  {
    words: ['who are you', 'about', 'company', 'what is shm', 'shm technologies', 'tell me about'],
    reply: () => ({
      text: 'SHM Technologies LLP is a Visakhapatnam-based technology company. We build enterprise software and AI CCTV analytics, secure IT systems, and deliver networking, surveillance and safety infrastructure for hotels, banks, industries and institutions.',
      speech: 'S H M Technologies is a Visakhapatnam based technology company. We build enterprise software and A I C C T V analytics, secure I T systems, and deliver networking, surveillance and safety infrastructure for hotels, banks, industries and institutions.',
    }),
  },
  {
    words: ['thank', 'thanks', 'great', 'ok', 'okay', 'cool'],
    reply: () => ({ text: "You're welcome! Anything else I can help with?" }),
  },
  {
    words: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening'],
    reply: () => ({ text: 'Hello! How can I help you today?' }),
  },
];

const FALLBACK: AgentReply = {
  text: "I'm not sure about that one. I can tell you about our services, products, AI CCTV, cybersecurity, pricing, or our office, or connect you with the team. What would you like?",
  speech: "I'm not sure about that one. I can tell you about our services, products, A I C C T V, cybersecurity, pricing, or our office. Or I can connect you with the team.",
};

// ---------- lead capture ----------

const NAME_PREFIX =
  /^(?:(?:hi|hello|hey|ok|okay|sure)[,.!]?\s+)?(?:my name is|my name's|my name|i am|i'm|this is|it's|it is|its|name is|you can call me|call me)\s+/i;

/** "my name is Ravi", "change my name to Ravi Kumar", "no, it's Ravi" → "Ravi" */
const NAME_CORRECTION =
  /(?:^|\b)(?:my name is|my name's|name is|call me|change (?:my )?name to|correct (?:my )?name to|my name should be|no,? (?:it's|it is|its))\s+([a-z][a-z .'-]{0,40})$/i;

// Words that show a reply is not a name (e.g. "not for cameras", "HRMS", "I need a quote").
const NOT_NAME_WORDS = new Set(
  `not no yes yeah yep ok okay sure for the an and or of to in on at with about from my our we i me you your it is are was
  need needs want wanted looking require requirement interested enquiry inquiry quote quotation price pricing cost demo call callback
  cctv camera cameras hrms software app apps website web system systems attendance school hospital security cyber audit vapt
  training internship course courses service services product products solution solutions company office factory hotel
  what how why when where which who sorry hello hi hey thanks thank please skip cancel stop later number phone details`.split(/\s+/),
);

const titleCase = (words: string[]) =>
  words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');

/** Returns a cleaned name, or null when the reply doesn't look like a person's name. */
function parseName(raw: string): string | null {
  const trimmed = raw.trim();
  const explicit = NAME_PREFIX.test(trimmed);
  const stripped = trimmed.replace(NAME_PREFIX, '').replace(/[.!?,]+$/, '').trim();
  if (!stripped || /\d/.test(stripped)) return null;
  const words = stripped.split(/\s+/);
  if (words.length > (explicit ? 4 : 3)) return null;
  if (!words.every((w) => /^[a-z][a-z.'-]*$/i.test(w))) return null;
  if (words.some((w) => NOT_NAME_WORDS.has(w.toLowerCase().replace(/[.'-]/g, '')))) return null;
  return titleCase(words.slice(0, 3));
}

/** A name correction said at any point after the name step ("my name is Ravi", "change my name to Ravi"). */
function nameCorrection(raw: string): string | null {
  const m = raw.trim().replace(/[.!?]+$/, '').match(NAME_CORRECTION);
  return m ? parseName(m[1]) : null;
}

const extractPhone = (raw: string) => {
  const digits = raw.replace(/\D/g, '');
  if (digits.length >= 10) return digits.slice(-10);
  return null;
};

const SKIP = ['skip', 'no', 'not now', 'later', 'dont', "don't", 'rather not'];

function leadMessage(lead: LeadState) {
  return [
    'Hello SHM Technologies, I spoke with your voice assistant on the website.',
    `Name: ${lead.name ?? '-'}`,
    `Requirement: ${lead.need ?? '-'}`,
    lead.phone ? `Phone: ${lead.phone}` : null,
    'Please share a quote / call me back.',
  ]
    .filter(Boolean)
    .join('\n');
}

const NEED_PROMPT = 'In a sentence, what do you need? For example, CCTV for a factory, an HRMS, or a security audit.';
const PHONE_PROMPT = 'What phone number should our team call? You can also say skip.';

/** Final step: shows exactly what will be sent so the caller can spot and fix mistakes. */
function finishLead(lead: LeadState, intro: string): { reply: AgentReply; lead: LeadState } {
  const done: LeadState = { ...lead, stage: 'done' };
  const who = done.name ? ` ${done.name}` : '';
  const summary = [
    `Name: ${done.name ?? 'not given'}`,
    `Need: ${done.need ?? 'not given'}`,
    `Phone: ${done.phone ?? 'not given'}`,
  ].join('\n');
  return {
    reply: {
      text: `${intro}${who}. Here's what I'll send:\n${summary}\nIf something's wrong, say "my name is…" to fix it. Otherwise tap "Send to SHM on WhatsApp" below. The team replies within 24 hours on working days.`,
      speech: `${intro}${who}. Please check your details on the screen. If your name is wrong, say, my name is, followed by your name. Otherwise, tap the green button to send your request to our team on WhatsApp.`,
      actions: [{ label: 'Send to SHM on WhatsApp', href: whatsappLink(leadMessage(done)) }],
    },
    lead: done,
  };
}

function continueLead(raw: string, lead: LeadState): { reply: AgentReply; lead: LeadState } {
  const t = normalize(raw);
  if (has(t, ['cancel', 'stop', 'never mind', 'nevermind'])) {
    return { reply: { text: 'No problem, cancelled. What else can I help with?' }, lead: { stage: 'idle' } };
  }

  if (lead.stage === 'name') {
    const name = parseName(raw);
    if (name) {
      if (lead.need) {
        return { reply: { text: `Thanks ${name}. ${PHONE_PROMPT}` }, lead: { ...lead, stage: 'phone', name } };
      }
      return { reply: { text: `Thanks ${name}. ${NEED_PROMPT}` }, lead: { ...lead, stage: 'need', name } };
    }
    if (has(t, SKIP) && t.trim().split(' ').length <= 3) {
      return { reply: { text: lead.need ? PHONE_PROMPT : `No problem. ${NEED_PROMPT}` }, lead: { ...lead, stage: lead.need ? 'phone' : 'need' } };
    }
    const tries = (lead.nameTries ?? 0) + 1;
    const filler = /^ (yes|yeah|yep|ok|okay|sure|hello|hi|hmm|what|sorry) $/.test(t);
    // Not a name. If it sounds like their requirement (e.g. "HRMS, not for cameras"), keep it.
    const detail = raw.trim().replace(/[.!?]+$/, '');
    const need = filler ? lead.need : lead.need ? `${lead.need}; ${detail}` : detail;
    if (tries >= 3) {
      // Don't trap the caller in a loop: carry on without a name (they can still say "my name is…").
      return {
        reply: { text: `No problem, let's carry on. ${need ? PHONE_PROMPT : NEED_PROMPT}` },
        lead: { ...lead, need, nameTries: tries, stage: need ? 'phone' : 'need' },
      };
    }
    return {
      reply: { text: filler ? "Sorry, I didn't catch your name. What should I call you?" : `Got it: ${detail}. And what's your name?` },
      lead: { ...lead, need, nameTries: tries },
    };
  }

  const corrected = nameCorrection(raw);
  if (corrected) {
    const fixed = { ...lead, name: corrected };
    const next = lead.stage === 'need' ? NEED_PROMPT : PHONE_PROMPT;
    return { reply: { text: `Sorry about that, ${corrected}. I've corrected your name. ${next}` }, lead: fixed };
  }

  if (lead.stage === 'need') {
    return { reply: { text: `Got it. ${PHONE_PROMPT}` }, lead: { ...lead, stage: 'phone', need: raw.trim() } };
  }

  // phone stage
  const phone = extractPhone(raw);
  if (!phone && !has(t, SKIP)) {
    return {
      reply: { text: "I didn't catch a 10-digit number. Please say it again, digit by digit, or say skip." },
      lead,
    };
  }
  return finishLead({ ...lead, phone: phone ?? undefined }, 'Thanks');
}

/** After the request is ready, the caller can still fix their name; the WhatsApp message is rebuilt. */
export function correctFinishedLead(raw: string, lead: LeadState): { reply: AgentReply; lead: LeadState } | null {
  if (lead.stage !== 'done') return null;
  const corrected = nameCorrection(raw);
  return corrected ? finishLead({ ...lead, name: corrected }, 'Fixed. Thanks') : null;
}

// ---------- main entry ----------

export interface RuleResult {
  reply: AgentReply;
  lead: LeadState;
  /** True when the rules must answer even if AI is available (lead capture, quote, contact, goodbye). */
  fixed: boolean;
}

export const isCapturingLead = (lead: LeadState) =>
  lead.stage === 'name' || lead.stage === 'need' || lead.stage === 'phone';

export function respond(raw: string, lead: LeadState): RuleResult {
  if (isCapturingLead(lead)) {
    return { ...continueLead(raw, lead), fixed: true };
  }
  const correction = correctFinishedLead(raw, lead);
  if (correction) return { ...correction, fixed: true };

  const t = normalize(raw);
  if (!t.trim()) return { reply: FALLBACK, lead, fixed: false };

  // Specific product/detection questions beat generic intents, unless the caller is clearly asking for a quote.
  const wantsQuote = has(t, INTENTS[1].words) || has(t, INTENTS[2].words);
  if (!wantsQuote) {
    const specific = productReply(t) ?? null;
    if (specific) return { reply: specific, lead, fixed: false };
  }

  // A plain "yes" right after we offered a quote/demo/callback starts lead capture.
  if (/^ (yes|yeah|yep|sure|ok yes|please|yes please|go ahead) $/.test(t)) {
    return { reply: { text: "Great. What's your name?" }, lead: { stage: 'name' }, fixed: false };
  }

  for (const intent of INTENTS) {
    if (has(t, intent.words)) {
      return { reply: intent.reply(), lead: intent.startsLead ? { stage: 'name' } : lead, fixed: !!intent.fixed };
    }
  }

  const svc = serviceReply(t);
  if (svc) return { reply: svc, lead, fixed: false };

  return { reply: FALLBACK, lead, fixed: false };
}

// ---------- helpers for AI replies ----------

/** What the agent says when the AI decides the caller wants a quote / callback. */
export const LEAD_START: RuleResult = {
  reply: { text: "Sure, I'll pass this to our team. First, what's your name?" },
  lead: { stage: 'name' },
  fixed: true,
};

/** Adds call / WhatsApp / Maps buttons when an AI reply mentions contact details or the address. */
export function actionsForText(text: string): AgentReply['actions'] {
  const actions: NonNullable<AgentReply['actions']> = [];
  if (/8985\s?756\s?795|whatsapp|call us/i.test(text)) actions.push(...CONTACT_ACTIONS);
  if (/info@shmtechnologies\.com|email/i.test(text)) actions.push({ label: 'Email', href: `mailto:${CONTACT_INFO.email}` });
  if (/madhurawada|address|our office/i.test(text)) actions.push({ label: 'Open in Maps', href: CONTACT_INFO.mapsUrl });
  return actions.length ? actions : undefined;
}

// Acronyms read as words, not spelled out.
const SAY_AS_WORD = new Set(['HIPAA', 'OWASP', 'SAIL', 'NASA', 'LAN', 'SEO']);

/** Makes AI text easier to listen to: spells acronyms, reads phone numbers digit by digit, reads emails. */
export function speechify(text: string): string {
  return text
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, (e) => emailForSpeech(e))
    .replace(/\+?\d[\d\s-]{8,}\d/g, (p) => digitsForSpeech(p.replace(/-/g, ' ')))
    .replace(/\b24\s?\/\s?7\b/g, '24 by 7')
    .replace(/\bUI\/UX\b/g, 'U I and U X')
    .replace(/\b[A-Z]{2,5}s?\b/g, (w) => {
      const core = w.replace(/s$/, '');
      if (SAY_AS_WORD.has(core) || core.length < 2) return w;
      return core.split('').join(' ') + (w.endsWith('s') && w !== core ? 's' : '');
    });
}
