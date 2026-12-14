// Team portraits, events, client logos and AI detection stills come from SHM Technologies' own websites.
// Product, practice, industry and About imagery uses cyber/tech photography from Pexels
// (free to use under the Pexels licence, no attribution required).
// To self-host, copy the files into /public and point these bases at '/'.
const SITE = 'https://shmtechnologies.com';
const PRODUCTS_SITE = 'https://shm-products-services.web.app/assets';

const pexelsPhoto = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

/** Hero portrait: a transparent cut-out of the Founder & MD, from his own site (rajmohandr.in). */
export const MD_HERO_PORTRAIT = {
  src: 'https://rajmohandr.in/images/hero/portrait-founder.webp',
  alt: 'D. Rajmohan, Founder & MD of SHM Technologies, arms crossed in a dark suit',
};

/** CEO portrait in a black suit, supplied by SHM: cut out, graded and framed (1290x1269) to match the MD's hero portrait. Self-hosted in /public. */
export const CEO_PORTRAIT = {
  src: '/team/anila-grace-hero.webp',
  alt: 'D. Anila Grace, CEO of SHM Technologies, in a black suit and white shirt',
};

/** Hero images for the four enterprise platforms, keyed by ENTERPRISE_PRODUCTS id. */
export const PRODUCT_IMAGES: Record<string, string> = {
  'ai-smart-cctv-attendance': pexelsPhoto(30692441), // operator at a CCTV monitor wall
  'shm-hrms': pexelsPhoto(17155842), // biometric fingerprint attendance terminal
  'school-management-system': pexelsPhoto(10638075), // students at lab computers
  'hospital-management-system': pexelsPhoto(11198232), // patient monitor readouts
};

/** Live-detection stills for the 11 AI CCTV dashboards, keyed by AI_CCTV_PRODUCTS id. */
export const VISION_IMAGES: Record<string, string> = {
  'desk-tracker': `${PRODUCTS_SITE}/images/products/employee%20desk.webp`,
  'loiter-alert': `${PRODUCTS_SITE}/images/products/loitering_detection.webp`,
  'restricted-area': `${PRODUCTS_SITE}/images/products/Restricted%20area.webp`,
  'line-guard': `${PRODUCTS_SITE}/images/products/Line%20Crossing%20Detection.webp`,
  'fall-alert': `${PRODUCTS_SITE}/images/products/Fall%20Detection.webp`,
  'fight-alert': `${PRODUCTS_SITE}/images/products/Fight%20Detection.webp`,
  'left-object': `${PRODUCTS_SITE}/images/products/abonded_object%20detection.webp`,
  'theft-guard': `${PRODUCTS_SITE}/images/products/Theft_Detection.webp`,
  'safety-gear': `${PRODUCTS_SITE}/images/products/safety_gear_detection.webp`,
  'people-count': `${PRODUCTS_SITE}/images/products/Crowd_detection.webp`,
  'animal-watch': `${PRODUCTS_SITE}/images/products/animal_detection.webp`,
};

/** Portraits keyed by TEAM_MEMBERS name. */
export const TEAM_PHOTOS: Record<string, string> = {
  'D. Rajmohan': `${SITE}/images/team/coo.webp`,
  'D. Anila Grace': `${SITE}/images/team/anila.webp`,
  'G. Jai Manikanta': `${SITE}/images/team/jai.webp`,
  'Sumithra Vadisala': `${SITE}/images/team/sumithra.webp`,
  'Seeram Meghana': `${SITE}/images/team/meghana.webp`,
  'Lokesh Munakala': `${SITE}/images/team/lokesh.webp`,
  'Tharun Kumar': '/team/tharun-kumar.jpg', // self-hosted in /public
  'Laveti Hariprasad': `${SITE}/images/team/hariprasad.webp`,
  'Siva Sundar Srisailapu': `${SITE}/images/team/siva-sundar.webp`,
};

export const ABOUT_PHOTO = {
  src: pexelsPhoto(11783119, 1200),
  alt: 'Analysts watching a wall of live monitoring screens in an operations room',
};

/** Event photography keyed by CAMPUS_AND_EVENTS title. */
export const EVENT_PHOTOS: Record<string, string> = {
  'MVGR College, Vizianagaram': `${SITE}/images/gallery/mvgr/mvgr-technical-interview-round-thumb.webp`,
  'Sankethika College': `${SITE}/images/gallery/sankethika/sankethika-kali-linux-demo-thumb.webp`,
  'BITS Vizag · IBM SkillsBuild': `${SITE}/images/gallery/bits/bits-ai-workshop-speaker-felicitation-thumb.webp`,
  'LBRCE, Mylavaram': `${SITE}/images/gallery/lbrce/lbrce-company-presentation-thumb.webp`,
};

/** One image per practice area, revealed on hover in the Expertise list. */
export const PRACTICE_IMAGES: Record<string, string> = {
  'software-web': pexelsPhoto(4976712, 800), // source code on screen
  'ai-automation': pexelsPhoto(8566473, 800), // robot in a neon network
  'security-surveillance': pexelsPhoto(430208, 800), // CCTV camera
  'cloud-networks': pexelsPhoto(17489153, 800), // server racks
  'wireless-power-safety': pexelsPhoto(18337612, 800), // glowing circuit lines
  'design-turnkey': pexelsPhoto(27141316, 800), // futuristic control interface
};

/** One distinct photo per service (24, no repeats), keyed by the service name used in PRACTICE_AREAS. */
export const SERVICE_IMAGES: Record<string, string> = {
  'Enterprise Software Development': pexelsPhoto(7988079, 640), // developers programming in an office
  'Custom Web Applications': pexelsPhoto(574071, 640), // hands coding on a laptop
  'Mobile Applications': pexelsPhoto(270283, 640), // smartphone app icons
  'E-Commerce Solutions': pexelsPhoto(6214472, 640), // miniature cart on a laptop
  'AI Solutions': pexelsPhoto(8386437, 640), // robotic hand touching a digital network
  'Business Automation': pexelsPhoto(19233057, 640), // robots assembling a car
  'Digital Transformation': pexelsPhoto(6913227, 640), // tablet reading "Technologies"
  'IT Consulting': pexelsPhoto(5520284, 640), // consultants meeting over laptops
  'Cyber Security': pexelsPhoto(5380682, 640), // analyst monitoring systems in a dark room
  'CCTV & Video Surveillance': pexelsPhoto(27658186, 640), // street security cameras on a pole
  'Intrusion Detection Systems': pexelsPhoto(27662879, 640), // camera and sensor devices
  'Access Control & Biometrics': pexelsPhoto(7522609, 640), // fingerprint door lock
  'Cloud Infrastructure': pexelsPhoto(1181354, 640), // engineer monitoring data servers
  'Networking & Telephony Solutions': pexelsPhoto(17636234, 640), // office IP phone
  'Enterprise Switches & Storage': pexelsPhoto(2881227, 640), // network switch ports
  'Network & Cabling Infrastructure': pexelsPhoto(12266914, 640), // network cabling in a server room
  'Wireless & RF Communications': pexelsPhoto(9290878, 640), // telecom towers with antennas and dishes
  'Electrical & Electronic Systems': pexelsPhoto(3306057, 640), // industrial distribution board
  'Fire Safety & Suppression Systems': pexelsPhoto(12072478, 640), // wall-mounted fire extinguishers
  'Industrial Hardware & Tools': pexelsPhoto(5846253, 640), // tools on a workbench
  'UI/UX & Interactive Design': pexelsPhoto(196644, 640), // wireframe sketches and a phone
  'Technical SEO & Web Analytics': pexelsPhoto(577210, 640), // analytics charts on a laptop
  'Logistics & Supply Chain Systems': pexelsPhoto(36398150, 640), // forklift in a warehouse
  'Turnkey Projects': pexelsPhoto(8961146, 640), // engineers reviewing blueprints on site
};

export const INDUSTRY_IMAGES: Record<string, string> = {
  Healthcare: pexelsPhoto(6129683, 800), // clinician with a monitor
  Finance: pexelsPhoto(6770610, 800), // trading chart screens
  Manufacturing: pexelsPhoto(34207359, 800), // robotic arms on a line
  Retail: pexelsPhoto(12935049, 800), // barcode scanning
  Education: pexelsPhoto(5530437, 800), // computer lab
  Government: pexelsPhoto(12540540, 800), // CCTV cameras
  Hospitality: pexelsPhoto(13657444, 800), // key-card door reader
  'Real Estate': pexelsPhoto(16423104, 800), // smart-home wall panel
  Logistics: pexelsPhoto(4484154, 800), // warehouse scanning
  Startups: pexelsPhoto(10725897, 800), // code on a dark screen
};

/** Client logo files on shmtechnologies.com, in marquee order. */
export const CLIENT_LOGOS = [
  ['Taj Hotels', 'taj-hotels'],
  ['HSBC', 'hsbc'],
  ['Hyatt', 'hyatt'],
  ['SBI', 'sbi'],
  ['Flipkart', 'flipkart'],
  ['Courtyard by Marriott', 'courtyard'],
  ['SAIL', 'sail'],
  ['Swiggy', 'swiggy'],
  ['Kotak', 'kotak'],
  ['Novotel', 'novotel'],
  ['Lenskart', 'lenskart'],
  ['Delhivery', 'delhivery'],
  ['Four Points by Sheraton', 'four-points-by-sheraton'],
  ['Reliance Fresh', 'reliance-fresh'],
  ['IndusInd Bank', 'indusind-bank'],
  ['Lifestyle', 'lifestyle'],
].map(([name, file]) => ({ name, src: `${SITE}/assets/clients/${file}.webp` }));

/**
 * Logo file on shmtechnologies.com for each CLIENT_GROUPS name. Clients without a published logo are
 * left out and counted as "+N more" in the sector grid.
 */
const CLIENT_LOGO_FILES: Record<string, string> = {
  // Hotels
  'Four Points By Sheraton': 'four-points-by-sheraton',
  'Courtyard by Marriott': 'courtyard',
  'Fairfield by Marriott': 'fairfield-by-marriott',
  'Hyatt Regency': 'hyatt',
  'DoubleTree by Hilton': 'hiltonhotelslogo',
  Novotel: 'novotel',
  'Taj Hotels': 'taj-hotels',
  'Southern Spice Restaurants': 'southern-spice',
  // Industries
  'Andhra Paper Mill': 'andhra-paper-limited',
  'Gemini Edible Oils': 'gef',
  SAIL: 'sail',
  'Adani Wilmar': 'adani-wilmar',
  'Vasanth Chemicals': 'vasanth-chemicals',
  'Green Tech Pharma': 'greentech',
  'GMFC Labs': 'gmfc',
  'Pilkington Automotive India Private Limited': 'pilkington',
  'Mandeo Motors': 'ford-mondeo',
  'R Techh Prowess': 'rtechh',
  'Sri Ayyappa Bala Sai Nursery': 'sabsn',
  // Financial institutions
  'Edelwise Housing Finance': 'edelweiss',
  'Bajaj Finance': 'bajajfinserv',
  'Shriram Finance': 'shriram-transport-finance',
  'Mahindra Finance': 'mahindra-finance',
  'Muthoot FinCorp': 'muthoot-finance',
  'IIFL Finance': 'iifl-finance',
  // E-commerce & software
  'SS Infotech': 'ss-infotech-co',
  Flipkart: 'flipkart',
  Lenskart: 'lenskart',
  Swiggy: 'swiggy',
  Delhivery: 'delhivery',
  // Banks
  HSBC: 'hsbc',
  'HDFC Bank': 'hdfc',
  'State Bank of India (SBI)': 'sbi',
  'Kotak Mahindra Bank': 'kotak',
  'Vijaya Bank': 'vijaya-bank',
  'South Indian Bank': 'south-indian-bank',
  'HDFC ERGO': 'hdfc-ergo-general-insurance-company',
  'Canara Bank': 'canara-bank',
  'IndusInd Bank': 'indusind-bank',
  'Federal Bank': 'federal-bank',
  // Retail
  'Varun Motors Pvt Ltd': 'varunmoters',
  Lifestyle: 'lifestyle',
  'Max Fashion': 'max',
  Splash: 'splash-festival',
  "Spencer's Retail": 'spencers-retail',
  'ANR Shopping Mall': 'anrshoppingmall',
  Blackberrys: 'blackberry',
  'Reliance Fresh': 'reliance-fresh',
};

export const clientLogo = (name: string): string | undefined =>
  CLIENT_LOGO_FILES[name] ? `${SITE}/assets/clients/${CLIENT_LOGO_FILES[name]}.webp` : undefined;

/** Some logo files carry a lot of empty padding; scale those so every mark reads at a similar size. */
export const LOGO_SCALE: Record<string, number> = {
  'Reliance Fresh': 2.4,
  SAIL: 1.25,
  'IIFL Finance': 3.6,
  'Vijaya Bank': 2.2,
  'ANR Shopping Mall': 2.4,
  'SS Infotech': 2.4,
  'Vasanth Chemicals': 3,
  'Adani Wilmar': 2,
  'Gemini Edible Oils': 1.7,
  'Pilkington Automotive India Private Limited': 1.5,
  'Sri Ayyappa Bala Sai Nursery': 1.4,
  'HDFC ERGO': 1.3,
  'Canara Bank': 1.25,
};
