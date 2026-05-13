import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Bot,
  BrainCircuit,
  CalendarDays,
  ChevronDown,
  Clock3,
  Code2,
  Coffee,
  Cpu,
  Github,
  Globe2,
  Handshake,
  IndianRupee,
  Instagram,
  Layers3,
  Lightbulb,
  Linkedin,
  MapPin,
  Medal,
  Menu,
  Music2,
  Network,
  PhoneCall,
  Presentation,
  Rocket,
  Sparkles,
  Terminal,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import heroArt from "./assets/sprintx-hero.png";

gsap.registerPlugin(ScrollTrigger);

const REGISTRATION_FORM_URL = "https://forms.gle/6yk9b8r3xeWwwnqY8";
const EVENT_TARGET = new Date("2026-05-15T09:30:00+05:30").getTime();

const navItems = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Timeline", href: "#timeline" },
  { label: "Rewards", href: "#rewards" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

const countdownLabels = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

const heroInfoBadges = [
  { icon: "\u{1F4C5}", label: "15 May 2026" },
  { icon: "\u{1F4CD}", label: "New Seminar Hall (C-402)" },
  { icon: "\u23F0", label: "9:30 AM - 4:30 PM" },
  { icon: "\u{1F4B0}", label: "\u20B9100 per Team" },
];

const terminalSnippets = [
  "const sprint = launch({ tracks: ['web', 'ai', 'open-innovation'] });",
  "await team.prototype({ venue: 'New Seminar Hall C-402', date: '15 May 2026' });",
  "shipFuture({ time: '9:30 AM - 4:30 PM', fee: '\u20B9100 / team' });",
  "mentor.loop('ideate -> build -> present -> celebrate');",
];

const aboutCards = [
  {
    title: "AI Builders",
    body: "Prototype intelligent workflows, agents, assistants, and automation ideas with sharp product thinking.",
    Icon: BrainCircuit,
  },
  {
    title: "Code Studio",
    body: "Turn sketches into responsive products, web apps, dashboards, and polished interfaces in one sprint.",
    Icon: Code2,
  },
  {
    title: "Startup Spark",
    body: "Validate bold ideas, frame the problem clearly, and pitch a prototype that feels investable.",
    Icon: Rocket,
  },
  {
    title: "Innovation Lab",
    body: "Explore any useful solution, from campus tools to social impact ideas and creative developer utilities.",
    Icon: Lightbulb,
  },
];

const tracks = [
  {
    title: "Web Development",
    body: "Craft sleek, fast, responsive experiences with modern frontend patterns and product-ready details.",
    Icon: Layers3,
    accent: "from-cyanx/30 via-bluex/20 to-transparent",
  },
  {
    title: "Artificial Intelligence",
    body: "Build assistants, recommendation flows, automation systems, or AI-powered product features.",
    Icon: Bot,
    accent: "from-violetx/30 via-pinkx/20 to-transparent",
  },
  {
    title: "Open Innovation",
    body: "Choose a real problem, invent the path, and present a working prototype with clear impact.",
    Icon: Globe2,
    accent: "from-mintx/25 via-cyanx/20 to-transparent",
  },
];

const timeline = [
  {
    title: "Registration",
    body: "Teams check in, confirm their registration, and lock in their build direction.",
    Icon: BadgeCheck,
  },
  {
    title: "Opening Ceremony",
    body: "SprintX begins with the challenge brief, judging criteria, and theme orientation.",
    Icon: Sparkles,
  },
  {
    title: "Coding Begins",
    body: "Teams move into focused build mode with rapid ideation, UI, logic, and integrations.",
    Icon: Terminal,
  },
  {
    title: "Mentorship Round",
    body: "Mentors review progress, sharpen scope, and help teams unblock their prototypes.",
    Icon: Handshake,
  },
  {
    title: "Final Presentation",
    body: "Each team demos the product, problem statement, user value, and technical execution.",
    Icon: Presentation,
  },
  {
    title: "Winner Announcement",
    body: "Top teams are recognized with trophies, awards, certificates, and the closing spotlight.",
    Icon: Trophy,
  },
];

const rewards = [
  {
    title: "Winner Trophies",
    body: "Glowing recognition for the strongest build, pitch, execution, and originality.",
    Icon: Trophy,
  },
  {
    title: "Certificates",
    body: "All participants receive certificates for completing the SprintX build sprint.",
    Icon: Award,
  },
  {
    title: "Special Awards",
    body: "Spotlight awards for standout AI, design, innovation, and presentation moments.",
    Icon: Medal,
  },
  {
    title: "Networking",
    body: "Meet builders, mentors, peers, and collaborators across the developer community.",
    Icon: Network,
  },
  {
    title: "Hi-tea Break",
    body: "Recharge during the break and come back sharper for the final stretch.",
    Icon: Coffee,
  },
];

const eventInfo = [
  { label: "Date", value: "15 May 2026", Icon: CalendarDays },
  { label: "Venue", value: "New Seminar Hall (C-402)", Icon: MapPin },
  { label: "Timing", value: "9:30 AM - 4:30 PM", Icon: Clock3 },
  { label: "Registration Fee", value: "\u20B9100 per Team", Icon: IndianRupee },
];

const facultyCoordinators = [
  {
    name: "Mr. Shivam Pandey",
    role: "Faculty Coordinator",
    phone: "7017944688",
  },
  {
    name: "Mr. Shivendra Pratap Singh",
    role: "Faculty Coordinator",
    phone: "7906079124",
  },
];

const studentCoordinators = [
  {
    name: "Rohit Kumar Mishra",
    role: "Advisor",
    phone: "9123155216",
  },
  {
    name: "Aryan Singh",
    role: "President",
    phone: "9060692805",
  },
  {
    name: "Gaurav Shukla",
    role: "Vice-President",
    phone: "7983536078",
  },
  {
    name: "Prakriti Pandey",
    role: "Treasurer",
    phone: "9451568659",
  },
  {
    name: "Hrithik Roshan",
    role: "Web-Master",
    phone: "8092734237",
  },
];

const faqs = [
  {
    question: "Who can participate?",
    answer:
      "Any student team excited to build, prototype, and present a useful technology idea can participate.",
  },
  {
    question: "Team size?",
    answer:
      "SprintX is designed for team participation. Follow your organizing team’s final registration instructions for exact team-size rules.",
  },
  {
    question: "Is prior experience required?",
    answer:
      "No. Curiosity, teamwork, and a willingness to build matter more than prior hackathon experience.",
  },
  {
    question: "What should participants bring?",
    answer:
      "Bring your laptop, charger, student ID, any required development tools, and a clear problem idea if your team already has one.",
  },
];

const particles = Array.from({ length: 70 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  size: `${2 + (index % 4)}px`,
  delay: `${(index % 11) * 0.35}s`,
  duration: `${7 + (index % 9)}s`,
  opacity: 0.18 + (index % 5) * 0.05,
}));

const footerParticles = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 41) % 100}%`,
  top: `${12 + ((index * 29) % 76)}%`,
  delay: `${(index % 8) * 0.28}s`,
  duration: `${5 + (index % 6)}s`,
}));

function getCountdown() {
  const distance = Math.max(EVENT_TARGET - Date.now(), 0);

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

function useCountdown() {
  const [time, setTime] = useState(getCountdown);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

function useTypedTerminal(reduceMotion) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setText(terminalSnippets[0]);
      return undefined;
    }

    const current = terminalSnippets[phraseIndex];
    const atFullText = text === current;
    const atEmptyText = text.length === 0;
    const delay = atFullText ? 1200 : deleting ? 24 : 42;

    const timeout = window.setTimeout(() => {
      if (!deleting && atFullText) {
        setDeleting(true);
        return;
      }

      if (deleting && atEmptyText) {
        setDeleting(false);
        setPhraseIndex((index) => (index + 1) % terminalSnippets.length);
        return;
      }

      setText((value) =>
        deleting ? value.slice(0, -1) : current.slice(0, value.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, phraseIndex, reduceMotion, text]);

  return text;
}

function useMousePosition() {
  const [mouse, setMouse] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const pointerFine = window.matchMedia("(pointer: fine)");

    if (!pointerFine.matches) {
      return undefined;
    }

    const handlePointerMove = (event) => {
      setMouse({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return mouse;
}

function useAmbientAudio() {
  const audioRef = useRef({ context: null, gain: null, oscillators: [] });
  const [audioOn, setAudioOn] = useState(false);

  const stopAudio = (updateState = true) => {
    const { context, gain, oscillators } = audioRef.current;

    if (gain && context) {
      gain.gain.setTargetAtTime(0, context.currentTime, 0.08);
    }

    window.setTimeout(() => {
      oscillators.forEach((oscillator) => {
        try {
          oscillator.stop();
        } catch {
          // The node may already be stopped after quick repeated taps.
        }
      });

      context?.close();
      audioRef.current = { context: null, gain: null, oscillators: [] };
    }, 180);

    if (updateState) {
      setAudioOn(false);
    }
  };

  const startAudio = async () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) {
      return;
    }

    const context = new AudioContext();
    await context.resume();

    const gain = context.createGain();
    gain.gain.value = 0;
    gain.connect(context.destination);
    gain.gain.setTargetAtTime(0.018, context.currentTime, 0.12);

    const frequencies = [55, 82.41, 110];
    const oscillators = frequencies.map((frequency, index) => {
      const oscillator = context.createOscillator();
      const filter = context.createBiquadFilter();
      oscillator.type = index === 1 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      filter.type = "lowpass";
      filter.frequency.value = 440 + index * 120;
      oscillator.connect(filter);
      filter.connect(gain);
      oscillator.start();
      return oscillator;
    });

    audioRef.current = { context, gain, oscillators };
    setAudioOn(true);
  };

  useEffect(() => () => stopAudio(false), []);

  return {
    audioOn,
    toggleAudio: () => {
      if (audioOn) {
        stopAudio();
      } else {
        startAudio();
      }
    },
  };
}

function SplashScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-void"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
    >
      <div className="absolute inset-0 animated-grid opacity-60" />
      <div className="absolute inset-0 mesh-field opacity-70" />
      <motion.div
        className="relative flex w-[min(86vw,440px)] flex-col items-center gap-7 text-center"
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="relative grid h-24 w-24 place-items-center rounded-full border border-cyanx/35 bg-white/[0.04] shadow-neon">
          <div className="absolute inset-2 rounded-full border border-pinkx/30" />
          <Cpu className="h-10 w-10 text-cyanx" aria-hidden="true" />
        </div>
        <div>
          <p className="font-mono text-sm text-cyanx">Booting event core</p>
          <h1 className="mt-2 text-4xl font-black text-white sm:text-5xl">
            SprintX 2026
          </h1>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-neon-line"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.35, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

function CursorGlow({ mouse }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[60] hidden opacity-80 mix-blend-screen md:block"
      style={{
        background: `radial-gradient(460px circle at ${mouse.x}px ${mouse.y}px, rgba(0, 229, 255, 0.12), rgba(255, 47, 179, 0.06) 28%, transparent 58%)`,
      }}
      aria-hidden="true"
    />
  );
}

function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-void">
      <div className="absolute inset-0 mesh-field" />
      <div className="absolute inset-0 animated-grid" />
      <div className="absolute inset-0 scanline opacity-35" />
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            opacity: particle.opacity,
          }}
        />
      ))}
    </div>
  );
}

function RippleButton({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
  target,
  rel,
  ariaLabel,
  magnetic = true,
}) {
  const buttonRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [ripples, setRipples] = useState([]);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });

  const handlePointerDown = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const id = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;

    setRipples((items) => [
      ...items,
      {
        id,
        x: event.clientX - rect.left - size / 2,
        y: event.clientY - rect.top - size / 2,
        size,
      },
    ]);

    window.setTimeout(() => {
      setRipples((items) => items.filter((item) => item.id !== id));
    }, 620);
  };

  const handlePointerMove = (event) => {
    if (!magnetic || reduceMotion || event.pointerType !== "mouse") {
      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();

    if (!rect) {
      return;
    }

    setMagnet({
      x: (event.clientX - rect.left - rect.width / 2) * 0.14,
      y: (event.clientY - rect.top - rect.height / 2) * 0.22,
    });
  };

  const handlePointerLeave = () => {
    if (magnetic) {
      setMagnet({ x: 0, y: 0 });
    }
  };

  const classes =
    variant === "secondary"
      ? "border border-white/15 bg-white/[0.06] text-white hover:border-cyanx/55 hover:bg-cyanx/10"
      : "border border-cyanx/55 bg-cyanx text-void shadow-neon hover:bg-white";

  return (
    <a
      ref={buttonRef}
      href={href}
      onClick={onClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      style={{
        transform: `translate3d(${magnet.x}px, ${magnet.y}px, 0)`,
      }}
      className={`ripple-button magnetic-button group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-bold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyanx ${classes} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </a>
  );
}

function RegisterButton({
  children,
  className = "",
  onRegisterClick,
  onClick,
  ariaLabel = "Open SprintX registration form in a new tab",
}) {
  const handleClick = (event) => {
    onRegisterClick?.(event);
    onClick?.(event);
  };

  return (
    <RippleButton
      href={REGISTRATION_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      ariaLabel={ariaLabel}
      onClick={handleClick}
      className={`register-cta ${className}`}
    >
      {children || (
        <>
          Register Now
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </>
      )}
    </RippleButton>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 34, filter: "blur(12px)" }}
      whileInView={
        reduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, children }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
      <p className="font-mono text-sm font-semibold uppercase text-cyanx">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
        {title}
      </h2>
      {children && (
        <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
          {children}
        </p>
      )}
    </Reveal>
  );
}

function Nav({ audioOn, toggleAudio, onRegisterClick }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-lg border border-white/10 bg-void/65 px-4 py-3 shadow-card backdrop-blur-2xl">
        <a
          href="#hero"
          className="flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyanx"
          aria-label="SprintX 2026 home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-cyanx/40 bg-cyanx/10 shadow-neon">
            <Zap className="h-5 w-5 text-cyanx" aria-hidden="true" />
          </span>
          <span className="hidden text-sm font-black text-white sm:inline">
            SprintX 2026
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyanx"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleAudio}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-slate-200 transition hover:border-cyanx/45 hover:text-cyanx focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyanx"
            aria-label={audioOn ? "Turn ambient audio off" : "Turn ambient audio on"}
          >
            {audioOn ? (
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
          <RegisterButton
            onRegisterClick={onRegisterClick}
            className="hidden sm:inline-flex"
          >
            Register
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </RegisterButton>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu-panel mx-auto mt-2 max-w-7xl rounded-lg border border-white/10 bg-void/90 p-3 shadow-card backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, y: -14, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, y: -14, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="grid gap-1">
              {navItems.map((item) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="mobile-menu-link rounded-lg px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  {item.label}
                </motion.a>
              ))}
              <RegisterButton
                className="mt-2 w-full"
                onClick={() => setOpen(false)}
                onRegisterClick={onRegisterClick}
              >
                Register Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </RegisterButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function FloatingTech() {
  const chips = [
    { label: "AI", Icon: BrainCircuit, className: "left-[6%] top-[24%]" },
    { label: "React", Icon: Code2, className: "right-[8%] top-[21%]" },
    { label: "Build", Icon: Rocket, className: "left-[12%] bottom-[19%]" },
    { label: "Pitch", Icon: Presentation, className: "right-[13%] bottom-[23%]" },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
      {chips.map(({ label, Icon, className }, index) => (
        <motion.div
          key={label}
          className={`floating-chip absolute ${className}`}
          animate={{ y: [0, -16, 0], rotate: [0, index % 2 ? -4 : 4, 0] }}
          transition={{
            duration: 5 + index,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.4,
          }}
        >
          <Icon className="h-4 w-4 text-cyanx" aria-hidden="true" />
          <span>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}

function RegistrationToast({ visible }) {
  return (
    <div
      className="pointer-events-none fixed right-3 top-24 z-[80] flex justify-end sm:right-6"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            className="toast-shell"
            initial={{ opacity: 0, x: 28, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, y: -8, scale: 0.96 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            <div className="grid h-10 w-10 place-items-center rounded-full border border-mintx/35 bg-mintx/10 text-mintx">
              <BadgeCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-black text-white">Registration form opened</p>
              <p className="mt-1 text-xs text-slate-300">
                Complete your SprintX team entry in the new tab.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FloatingMobileRegister({ onRegisterClick }) {
  return (
    <motion.div
      className="mobile-register-dock sm:hidden"
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.48, ease: "easeOut" }}
    >
      <RegisterButton onRegisterClick={onRegisterClick} className="w-full">
        Register Now
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </RegisterButton>
    </motion.div>
  );
}

function Hero({ onRegisterClick }) {
  const countdown = useCountdown();
  const reduceMotion = useReducedMotion();
  const terminalText = useTypedTerminal(reduceMotion);

  return (
    <section
      id="hero"
      className="relative min-h-[92svh] overflow-hidden px-4 pb-14 pt-32 sm:px-6 sm:pt-36 lg:px-8"
    >
      <div className="absolute inset-0 -z-20">
        <img
          className="hero-bg-art h-full w-full object-cover opacity-65"
          src={heroArt}
          alt=""
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,17,0.34),rgba(5,7,17,0.78)_62%,#050711_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050711_0%,rgba(5,7,17,0.28)_45%,#050711_100%)]" />
      </div>

      <FloatingTech />

      <div className="mx-auto flex min-h-[calc(92svh-11rem)] max-w-7xl flex-col items-center justify-center text-center">
        <motion.div
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyanx/30 bg-cyanx/10 px-4 py-2 text-sm font-semibold text-cyanx shadow-neon backdrop-blur-xl"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Music2 className="h-4 w-4" aria-hidden="true" />
          Mini Hackathon • Web Development • AI • Open Innovation
        </motion.div>

        <motion.h1
          className="max-w-6xl text-5xl font-black text-white sm:text-7xl lg:text-8xl"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="glow-text block">SprintX 2026</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-2xl font-black text-white sm:text-4xl"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.12, ease: "easeOut" }}
        >
          Code. Create. Innovate.
        </motion.p>

        <motion.p
          className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.22, ease: "easeOut" }}
        >
          A cinematic build sprint for teams ready to transform bold ideas into
          working prototypes, sharp demos, and future-facing products.
        </motion.p>

        <motion.div
          className="mt-7 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.28, ease: "easeOut" }}
        >
          {heroInfoBadges.map((item, index) => (
            <motion.div
              key={item.label}
              className="hero-info-badge"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, index % 2 ? -5 : 5, 0] }
              }
              transition={{
                duration: 4 + index * 0.35,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.34, ease: "easeOut" }}
        >
          <RegisterButton
            onRegisterClick={onRegisterClick}
            className="w-full sm:w-auto"
          >
            Register Now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </RegisterButton>
          <RippleButton href="#about" variant="secondary" className="w-full sm:w-auto">
            Explore Event
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </RippleButton>
        </motion.div>

        <motion.p
          className="urgency-text mt-4"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.46, ease: "easeOut" }}
        >
          <span aria-hidden="true" />
          Limited Slots Available
        </motion.p>

        <Reveal className="mt-10 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {countdownLabels.map((item) => (
            <div key={item.key} className="countdown-card">
              <span className="font-mono text-3xl font-black text-white sm:text-4xl">
                {String(countdown[item.key]).padStart(2, "0")}
              </span>
              <span className="mt-1 text-xs font-semibold uppercase text-slate-300">
                {item.label}
              </span>
            </div>
          ))}
        </Reveal>

        <Reveal className="terminal-panel mt-8 w-full max-w-4xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-pinkx" />
              <span className="h-3 w-3 rounded-full bg-amberx" />
              <span className="h-3 w-3 rounded-full bg-mintx" />
            </div>
            <span className="font-mono text-xs text-slate-400">sprintx.core</span>
          </div>
          <pre className="min-h-[96px] whitespace-pre-wrap break-words px-4 py-5 text-left font-mono text-sm leading-7 text-slate-200 sm:text-base">
            <span className="text-cyanx">visitor@sprintx</span>
            <span className="text-slate-500">:~$ </span>
            <span>{terminalText}</span>
            <span className="terminal-cursor" aria-hidden="true" />
          </pre>
        </Reveal>
      </div>
    </section>
  );
}

function AboutSection({ onRegisterClick }) {
  return (
    <Section id="about">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="font-mono text-sm font-semibold uppercase text-cyanx">
            About SprintX
          </p>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            A fast, focused mini hackathon for builders with serious momentum.
          </h2>
          <p className="mt-6 text-lg leading-9 text-slate-300">
            SprintX 2026 brings teams into one high-energy day of ideation,
            prototyping, mentoring, and demo storytelling. The challenge is
            simple: choose a meaningful problem, build a functional solution,
            and present it with clarity.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-400">
            The event centers on web development, artificial intelligence, and
            open innovation, giving every team room to ship something useful,
            creative, and technically confident.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              ["3", "Tracks"],
              ["1", "Build Day"],
              ["\u20B9100", "Per Team"],
            ].map(([value, label]) => (
              <div key={label} className="metric-tile">
                <span className="text-2xl font-black text-white">{value}</span>
                <span className="text-xs font-semibold uppercase text-slate-400">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <RegisterButton
              onRegisterClick={onRegisterClick}
              className="w-full sm:w-auto"
            >
              Reserve Team Slot
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </RegisterButton>
            <RippleButton href="#timeline" variant="secondary" className="w-full sm:w-auto">
              View Timeline
              <Clock3 className="h-4 w-4" aria-hidden="true" />
            </RippleButton>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {aboutCards.map(({ title, body, Icon }, index) => (
            <Reveal key={title} delay={index * 0.07}>
              <motion.article
                className="glass-card group h-full p-5"
                whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
              >
                <div className="icon-shell">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-black text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{body}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function TracksSection({ onRegisterClick }) {
  return (
    <Section id="tracks" className="overflow-hidden">
      <SectionHeader eyebrow="Themes / Tracks" title="Choose your build vector.">
        Three challenge directions, one shared goal: ship a prototype that feels
        useful, original, and ready for a real audience.
      </SectionHeader>

      <div className="grid gap-5 lg:grid-cols-3">
        {tracks.map(({ title, body, Icon, accent }, index) => (
          <Reveal key={title} delay={index * 0.08}>
            <motion.article
              className="tilt-card group relative h-full overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-card backdrop-blur-xl"
              whileHover={{ y: -12, rotateX: -5, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 220, damping: 16 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />
              <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                <div className="absolute inset-px rounded-lg border border-cyanx/45 shadow-neon" />
              </div>
              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <div className="icon-shell">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 font-mono text-xs text-slate-300">
                    Track 0{index + 1}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-white">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{body}</p>
                <div className="mt-7 h-px w-full bg-neon-line opacity-70" />
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <RegisterButton
          onRegisterClick={onRegisterClick}
          className="w-full max-w-sm sm:w-auto"
        >
          Register for a Track
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </RegisterButton>
      </Reveal>
    </Section>
  );
}

function TimelineSection() {
  return (
    <Section id="timeline">
      <SectionHeader eyebrow="Roadmap" title="One day. Six focused phases.">
        The flow keeps teams moving from check-in to final spotlight with enough
        structure to build fast and enough space to think deeply.
      </SectionHeader>

      <div className="relative mx-auto max-w-4xl">
        <div className="absolute bottom-0 left-5 top-0 w-px bg-white/10 sm:left-1/2" />
        <div className="timeline-line-fill absolute left-5 top-0 w-px bg-neon-line sm:left-1/2" />
        <div className="space-y-7">
          {timeline.map(({ title, body, Icon }, index) => (
            <Reveal key={title} delay={index * 0.05}>
              <div
                className={`relative grid gap-4 pl-14 sm:grid-cols-2 sm:pl-0 ${
                  index % 2 ? "sm:text-left" : "sm:text-right"
                }`}
              >
                <div className={index % 2 ? "sm:col-start-2 sm:pl-12" : "sm:pr-12"}>
                  <motion.article
                    className="timeline-card"
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <span className="font-mono text-xs font-semibold text-cyanx">
                      Phase {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 text-xl font-black text-white">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{body}</p>
                  </motion.article>
                </div>
                <div className="absolute left-0 top-3 grid h-10 w-10 place-items-center rounded-full border border-cyanx/40 bg-void shadow-neon sm:left-1/2 sm:-translate-x-1/2">
                  <Icon className="h-5 w-5 text-cyanx" aria-hidden="true" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function RewardsSection({ onRegisterClick }) {
  return (
    <Section id="rewards">
      <SectionHeader eyebrow="Prize & Rewards" title="Recognition that lights up the room.">
        SprintX celebrates great execution, brave ideas, thoughtful teamwork,
        and the energy it takes to present a prototype under pressure.
      </SectionHeader>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
        {rewards.map(({ title, body, Icon }, index) => (
          <Reveal key={title} delay={index * 0.06}>
            <motion.article
              className="reward-card group h-full p-5 text-center"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 240, damping: 17 }}
            >
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-lg border border-amberx/35 bg-amberx/10 text-amberx shadow-pink transition group-hover:scale-110">
                <Icon className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-black text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{body}</p>
            </motion.article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <RegisterButton
          onRegisterClick={onRegisterClick}
          className="w-full max-w-sm sm:w-auto"
        >
          Claim Your Build Pass
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </RegisterButton>
      </Reveal>
    </Section>
  );
}

function EventInfoSection({ onRegisterClick }) {
  return (
    <Section id="event-info" className="pt-10 sm:pt-14">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {eventInfo.map(({ label, value, Icon }, index) => (
          <Reveal key={label} delay={index * 0.06}>
            <motion.article
              className="info-card"
              whileHover={{ y: -8, rotateX: 3 }}
              transition={{ type: "spring", stiffness: 240, damping: 18 }}
            >
              <div className="icon-shell">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="mt-5 block text-sm font-semibold uppercase text-slate-400">
                {label}
              </span>
              <strong className="mt-2 block text-xl text-white">{value}</strong>
            </motion.article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8 flex justify-center">
        <RegisterButton
          onRegisterClick={onRegisterClick}
          className="w-full max-w-sm sm:w-auto"
        >
          Register for SprintX
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </RegisterButton>
      </Reveal>
    </Section>
  );
}

function CoordinatorCard({ person, type = "student", delay = 0 }) {
  const isFaculty = type === "faculty";

  return (
    <Reveal delay={delay}>
      <motion.article
        className={`coordinator-card ${
          isFaculty ? "coordinator-card--faculty" : "coordinator-card--student"
        }`}
        whileHover={{ y: -9, rotateX: 2, rotateY: isFaculty ? -2 : 2 }}
        transition={{ type: "spring", stiffness: 230, damping: 18 }}
      >
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="coordinator-role">{person.role}</span>
            <h3 className="mt-3 text-xl font-black text-white">{person.name}</h3>
          </div>
          <div className="coordinator-icon" aria-hidden="true">
            {isFaculty ? (
              <Award className="h-6 w-6" />
            ) : (
              <Users className="h-6 w-6" />
            )}
          </div>
        </div>

        <a
          className="coordinator-phone"
          href={`tel:+91${person.phone}`}
          aria-label={`Call ${person.name}`}
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span>{person.phone}</span>
        </a>
      </motion.article>
    </Reveal>
  );
}

function TeamSection() {
  return (
    <Section id="team" className="overflow-hidden">
      <SectionHeader
        eyebrow="Team / Coordinators"
        title="The Team Behind SprintX"
      >
        Meet the coordinators powering the innovation.
      </SectionHeader>

      <div className="relative">
        <div className="team-scan-panel" aria-hidden="true" />

        <Reveal className="mb-7 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-sm font-semibold uppercase text-amberx">
              Faculty Coordinators
            </p>
            <div className="mt-3 h-px w-44 bg-gradient-to-r from-amberx via-pinkx to-transparent" />
          </div>
          <BadgeCheck className="hidden h-7 w-7 text-amberx sm:block" aria-hidden="true" />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {facultyCoordinators.map((person, index) => (
            <CoordinatorCard
              key={person.phone}
              person={person}
              type="faculty"
              delay={index * 0.06}
            />
          ))}
        </div>

        <Reveal className="mb-7 mt-12 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-sm font-semibold uppercase text-cyanx">
              Student Coordinators
            </p>
            <div className="mt-3 h-px w-44 bg-gradient-to-r from-cyanx via-violetx to-transparent" />
          </div>
          <Terminal className="hidden h-7 w-7 text-cyanx sm:block" aria-hidden="true" />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {studentCoordinators.map((person, index) => (
            <CoordinatorCard
              key={person.phone}
              person={person}
              delay={index * 0.05}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq">
      <SectionHeader eyebrow="FAQ" title="Quick answers before you sprint." />

      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((item, index) => {
          const open = openIndex === index;

          return (
            <Reveal key={item.question} delay={index * 0.04}>
              <div className="faq-item">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyanx"
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  aria-expanded={open}
                >
                  <span className="text-base font-black text-white sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-cyanx transition ${
                      open ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-7 text-slate-300">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function RegistrationCta({ onRegisterClick }) {
  return (
    <Section id="register" className="pb-16">
      <Reveal>
        <div className="cta-surface relative overflow-hidden rounded-lg border border-cyanx/25 bg-white/[0.055] px-5 py-14 text-center shadow-card backdrop-blur-2xl sm:px-10 sm:py-20">
          <div className="absolute inset-0 cta-lines" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl">
            <p className="font-mono text-sm font-semibold uppercase text-cyanx">
              Registration Open
            </p>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-6xl">
              Ready to Build the Future?
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
              Bring your team, your laptop, and the idea you cannot stop thinking
              about. SprintX 2026 is where the prototype starts moving.
            </p>
            <div className="mt-8">
              <RegisterButton onRegisterClick={onRegisterClick}>
                Register via Google Form
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </RegisterButton>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function Footer({ onRegisterClick }) {
  return (
    <footer className="footer-shell relative overflow-hidden border-t border-white/10 bg-black/30 px-4 py-10 sm:px-6 lg:px-8">
      <div className="absolute inset-0 footer-gradient" aria-hidden="true" />
      <div className="absolute inset-0 footer-particle-field" aria-hidden="true">
        {footerParticles.map((particle) => (
          <span
            key={particle.id}
            className="footer-particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-cyanx/40 bg-cyanx/10 shadow-neon">
              <Zap className="h-5 w-5 text-cyanx" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-black text-white">SprintX 2026</p>
              <p className="text-sm text-slate-400">Coding Club • Innovation Cell</p>
            </div>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Code. Create. Innovate. Built for developers, designers, founders,
            and curious teams ready to sprint from idea to demo.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <RegisterButton onRegisterClick={onRegisterClick} className="w-full sm:w-auto">
            Register
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </RegisterButton>
          <div className="flex items-center gap-3">
            {[
              { label: "GitHub", Icon: Github, href: "#hero" },
              {
                label: "Instagram",
                Icon: Instagram,
                href: "https://www.instagram.com/codesphere_tulas?igsh=ZG4xM2RraHNlemlp",
              },
              {
                label: "LinkedIn",
                Icon: Linkedin,
                href: "https://www.linkedin.com/in/codesphere-tula-s-institute-4b51653b8?utm_source=share_via&utm_content=profile&utm_medium=member_android",
              },
              { label: "Community", Icon: Users, href: "#hero" },
            ].map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300 transition hover:border-cyanx/50 hover:text-cyanx focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyanx cursor-pointer"
                aria-label={label}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom relative mx-auto mt-10 max-w-7xl pt-7 text-center">
        <p
          className="footer-bottom-line"
          aria-label="Copyright 2026 CodeSphere. Crafted and Built with love by Hrithik Roshan."
        >
          <span>&copy; 2026 CodeSphere</span>
          <span className="footer-divider" aria-hidden="true">
            •
          </span>
          <span className="footer-crafted">
            Crafted &amp; Built with{" "}
            <span className="footer-heart" aria-hidden="true">
              {"\u2764\uFE0F"}
            </span>{" "}
            by <span className="footer-dev-name">Hrithik Roshan</span>
          </span>
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [registerToastVisible, setRegisterToastVisible] = useState(false);
  const toastTimerRef = useRef(0);
  const reduceMotion = useReducedMotion();
  const mouse = useMousePosition();
  const { audioOn, toggleAudio } = useAmbientAudio();

  const gsapConfig = useMemo(
    () => ({
      enabled: !reduceMotion,
    }),
    [reduceMotion],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  const handleRegisterClick = () => {
    window.clearTimeout(toastTimerRef.current);
    setRegisterToastVisible(false);

    window.requestAnimationFrame(() => {
      setRegisterToastVisible(true);
      toastTimerRef.current = window.setTimeout(() => {
        setRegisterToastVisible(false);
      }, 2800);
    });
  };

  useEffect(
    () => () => {
      window.clearTimeout(toastTimerRef.current);
    },
    [],
  );

  useLayoutEffect(() => {
    if (!gsapConfig.enabled) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.to(".hero-bg-art", {
        yPercent: 10,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".timeline-line-fill", {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: "#timeline",
          start: "top 70%",
          end: "bottom 62%",
          scrub: true,
        },
      });

      gsap.to(".cta-surface", {
        backgroundPosition: "200% 50%",
        duration: 9,
        repeat: -1,
        ease: "none",
      });
    });

    return () => context.revert();
  }, [gsapConfig.enabled]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-void font-display text-slate-100 antialiased selection:bg-cyanx selection:text-void">
      <AnimatePresence>{!loaded && <SplashScreen />}</AnimatePresence>
      <AmbientBackground />
      <CursorGlow mouse={mouse} />
      <RegistrationToast visible={registerToastVisible} />
      <Nav
        audioOn={audioOn}
        toggleAudio={toggleAudio}
        onRegisterClick={handleRegisterClick}
      />
      <main>
        <Hero onRegisterClick={handleRegisterClick} />
        <AboutSection onRegisterClick={handleRegisterClick} />
        <TracksSection onRegisterClick={handleRegisterClick} />
        <TimelineSection />
        <RewardsSection onRegisterClick={handleRegisterClick} />
        <EventInfoSection onRegisterClick={handleRegisterClick} />
        <TeamSection />
        <FaqSection />
        <RegistrationCta onRegisterClick={handleRegisterClick} />
      </main>
      <Footer onRegisterClick={handleRegisterClick} />
      <FloatingMobileRegister onRegisterClick={handleRegisterClick} />
    </div>
  );
}
