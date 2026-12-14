// Builds the plain-text fact sheet the AI voice agent answers from.
// Generated into supabase/functions/shm-voice-ai/facts.ts by `npm run voice:facts` (then redeploy the function).
import {
  CONTACT_INFO,
  LEADERSHIP_HIGHLIGHT,
  TEAM_MEMBERS,
  CLIENT_GROUPS,
  INDUSTRIES_SERVED,
  CAMPUS_AND_EVENTS,
  WORKFLOW_STAGES,
  DEPLOYMENT_STEPS,
  VALUE_PILLARS,
} from './company';
import { ENTERPRISE_PRODUCTS, AI_CCTV_PRODUCTS, OFFERING_VALUE_PROPS } from './products';
import { ALL_27_SERVICES, PRACTICE_AREAS, COVERAGE_AREAS } from './services';
import { TECH_STACK_DOMAINS, OEM_PARTNER_BRANDS } from './technologies';

// From the official website (shmtechnologies.com), which is not in this repo's data files.
const OFFICIAL_SITE_FACTS = {
  stats: '60+ enterprise clients, 5+ years of delivery, 100% custom solutions, all work done in-house.',
  internships:
    'SHM offers hands-on internships for students: practical projects and learning from industry-focused development teams. Students apply through the website ("Apply for Internship").',
  industrySolutions: [
    'Healthcare: HIPAA-compliant hospital databases, patient portals, automated scheduling',
    'Finance: banking applications, transaction logs, end-to-end payment encryption',
    'Manufacturing: ERP for supply chains, material tracking, automated invoices',
    'Retail: e-commerce systems, inventory control, loyalty databases',
    'Education: secure portals for student files, grading systems, intranets',
    'Government: secure municipal systems, public portals, cloud configuration',
    'Hospitality: hotel property management software, online booking, remote network setup',
    'Real Estate: property portals, contract-signing dashboards, automated lead processing',
    'Logistics: live transport tracking maps, fleet dashboards, data sync',
    'Startups: MVP software, database planning, scalability blueprints',
  ],
  faq: [
    'Typical project duration: a standard business web application takes about 4 to 8 weeks; complex cloud databases, custom ERP tools or AI platforms take about 8 to 16 weeks. Every project is scoped and delivered in staged sprints. Exact timelines are confirmed in the proposal.',
    'Pricing model: project-based pricing, or a monthly dedicated engineering support agreement, depending on scope. Each proposal breaks down server fees, support hours and setup timeline. No fixed prices are published.',
    'Support: SLAs with 24/7 server monitoring, cloud optimisation, continuous database backups and secure updates (99.9% uptime target).',
    'Security practice: protection against injection and XSS, input sanitisation, strict CSP headers, secured REST APIs; databases audited against ISO 27001 and GDPR practices.',
    'Cloud: load-balanced systems on AWS and GCP with Docker and auto-scaling, Cloudflare CDN.',
  ],
};

const firstSentence = (s: string, max = 110) => {
  const one = s.split(/(?<=\.)\s/)[0];
  return one.length > max ? `${one.slice(0, max - 1)}…` : one;
};

export interface FactSection {
  title: string;
  text: string;
}

/**
 * The fact sheet in two parts, to stay within free AI token limits:
 * - core: always sent (company, contact, every service/product name, what is never published)
 * - sections: detailed topics; the server sends only the few that match the caller's question
 */
export function buildFactSections(): { core: string; sections: FactSection[] } {
  const full = buildFactSheet();
  const blocks = full.split('\n\n');
  const short = (t: string) => t.replace(/ \(.*$/, '').replace(/:.*$/, '');
  const core = [
    blocks[0], // company, stats, leadership
    blocks[2], // contact
    `SERVICES: ${ALL_27_SERVICES.map((s) => s.name).join(', ')}. Also networking and VoIP telephony.`,
    `SOFTWARE PRODUCTS: ${ENTERPRISE_PRODUCTS.map((p) => p.name).join(', ')}.`,
    `AI CCTV PRODUCTS (on existing compatible IP cameras): ${AI_CCTV_PRODUCTS.map((d) => d.name).join(', ')}.`,
    ...COVERAGE_AREAS.filter((a) => a.items.length).map((a) => `AI CCTV ${a.label}: ${a.items.map((i) => short(i.title)).join(', ')}.`),
    'TRAINING: internships for students, cybersecurity and data analyst training programs, campus workshops (details on request).',
    blocks[blocks.length - 1], // not published
  ].join('\n');
  const sections = [blocks[1], ...blocks.slice(3, -1)].map((text) => ({ title: text.split('\n')[0].replace(/:.*$/, ''), text }));
  return { core, sections };
}

export function buildFactSheet(): string {
  const L: string[] = [];
  const add = (s = '') => L.push(s);

  add('COMPANY: SHM Technologies LLP, a technology company in Visakhapatnam (Vizag), Andhra Pradesh, India.');
  add(OFFICIAL_SITE_FACTS.stats);
  add(`Leadership: ${LEADERSHIP_HIGHLIGHT.name}, ${LEADERSHIP_HIGHLIGHT.role}; ${TEAM_MEMBERS.find((m) => /CEO/.test(m.role))?.name ?? ''}, CEO.`);
  add();
  add(`TEAM: ${TEAM_MEMBERS.map((m) => `${m.name} (${m.role}, ${m.focus})`).join('; ')}.`);
  add(`Why SHM: ${VALUE_PILLARS.map((v) => `${v.title} (${v.badge})`).join('; ')}.`);
  add();
  add('CONTACT:');
  add(`- Phone / WhatsApp: ${CONTACT_INFO.phone}`);
  add(`- Email: ${CONTACT_INFO.email}`);
  add(`- Address: ${CONTACT_INFO.address}`);
  add(`- Hours: ${CONTACT_INFO.hours}`);
  add(`- Support: ${CONTACT_INFO.slaNote}`);
  add(`- Website: ${CONTACT_INFO.officialSite} (AI CCTV products: ${CONTACT_INFO.productsPortal})`);
  add();

  add('PRACTICE AREAS (6 domains):');
  for (const p of PRACTICE_AREAS) add(`- ${p.title}: ${p.summary} Services: ${p.serviceNames.join(', ')}.`);
  add();

  add('ALL SERVICES (27):');
  for (const s of ALL_27_SERVICES) add(`- ${s.name} (${s.category}): ${s.description} Tech: ${s.technologies.slice(0, 4).join(', ')}.`);
  add();

  add('READY-TO-DEPLOY SOFTWARE PRODUCTS:');
  for (const p of ENTERPRISE_PRODUCTS) add(`- ${p.name} (for ${p.idealFor}): ${p.tagline} Features: ${p.features.join(', ')}.`);
  add();

  add('AI CCTV VIDEO ANALYTICS PRODUCTS (work on existing compatible IP cameras; accuracy depends on camera placement, lighting and configuration):');
  for (const d of AI_CCTV_PRODUCTS) add(`- ${d.name} (dashboard "${d.dashboardName}"): ${d.description}`);
  add(`Platform: ${OFFERING_VALUE_PROPS.map((v) => `${v.title}: ${v.description}`).join(' ')}`);
  add(`How AI CCTV is deployed: ${DEPLOYMENT_STEPS.map((s) => `${s.title} (${s.description})`).join(' > ')}`);
  add();

  // One block per area so the server can send just the relevant one.
  for (const area of COVERAGE_AREAS) {
    add(`AI CCTV: ${area.label.toUpperCase()}: ${area.summary} (Every detection is an alert for human review, not proof.)`);
    if (area.items.length === 0) {
      add('Typical camera points: entrances, reception, parking, perimeter, loading areas, production floors, warehouses, server rooms, emergency exits, staircases, corridors, lifts. Private spaces such as toilets and changing rooms are never covered.');
    }
    for (const item of area.items) add(`- ${item.title}: ${firstSentence(item.description)} (e.g. ${item.useCases.slice(0, 2).join(', ')})`);
    if (/face|HR/i.test(area.label)) add('Face recognition requires enrolment consent, employee notice and a privacy review.');
    add();
  }

  add('TRAINING, INTERNSHIPS & CAMPUS PROGRAMS:');
  add(`- ${OFFICIAL_SITE_FACTS.internships}`);
  add('- SHM has a Cybersecurity Trainer (security awareness and ethical hacking programs) and a Data Analyst Trainer (analytics pipelines and reporting) on the team.');
  for (const e of CAMPUS_AND_EVENTS) add(`- ${e.title}: ${e.detail}`);
  add('- Course names, fees, durations and batch dates are not published: people should email or WhatsApp the team for current programs.');
  add();

  add('TECHNOLOGY STACK:');
  for (const d of TECH_STACK_DOMAINS) add(`- ${d.title}: ${d.technologies.join(', ')}`);
  add(`OEM / brand partners: ${OEM_PARTNER_BRANDS.join(', ')}.`);
  add();

  add(`INDUSTRIES SERVED: ${INDUSTRIES_SERVED.map((i) => `${i.name} (${i.tag})`).join(', ')}.`);
  add('Industry solutions:');
  for (const s of OFFICIAL_SITE_FACTS.industrySolutions) add(`- ${s}`);
  add('SELECTED CLIENTS:');
  for (const g of CLIENT_GROUPS) add(`- ${g.industry}: ${g.clients.join(', ')}`);
  add();

  add(`PROJECT PROCESS: ${WORKFLOW_STAGES.map((w) => `${w.title} (${w.detail})`).join(' > ')}.`);
  add('FAQ (from the official website):');
  for (const f of OFFICIAL_SITE_FACTS.faq) add(`- ${f}`);
  add();
  add('NOT PUBLISHED (never state these): exact prices or quotes, discounts, course fees and batch dates, guaranteed delivery dates. The team gives these in a custom quote or proposal.');
  return L.join('\n');
}
