import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  GREETING,
  LEAD_START,
  actionsForText,
  respond,
  speechify,
  type AgentReply,
  type LeadState,
} from '../data/voiceAgentBrain';

// Free voice agent: browser speech recognition + speech synthesis, no paid voice APIs.
// Voice input works in Chrome, Edge and Safari; other browsers can type and still hear replies.
// Answers come from a free AI model via our Supabase function, with keyword rules as a backup.

const AI_URL: string =
  import.meta.env.VITE_VOICE_AI_URL ?? 'https://bsviniqubjajidecpisp.supabase.co/functions/v1/shm-voice-ai';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface AiAnswer {
  reply: string;
  lead: boolean;
  end: boolean;
}

/**
 * What the caller wants, from their current or previous message ("We need HRMS for 150 staff, can I get a quote?").
 * Looks back only one message so an unrelated earlier question isn't sent as the requirement.
 */
function recentRequirement(history: ChatMessage[]): string | undefined {
  const filler =
    /\b(yes|yeah|yep|sure|ok|okay|please|go ahead|(can|could|may) i (get|have)|i want|i'?d like|get|give me|send|a|an|the|quote|quotation|price|pricing|cost|estimate|call me|call back|callback|demo|for it|that|this|thanks?)\b/gi;
  const users = history.filter((m) => m.role === 'user').slice(-2).reverse();
  for (const m of users) {
    const text = m.content.trim();
    if (text.replace(filler, ' ').replace(/[^a-z0-9]+/gi, ' ').trim().split(' ').filter(Boolean).length < 2) continue;
    // Drop the "Can I get a quote?" sentence itself, keep "We need HRMS for 150 staff".
    const kept = text
      .split(/(?<=[.!?])\s+/)
      .filter((s) => !/\b(quote|quotation|pricing|price|cost|call me|callback|call back|demo)\b/i.test(s) || s.split(/\s+/).length > 8)
      .join(' ')
      .replace(/[.!?\s]+$/, '');
    const need = kept || text;
    return need.length > 160 ? `${need.slice(0, 157)}…` : need;
  }
  return undefined;
}

// Switched off for this page visit if the function says it isn't set up (no key) or rejects this site.
let aiAvailable = true;

async function askAi(messages: ChatMessage[]): Promise<AiAnswer | null> {
  try {
    const res = await fetch(AI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
      signal: AbortSignal.timeout(12000),
    });
    if (res.status === 503 || res.status === 403) aiAvailable = false;
    if (!res.ok) return null;
    const data = await res.json();
    if (typeof data?.reply !== 'string' || (!data.reply.trim() && !data.lead)) return null;
    return { reply: data.reply, lead: !!data.lead, end: !!data.end };
  } catch {
    return null; // offline, timeout, CORS: the rules answer instead
  }
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: { transcript: string };
}
interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

const getRecognitionCtor = (): SpeechRecognitionCtor | null => {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: SpeechRecognitionCtor; webkitSpeechRecognition?: SpeechRecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};

// In-app browsers (Instagram, Facebook, ...) usually block the microphone, so voice input fails there.
const IN_APP_BROWSERS: [RegExp, string][] = [
  [/Instagram/i, 'Instagram'],
  [/FBAN|FBAV|FB_IAB|FBIOS|FB4A/i, 'Facebook'],
  [/LinkedInApp/i, 'LinkedIn'],
  [/Snapchat/i, 'Snapchat'],
  [/\bLine\//i, 'LINE'],
  [/musical_ly|BytedanceWebview|TikTok/i, 'TikTok'],
];

function detectInAppBrowser(): string | null {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent;
  return IN_APP_BROWSERS.find(([re]) => re.test(ua))?.[1] ?? null;
}

const isAndroid = () => typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);

/** Android: an intent link that opens this page in Chrome. */
const chromeIntentUrl = () => {
  const { host, pathname, search, hash } = window.location;
  return `intent://${host}${pathname}${search}${hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(window.location.href)};end`;
};

type Status = 'idle' | 'listening' | 'thinking' | 'speaking' | 'muted';

interface Turn {
  from: 'agent' | 'caller';
  text: string;
  actions?: AgentReply['actions'];
}

const STATUS_LABEL: Record<Status, string> = {
  idle: 'Ready',
  listening: 'Listening…',
  thinking: 'Thinking…',
  speaking: 'Speaking…',
  muted: 'Mic off',
};

const QUICK_PROMPTS = ['What services do you offer?', 'Tell me about AI CCTV', 'Get a quote', 'Where is your office?'];

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis?.getVoices() ?? [];
  const prefer = (fn: (v: SpeechSynthesisVoice) => boolean) => voices.find(fn) ?? null;
  // Edge's "Online (Natural)" voices sound best; otherwise prefer voices installed on the device,
  // because Chrome's network "Google" voices sometimes fail silently.
  return (
    prefer((v) => v.lang === 'en-IN' && /natural/i.test(v.name)) ??
    prefer((v) => v.lang === 'en-IN' && v.localService) ??
    prefer((v) => v.lang.startsWith('en') && /natural/i.test(v.name)) ??
    prefer((v) => v.lang.startsWith('en') && v.localService) ??
    prefer((v) => v.lang.startsWith('en')) ??
    null
  );
}

const PhoneIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MicIcon = ({ off }: { off?: boolean }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="2" width="6" height="12" rx="3" />
    <path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4" />
    {off && <path d="M3 3l18 18" />}
  </svg>
);

export function VoiceAgent() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [turns, setTurns] = useState<Turn[]>([]);
  const [interim, setInterim] = useState('');
  const [typed, setTyped] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [inAppBrowser] = useState(detectInAppBrowser);
  const [inAppHintOpen, setInAppHintOpen] = useState(true);
  const [linkCopied, setLinkCopied] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const activeRef = useRef(false); // call in progress
  const mutedRef = useRef(false);
  const speakingRef = useRef(false);
  const listeningRef = useRef(false);
  const speechTokenRef = useRef(0); // ignores end events from replies that were interrupted
  const leadRef = useRef<LeadState>({ stage: 'idle' });
  const historyRef = useRef<ChatMessage[]>([]);
  const turnTokenRef = useRef(0);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const voiceInputSupported = getRecognitionCtor() !== null;

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const load = () => (voiceRef.current = pickVoice());
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [turns, interim]);

  const startListening = useCallback(() => {
    const rec = recognitionRef.current;
    if (!rec || !activeRef.current || mutedRef.current || speakingRef.current || listeningRef.current) return;
    try {
      rec.start();
      listeningRef.current = true;
      setStatus('listening');
    } catch {
      /* already started */
    }
  }, []);

  const stopListening = useCallback(() => {
    if (!listeningRef.current) return;
    listeningRef.current = false;
    try {
      recognitionRef.current?.abort();
    } catch {
      /* ignore */
    }
  }, []);

  const endCall = useCallback(() => {
    activeRef.current = false;
    speechTokenRef.current++;
    turnTokenRef.current++; // drop any AI answer still on its way
    stopListening();
    window.speechSynthesis?.cancel();
    speakingRef.current = false;
    setStatus('idle');
    setInterim('');
  }, [stopListening]);

  const speak = useCallback(
    (reply: AgentReply) => {
      const synth = window.speechSynthesis;
      let finished = false;
      const token = ++speechTokenRef.current;
      const after = () => {
        if (finished || token !== speechTokenRef.current) return;
        finished = true;
        speakingRef.current = false;
        currentUtteranceRef.current = null;
        if (reply.endCall) {
          endCall();
          return;
        }
        if (activeRef.current) {
          setStatus(mutedRef.current ? 'muted' : 'listening');
          // Short gap so the mic doesn't catch the tail of our own voice.
          window.setTimeout(startListening, 300);
        }
      };
      if (!synth) {
        after();
        return;
      }
      stopListening();
      speakingRef.current = true;
      setStatus('speaking');

      // Speak one sentence at a time, starting the next only when the previous ends.
      // (Queuing many utterances at once, or speaking right after cancel(), is unreliable in Chrome.)
      const parts = ((reply.speech ?? reply.text).match(/[^.!?]+[.!?]*/g) ?? [reply.speech ?? reply.text])
        .map((p) => p.trim())
        .filter(Boolean);

      const sayPart = (i: number) => {
        if (token !== speechTokenRef.current) return;
        if (i >= parts.length) {
          after();
          return;
        }
        const u = new SpeechSynthesisUtterance(parts[i]);
        currentUtteranceRef.current = u; // keep a reference: Chrome drops events of garbage-collected utterances
        if (voiceRef.current) u.voice = voiceRef.current;
        u.lang = voiceRef.current?.lang ?? 'en-IN';
        u.rate = 1;
        u.volume = 1;

        let started = false;
        let moved = false;
        let endTimer = 0;
        const next = () => {
          if (moved) return;
          moved = true;
          window.clearTimeout(startTimer);
          window.clearTimeout(endTimer);
          sayPart(i + 1);
        };
        u.onstart = () => {
          started = true;
          window.clearTimeout(startTimer);
          setNotice((n) => (n?.startsWith('Voice') ? null : n));
          // Safety net in case onend never fires.
          endTimer = window.setTimeout(next, parts[i].length * 110 + 6000);
        };
        u.onend = next;
        u.onerror = next;
        // If the browser never starts speaking, say so instead of hanging silently.
        const startTimer = window.setTimeout(() => {
          if (started) return;
          setNotice(
            "Voice isn't playing. Check your volume and that this tab isn't muted (right-click the tab), then try again. Replies still show here.",
          );
          synth.cancel();
          next();
        }, 6000);
        synth.resume(); // Chrome can get stuck in a paused state
        synth.speak(u);
      };

      if (synth.speaking || synth.pending) {
        synth.cancel();
        window.setTimeout(() => sayPart(0), 150);
      } else {
        sayPart(0);
      }
    },
    [endCall, startListening, stopListening],
  );

  const handleCallerText = useCallback(
    async (text: string) => {
      const clean = text.trim();
      if (!clean) return;
      const turnToken = ++turnTokenRef.current;
      setInterim('');
      setTurns((t) => [...t, { from: 'caller', text: clean }]);
      setStatus('thinking');
      historyRef.current.push({ role: 'user', content: clean });

      // Rules answer lead capture, quotes, contact details and goodbyes; the AI answers everything else.
      // If the AI is unavailable (no key yet, daily limit reached, offline), the rules answer instead.
      const rule = respond(clean, leadRef.current);
      let reply = rule.reply;
      let lead = rule.lead;
      if (leadRef.current.stage !== 'name' && lead.stage === 'name' && !lead.need) {
        // A quote/callback request just started: keep any requirement they already said.
        lead = { ...lead, need: recentRequirement(historyRef.current) };
      }
      if (!rule.fixed && aiAvailable) {
        const ai = await askAi(historyRef.current);
        if (turnToken !== turnTokenRef.current) return; // caller said something newer
        if (ai?.lead) {
          // Carry what they already told us (e.g. "I want HRMS for 200 staff") so we don't ask again.
          reply = LEAD_START.reply;
          lead = { ...LEAD_START.lead, need: recentRequirement(historyRef.current) };
        } else if (ai) {
          reply = { text: ai.reply, speech: speechify(ai.reply), actions: actionsForText(ai.reply), endCall: ai.end };
          lead = leadRef.current;
        }
      } else {
        // Small pause so it feels like a conversation rather than an instant pop.
        await new Promise((r) => window.setTimeout(r, 350));
        if (turnToken !== turnTokenRef.current) return;
      }

      leadRef.current = lead;
      historyRef.current.push({ role: 'assistant', content: reply.text });
      historyRef.current = historyRef.current.slice(-12);
      setTurns((t) => [...t, { from: 'agent', text: reply.text, actions: reply.actions }]);
      speak(reply);
    },
    [speak],
  );

  const ensureRecognition = useCallback(() => {
    if (recognitionRef.current) return recognitionRef.current;
    const Ctor = getRecognitionCtor();
    if (!Ctor) return null;
    const rec = new Ctor();
    rec.lang = 'en-IN';
    rec.continuous = false;
    rec.interimResults = true;
    rec.onresult = (e) => {
      let finalText = '';
      let interimText = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript;
        else interimText += r[0].transcript;
      }
      if (interimText) setInterim(interimText);
      if (finalText) {
        listeningRef.current = false;
        handleCallerText(finalText);
      }
    };
    rec.onerror = (e) => {
      listeningRef.current = false;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        mutedRef.current = true;
        setStatus('muted');
        // In-app browsers already show the "open in Chrome/Safari" tip.
        if (!detectInAppBrowser()) {
          setNotice('Microphone access is blocked. Allow the mic in your browser, or type your question below.');
        }
      }
    };
    rec.onend = () => {
      listeningRef.current = false;
      // Recognition stops after each pause; keep the line open while the call is active.
      window.setTimeout(() => {
        if (activeRef.current && !speakingRef.current && !mutedRef.current) startListening();
      }, 250);
    };
    recognitionRef.current = rec;
    return rec;
  }, [handleCallerText, startListening]);

  const startCall = () => {
    setOpen(true);
    if (activeRef.current) return;
    activeRef.current = true;
    mutedRef.current = false;
    leadRef.current = { stage: 'idle' };
    setNotice(
      voiceInputSupported || inAppBrowser
        ? null // in-app browsers get their own hint with an "open in browser" button
        : "Voice input isn't supported in this browser (try Chrome or Edge). You can type, and I'll still answer out loud.",
    );
    if (!voiceInputSupported) mutedRef.current = true;
    ensureRecognition();
    setTurns([{ from: 'agent', text: GREETING.text }]);
    historyRef.current = [{ role: 'assistant', content: GREETING.text }];
    speak(GREETING);
  };

  const toggleMute = () => {
    if (!voiceInputSupported) return;
    mutedRef.current = !mutedRef.current;
    if (mutedRef.current) {
      stopListening();
      setStatus('muted');
    } else {
      setNotice(null);
      startListening();
    }
  };

  const closePanel = () => {
    endCall();
    setOpen(false);
  };

  const submitTyped = (e: FormEvent) => {
    e.preventDefault();
    if (!activeRef.current) {
      activeRef.current = true;
      ensureRecognition();
    }
    handleCallerText(typed);
    setTyped('');
  };

  useEffect(() => () => endCall(), [endCall]);

  const inCall = status !== 'idle';

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={startCall}
          aria-label="Talk to SHM Technologies' voice assistant"
          className="group fixed bottom-[5.25rem] right-5 z-40 flex items-center gap-2 rounded-full bg-[#85efe3] p-3.5 text-[#1c3232] shadow-[0_12px_30px_rgba(28,50,50,0.25)] transition hover:pr-5 sm:bottom-[6.25rem] sm:right-7"
        >
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#85efe3]/50 [animation-duration:2.4s]" aria-hidden="true" />
          <PhoneIcon className="h-6 w-6" />
          <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[140px] sm:inline">
            Talk to us
          </span>
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="SHM voice assistant call"
          className="fixed bottom-5 right-5 z-50 flex max-h-[min(640px,calc(100vh-2.5rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-[28px] bg-[#122424] text-white shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/10 sm:bottom-7 sm:right-7"
        >
          <header className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <div className="relative grid h-11 w-11 place-items-center rounded-full bg-[#85efe3] text-[#1c3232]">
              <PhoneIcon className="h-5 w-5" />
              {(status === 'listening' || status === 'speaking') && (
                <span className="absolute inset-0 animate-ping rounded-full bg-[#85efe3]/40" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">SHM Voice Assistant</p>
              <p className="text-xs text-[#85efe3]" aria-live="polite">
                {STATUS_LABEL[status]}
              </p>
            </div>
            <button
              type="button"
              onClick={closePanel}
              aria-label="Close voice assistant"
              className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-4 text-sm leading-relaxed">
            {turns.map((t, i) => (
              <div key={i} className={t.from === 'caller' ? 'flex justify-end' : 'flex justify-start'}>
                <div
                  className={
                    t.from === 'caller'
                      ? 'max-w-[85%] rounded-2xl rounded-br-md bg-[#85efe3] px-3.5 py-2 text-[#1c3232]'
                      : 'max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2'
                  }
                >
                  <p className="whitespace-pre-line">{t.text}</p>
                  {t.actions && t.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {t.actions.map((a) => (
                        <a
                          key={a.label}
                          href={a.href}
                          target={a.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className={
                            a.label.includes('WhatsApp')
                              ? 'rounded-full bg-[#25d366] px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110'
                              : 'rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/25'
                          }
                        >
                          {a.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {interim && (
              <div className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-md bg-[#85efe3]/40 px-3.5 py-2 italic text-white">{interim}</p>
              </div>
            )}
            {turns.length <= 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleCallerText(q)}
                    className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/85 transition hover:border-[#85efe3] hover:text-[#85efe3]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {inAppBrowser && inAppHintOpen && (
            <div className="mx-5 mb-2 rounded-xl bg-amber-400/15 px-3 py-2.5 text-xs text-amber-100" role="note">
              <div className="flex items-start gap-2">
                <p className="flex-1">
                  <span className="font-semibold">For voice, open this page in {isAndroid() ? 'Chrome' : 'Safari or Chrome'}.</span>{' '}
                  {inAppBrowser}'s built-in browser usually blocks the microphone. You can still type here.
                </p>
                <button
                  type="button"
                  onClick={() => setInAppHintOpen(false)}
                  aria-label="Dismiss tip"
                  className="-mr-1 -mt-0.5 rounded-full px-1.5 text-amber-200/80 hover:text-amber-100"
                >
                  ×
                </button>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {isAndroid() ? (
                  <a
                    href={chromeIntentUrl()}
                    className="rounded-full bg-amber-300 px-3 py-1.5 font-semibold text-[#1c3232] transition hover:brightness-105"
                  >
                    Open in Chrome
                  </a>
                ) : (
                  <span className="text-amber-200/90">Tap ••• or the share icon, then "Open in browser".</span>
                )}
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(window.location.href);
                      setLinkCopied(true);
                      window.setTimeout(() => setLinkCopied(false), 2000);
                    } catch {
                      /* clipboard blocked: the visitor can still use the menu */
                    }
                  }}
                  className="rounded-full bg-white/15 px-3 py-1.5 font-semibold text-white transition hover:bg-white/25"
                >
                  {linkCopied ? 'Link copied' : 'Copy link'}
                </button>
              </div>
            </div>
          )}

          {notice && <p className="mx-5 mb-2 rounded-xl bg-amber-400/15 px-3 py-2 text-xs text-amber-200">{notice}</p>}

          <form onSubmit={submitTyped} className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Or type your question…"
              aria-label="Type your question"
              className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/45 outline-none focus:ring-2 focus:ring-[#85efe3]"
            />
            {voiceInputSupported && inCall && (
              <button
                type="button"
                onClick={toggleMute}
                aria-label={status === 'muted' ? 'Turn microphone on' : 'Turn microphone off'}
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition ${
                  status === 'muted' ? 'bg-white/15 text-white' : 'bg-[#85efe3] text-[#1c3232]'
                }`}
              >
                <MicIcon off={status === 'muted'} />
              </button>
            )}
            {inCall ? (
              <button
                type="button"
                onClick={endCall}
                aria-label="End call"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ef4444] text-white transition hover:brightness-110"
              >
                <PhoneIcon className="h-5 w-5 rotate-[135deg]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={startCall}
                aria-label="Start call"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25d366] text-white transition hover:brightness-110"
              >
                <PhoneIcon className="h-5 w-5" />
              </button>
            )}
          </form>
        </section>
      )}
    </>
  );
}
