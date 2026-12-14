import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Clock3, Mail, MapPin, MessageCircle, Phone, Plus } from 'lucide-react';
import { AI_CCTV_PRODUCTS, ENTERPRISE_PRODUCTS } from '../data/products';
import { CONTACT_INFO, LEADERSHIP_HIGHLIGHT } from '../data/company';
import { MD_HERO_PORTRAIT } from '../data/media';
import { Reveal } from './ScrollTheme';
import { CyberBackdrop } from './CyberBackdrop';
import { ContactOrbit, type OrbitContact } from './ContactOrbit';

interface LetsTalkFooterProps {
  preselectedProduct: string | null;
}

const CYCLING_WORDS = ['secure', 'scalable', 'intelligent', 'reliable', 'custom-built', 'future-ready'];

const SECTORS = [
  'Gated community',
  'Apartments',
  'Commercial property',
  'Construction site',
  'Manufacturing / Factory',
  'Hospital / School / Enterprise',
  'Other',
];

const SOFTWARE = ENTERPRISE_PRODUCTS.map((s) => s.name);
const AI_DASHBOARDS = AI_CCTV_PRODUCTS.map((p) => p.dashboardName);

const NEXT_STEPS = [
  { title: 'Share your brief', detail: 'Pick what you need and tell us about your site or project.' },
  { title: 'We reply within 24 hours', detail: 'Our team reviews your requirements and gets back to you.' },
  { title: 'Proposal & live demo', detail: 'A proposed configuration and a live dashboard walkthrough.' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

const inputClass =
  'mt-2 w-full rounded-xl bg-[#f4faf9] px-4 py-3.5 text-[15px] font-medium text-[#1c3232] outline-none ring-1 ring-inset ring-[#1c3232]/[0.08] transition max-sm:text-[16px] placeholder:text-[#1c3232]/35 hover:ring-[#1c3232]/20 focus:bg-white focus:ring-2 focus:ring-[#0f7d70]';

const labelClass = 'block text-[13px] font-semibold text-[#1c3232]/70';

function StepLabel({
  n,
  done,
  hint,
  children,
  aside,
}: {
  n: number;
  done: boolean;
  hint: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div className="flex items-start gap-3.5">
        <span
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold transition-colors duration-300 ${
            done ? 'bg-[#0f7d70] text-white' : 'bg-[#1c3232]/[0.06] text-[#1c3232] ring-1 ring-inset ring-[#1c3232]/15'
          }`}
        >
          {done ? <Check className="h-4 w-4" strokeWidth={3} /> : n}
        </span>
        <span>
          <span className="block text-[19px] font-medium leading-[1.2] tracking-[-0.015em] text-[#1c3232]">{children}</span>
          <span className="mt-1 block text-[14px] font-medium text-[#1c3232]/50">{hint}</span>
        </span>
      </div>
      {aside}
    </div>
  );
}

/** Pill toggle used for products and sectors. */
function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full py-2 pl-3 pr-4 text-[14px] font-medium ring-1 ring-inset transition duration-200 active:scale-[0.97] ${
        on
          ? 'bg-[#1c3232] text-white ring-[#1c3232] shadow-[0_6px_16px_rgba(28,50,50,0.18)]'
          : 'bg-white text-[#1c3232]/80 ring-[#1c3232]/[0.14] hover:text-[#1c3232] hover:ring-[#0f7d70]/60'
      }`}
    >
      {on ? (
        <Check className="h-3.5 w-3.5 text-[#85efe3]" strokeWidth={3} />
      ) : (
        <Plus className="h-3.5 w-3.5 text-[#0f7d70]" strokeWidth={2.5} />
      )}
      {children}
    </button>
  );
}

export function LetsTalkFooter({ preselectedProduct }: LetsTalkFooterProps) {
  const [wordIdx, setWordIdx] = useState(0);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sector, setSector] = useState('');
  const [scale, setScale] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setWordIdx((prev) => (prev + 1) % CYCLING_WORDS.length), 2200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (preselectedProduct) {
      setSelected((prev) => (prev.includes(preselectedProduct) ? prev : [...prev, preselectedProduct]));
    }
  }, [preselectedProduct]);

  const toggle = (item: string) =>
    setSelected((prev) => (prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]));

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `SHM Technologies Brief — ${company || name || 'New Project'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nOrganization: ${company}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nSector: ${
      sector || 'Not specified'
    }\nCameras / Scale: ${scale || 'N/A'}\nInterested in: ${selected.join(', ') || 'Not specified'}\n\nProject Notes:\n${message}`
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // No backend yet: hand the completed brief to the visitor's mail app, pre-filled.
    window.location.href = mailtoHref;
  };

  const telHref = `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`;
  const shortAddress = CONTACT_INFO.address.split(',').slice(-3, -1).map((s) => s.trim()).join(', ');

  // Each chip's spot on the orbit (px from its centre on wide screens): founder up top, the rest on the rings.
  const ORBIT_CONTACTS: OrbitContact[] = [
    { label: `${LEADERSHIP_HIGHLIGHT.role}`, value: LEADERSHIP_HIGHLIGHT.name, href: `mailto:${LEADERSHIP_HIGHLIGHT.email}`, photo: MD_HERO_PORTRAIT.src, x: -94, y: -258 },
    { label: 'Call us', value: CONTACT_INFO.phone, href: telHref, icon: Phone, x: -333, y: -192 },
    { label: 'Email us', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}`, icon: Mail, x: 315, y: -221 },
    { label: 'Chat on WhatsApp', value: CONTACT_INFO.phone, href: CONTACT_INFO.whatsappUrl, icon: MessageCircle, external: true, x: -379, y: 67 },
    { label: 'Visit our HQ', value: shortAddress, href: CONTACT_INFO.mapsUrl, icon: MapPin, external: true, x: 381, y: 54 },
  ];

  // Progress through the three steps of the brief.
  const stepsDone = [selected.length > 0, sector !== '', Boolean(name && company && email && message)];
  const doneCount = stepsDone.filter(Boolean).length;

  const FOUNDER_LINKS = [
    { label: 'Email', value: LEADERSHIP_HIGHLIGHT.email, href: `mailto:${LEADERSHIP_HIGHLIGHT.email}`, icon: Mail },
    { label: 'Direct line', value: LEADERSHIP_HIGHLIGHT.phone, href: `tel:${LEADERSHIP_HIGHLIGHT.phone.replace(/\s/g, '')}`, icon: Phone },
  ];

  return (
    <>
      <section
        id="talk"
        data-bg="#9ccecb"
        className="relative isolate overflow-x-clip pb-24 pt-28 lg:pb-32 lg:pt-40"
      >
        <CyberBackdrop tone="light" side="left" />

        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-[74px]">
          {/* Headline */}
          <div className="text-[15px] font-medium text-white/85">Contact</div>
          {/* The heading is the in-view trigger: each word starts clipped inside its mask. */}
          <motion.h2
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ staggerChildren: 0.1 }}
            className="mt-2 text-[clamp(76px,15vw,230px)] font-medium leading-[0.84] tracking-[-0.05em] text-white"
          >
            {["Let's", 'talk.'].map((w) => (
              <span key={w} className="mr-[0.18em] inline-block overflow-hidden pb-[0.06em] align-top">
                <motion.span
                  className="inline-block"
                  variants={{ hidden: { y: '105%' }, shown: { y: '0%' } }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <Reveal className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-[560px] text-[19px] font-medium leading-[1.45] text-[#1c3232]">
              Tell us about your property, existing cameras or software goals. We&apos;ll come back with a proposed
              configuration and a live dashboard walkthrough.
            </p>
            <div className="inline-flex w-fit items-center gap-2.5 rounded-full bg-white/80 px-4 py-2.5 text-[14px] font-medium text-[#1c3232] backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#18b4a2] opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#18b4a2]" />
              </span>
              Replies within 24 hours
            </div>
          </Reveal>

          {/* One-tap ways to reach us, on an orbit */}
          <ContactOrbit contacts={ORBIT_CONTACTS} briefHref="#brief" />

          {/* Brief card */}
          <motion.div
            id="brief"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, ease: EASE }}
            className="mt-6 grid scroll-mt-24 overflow-clip rounded-[36px] bg-white shadow-[0_40px_100px_rgba(18,36,36,0.22)] ring-1 ring-[#1c3232]/[0.06] max-sm:rounded-[28px] lg:grid-cols-[0.8fr_1.2fr]"
          >
            {/* Left: the founder, direct lines and what happens next. Sticky on desktop so it
                stays beside the form instead of leaving an empty column. */}
            <div className="relative isolate bg-[linear-gradient(165deg,#1c3232_0%,#122424_55%,#0b1818_100%)] text-white max-sm:order-last">
              <CyberBackdrop tone="dark" side="right" />
              <div className="flex flex-col gap-10 p-6 sm:p-10 lg:sticky lg:top-24 lg:p-12">
                <div>
                  <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#85efe3]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#85efe3] opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#85efe3]" />
                    </span>
                    Talk to the founder
                  </div>

                  {/* Founder portrait stage */}
                  <div className="relative mt-5 h-[300px] overflow-hidden rounded-[24px] bg-[radial-gradient(100%_90%_at_75%_100%,#1f4d48_0%,#143030_50%,#0e1f1f_100%)] ring-1 ring-inset ring-white/[0.08] sm:h-[340px]">
                    <span aria-hidden="true" className="absolute -bottom-1/3 -right-[10%] h-full w-[80%] rounded-full bg-[#18b4a2]/25 blur-[70px]" />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(#85efe3_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
                    />
                    <img
                      src={MD_HERO_PORTRAIT.src}
                      alt={MD_HERO_PORTRAIT.alt}
                      loading="lazy"
                      className="absolute bottom-0 right-[-6%] h-[100%] w-auto max-w-none object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
                    />
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0b1818] via-[#0b1818]/70 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6">
                      <div className="text-[28px] font-medium leading-none tracking-[-0.025em]">{LEADERSHIP_HIGHLIGHT.name}</div>
                      <div className="mt-2 text-[14px] font-medium text-white/65">
                        {LEADERSHIP_HIGHLIGHT.role} · SHM Technologies
                      </div>
                    </div>
                  </div>

                  {/* Direct lines */}
                  <div className="mt-3 grid gap-2">
                    {FOUNDER_LINKS.map(({ label, value, href, icon: Icon }) => (
                      <a
                        key={label}
                        href={href}
                        className="group flex items-center gap-4 rounded-2xl bg-white/[0.04] px-4 py-3 ring-1 ring-inset ring-white/[0.08] transition hover:bg-white/[0.08] hover:ring-[#85efe3]/40"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#85efe3]/10 text-[#85efe3] transition group-hover:bg-[#85efe3] group-hover:text-[#1c3232]">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">{label}</span>
                          <span className="mt-0.5 block truncate text-[15px] font-medium">{value}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#85efe3]" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-8">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#85efe3]">What happens next</div>
                  <ol className="relative mt-6 space-y-6 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-gradient-to-b before:from-[#85efe3]/50 before:to-white/10">
                    {NEXT_STEPS.map((s, i) => (
                      <li key={s.title} className="relative flex gap-4">
                        <span
                          className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold ${
                            i === 0 ? 'bg-[#85efe3] text-[#1c3232]' : 'bg-[#122424] text-[#85efe3] ring-1 ring-inset ring-[#85efe3]/40'
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span>
                          <span className="block text-[17px] font-medium tracking-[-0.01em]">{s.title}</span>
                          <span className="mt-0.5 block text-[14px] font-medium leading-[1.45] text-white/55">{s.detail}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-8 flex items-start gap-2 text-[13px] font-medium leading-[1.45] text-white/45">
                    <Clock3 className="mt-px h-4 w-4 shrink-0 text-[#85efe3]/70" />
                    {CONTACT_INFO.slaNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: the brief */}
            <div className="p-6 max-sm:px-5 max-sm:pb-8 sm:p-10 lg:p-12">
              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex h-full min-h-[420px] flex-col justify-center rounded-[28px] bg-[linear-gradient(150deg,#f4faf9_0%,#dcf5f2_100%)] p-8 ring-1 ring-inset ring-[#1c3232]/[0.06] sm:p-10"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0f7d70] text-white shadow-[0_10px_30px_rgba(15,125,112,0.35)]">
                      <CheckCircle2 className="h-7 w-7" />
                    </span>
                    <h3 className="mt-6 text-[clamp(32px,3.4vw,48px)] font-medium leading-[1.02] tracking-[-0.03em] text-[#1c3232]">
                      Your brief is ready, {name.split(' ')[0] || 'friend'}.
                    </h3>
                    <p className="mt-4 max-w-[460px] text-[16px] font-medium leading-[1.5] text-[#1c3232]/70">
                      Your email app should have opened with everything filled in. Just press send. If it didn&apos;t open,
                      use the button below or message us on WhatsApp.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a href={mailtoHref} className="inline-flex items-center gap-2 rounded-full bg-[#1c3232] px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-[#0f7d70]">
                        Open email draft <ArrowRight className="h-4 w-4" />
                      </a>
                      <a
                        href={CONTACT_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#85efe3] px-6 py-3.5 text-[15px] font-medium text-[#1c3232] transition hover:bg-[#6fe3d5]"
                      >
                        <MessageCircle className="h-4 w-4" /> WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-3 py-2 text-[15px] font-medium text-[#1c3232]/60 hover:text-[#1c3232]"
                      >
                        Edit brief
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Form header with progress */}
                    <div className="flex flex-col gap-6 border-b border-[#1c3232]/[0.08] pb-8 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0f7d70]">Project brief</div>
                        <h3 className="mt-2 text-[clamp(28px,2.6vw,36px)] font-medium leading-[1.05] tracking-[-0.03em] text-[#1c3232]">
                          Tell us what you&apos;re building.
                        </h3>
                      </div>
                      <div className="w-full shrink-0 sm:w-[190px]" aria-live="polite">
                        <div className="flex items-center justify-between text-[12px] font-semibold text-[#1c3232]/55">
                          <span>{doneCount === 3 ? 'Ready to send' : `${doneCount} of 3 steps`}</span>
                          <span className="tabular-nums text-[#0f7d70]">{Math.round((doneCount / 3) * 100)}%</span>
                        </div>
                        <div className="mt-2 flex gap-1.5">
                          {stepsDone.map((d, i) => (
                            <span
                              key={i}
                              className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${d ? 'bg-[#0f7d70]' : 'bg-[#1c3232]/[0.08]'}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <fieldset className="border-b border-[#1c3232]/[0.08] py-9">
                      <legend className="sr-only">What do you need?</legend>
                      <StepLabel
                        n={1}
                        done={stepsDone[0]}
                        hint="Pick as many as you like."
                        aside={
                          selected.length > 0 && (
                            <span className="shrink-0 rounded-full bg-[#1c3232] px-3 py-1 text-[12px] font-semibold text-[#85efe3]">
                              {selected.length} selected
                            </span>
                          )
                        }
                      >
                        What do you need?
                      </StepLabel>
                      <div className="space-y-5 sm:pl-[46px]">
                        {[
                          { title: 'Software platforms', items: SOFTWARE },
                          { title: 'AI video analytics', items: AI_DASHBOARDS },
                        ].map((group) => (
                          <div key={group.title}>
                            <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1c3232]/45">
                              {group.title}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {group.items.map((item) => (
                                <Chip key={item} on={selected.includes(item)} onClick={() => toggle(item)}>
                                  {item}
                                </Chip>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="border-b border-[#1c3232]/[0.08] py-9">
                      <legend className="sr-only">Your sector</legend>
                      <StepLabel n={2} done={stepsDone[1]} hint="Where the system will run.">
                        Your sector
                      </StepLabel>
                      <div className="flex flex-wrap gap-2 sm:pl-[46px]">
                        {SECTORS.map((s) => (
                          <Chip key={s} on={sector === s} onClick={() => setSector(sector === s ? '' : s)}>
                            {s}
                          </Chip>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="py-9">
                      <legend className="sr-only">About you</legend>
                      <StepLabel n={3} done={stepsDone[2]} hint="So we can reply with a proposal.">
                        About you
                      </StepLabel>
                      <div className="grid gap-4 sm:grid-cols-2 sm:pl-[46px]">
                        <label className={labelClass}>
                          Your name <span className="text-[#0f7d70]">*</span>
                          <input type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={inputClass} />
                        </label>
                        <label className={labelClass}>
                          Company / property <span className="text-[#0f7d70]">*</span>
                          <input type="text" required autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Organisation name" className={inputClass} />
                        </label>
                        <label className={labelClass}>
                          Work email <span className="text-[#0f7d70]">*</span>
                          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className={inputClass} />
                        </label>
                        <label className={labelClass}>
                          Phone
                          <input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 ..." className={inputClass} />
                        </label>
                        <label className={`${labelClass} sm:col-span-2`}>
                          Cameras or users
                          <input type="text" value={scale} onChange={(e) => setScale(e.target.value)} placeholder="e.g. 24 cameras / 180 staff" className={inputClass} />
                        </label>
                        <label className={`${labelClass} sm:col-span-2`}>
                          Tell us about your project <span className="text-[#0f7d70]">*</span>
                          <textarea
                            rows={4}
                            required
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Your cameras, software requirements or site timeline…"
                            className={`${inputClass} resize-none`}
                          />
                        </label>
                      </div>
                    </fieldset>

                    <div className="flex flex-col gap-5 rounded-[22px] bg-[#f4faf9] p-4 ring-1 ring-inset ring-[#1c3232]/[0.06] sm:flex-row sm:items-center sm:justify-between sm:p-3 sm:pl-6">
                      <span className="flex items-center gap-2.5 text-[13px] font-medium leading-[1.4] text-[#1c3232]/60">
                        <Mail className="h-4 w-4 shrink-0 text-[#0f7d70]" />
                        Opens your email app with everything filled in.
                      </span>
                      <button
                        type="submit"
                        className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#1c3232] py-3.5 pl-7 pr-3.5 text-[16px] font-medium text-white shadow-[0_12px_30px_rgba(28,50,50,0.25)] transition hover:bg-[#0f7d70] active:scale-[0.98]"
                      >
                        Send brief
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#85efe3] text-[#1c3232] transition group-hover:translate-x-1">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Signature footer */}
      <footer data-bg="#1c3232" className="relative isolate overflow-x-clip text-white">
        <CyberBackdrop tone="dark" side="right" />
        <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 sm:px-10 xl:px-[80px] lg:pt-32">
          <a href="#talk" className="group block w-fit text-[clamp(44px,5.6vw,80px)] font-medium leading-[1.02] tracking-[-0.035em]">
            <span className="flex items-center gap-3">
              Let&apos;s build
              <ArrowRight className="h-[0.7em] w-[0.7em] text-[#85efe3] transition-transform duration-500 group-hover:translate-x-3" strokeWidth={2.4} />
            </span>
            <span className="flex">
              something&nbsp;
              <span className="relative inline-flex overflow-hidden text-[#85efe3]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={CYCLING_WORDS[wordIdx]}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="inline-block pb-[0.08em]"
                  >
                    {CYCLING_WORDS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </a>

          <div className="mt-24 grid gap-10 border-t border-white/10 pt-12 text-[15px] font-medium sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-white/45">Say hello</div>
              <a href={`mailto:${CONTACT_INFO.email}`} className="mt-2 block hover:text-[#85efe3]">
                {CONTACT_INFO.email}
              </a>
              <a href={telHref} className="mt-1 block hover:text-[#85efe3]">
                {CONTACT_INFO.phone}
              </a>
            </div>
            <div>
              <div className="text-white/45">Visit us</div>
              <a href={CONTACT_INFO.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block max-w-[260px] leading-[1.45] hover:text-[#85efe3]">
                {CONTACT_INFO.address}
              </a>
            </div>
            <div>
              <div className="text-white/45">Leadership</div>
              <div className="mt-2">
                {LEADERSHIP_HIGHLIGHT.name}, {LEADERSHIP_HIGHLIGHT.role}
              </div>
              <a href={`mailto:${LEADERSHIP_HIGHLIGHT.email}`} className="mt-1 block hover:text-[#85efe3]">
                {LEADERSHIP_HIGHLIGHT.email}
              </a>
            </div>
            <div>
              <div className="text-white/45">Follow</div>
              <ul className="mt-2 space-y-1">
                {CONTACT_INFO.socials.map((soc) => (
                  <li key={soc.name}>
                    <a href={soc.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#85efe3]">
                      {soc.name} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-2 text-[13px] font-medium text-white/45 sm:flex-row">
            <span>© 2026 SHM Technologies · Innovating the Future</span>
            <span>AI CCTV dashboard previews show simulated demo data.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
