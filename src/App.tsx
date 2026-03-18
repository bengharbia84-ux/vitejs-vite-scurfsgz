import React, {
  useEffect,
  useMemo,
  useState,
  useRef,
  useCallback,
} from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Car,
  Users,
  ShoppingBag,
  Music,
  MessageCircle,
  Layers,
  Inbox,
  User,
  Camera,
  MessageSquare,
  Video,
  Package,
  Headphones,
  Mail,
  Utensils,
  Search,
  ArrowRight,
  Check,
  Zap,
  Briefcase,
  Instagram,
  Twitter,
  Youtube,
  Disc,
  CheckCircle,
  Maximize,
  Minimize,
  Mic,
  MicOff,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const iconMap = {
  'fa-solid fa-car': Car,
  'fa-solid fa-user-group': Users,
  'fa-solid fa-bag-shopping': ShoppingBag,
  'fa-solid fa-music': Music,
  'fa-regular fa-comment': MessageCircle,
  'fa-solid fa-camera': Camera,
  'fa-solid fa-comment-dots': MessageSquare,
  'fa-solid fa-video': Video,
  'fa-solid fa-message': MessageCircle,
  'fa-solid fa-box': Package,
  'fa-solid fa-headphones': Headphones,
  'fa-solid fa-envelope': Mail,
  'fa-layer-group': Layers,
  'fa-inbox': Inbox,
  'fa-user': User,
  'fa-solid fa-utensils': Utensils,
  'fa-solid fa-magnifying-glass': Search,
  'fa-solid fa-arrow-right': ArrowRight,
  'fa-brands fa-spotify': Disc,
  'fa-brands fa-uber': Car,
  'fa-brands fa-amazon': ShoppingBag,
  'fa-brands fa-tiktok': Video,
  'fa-brands fa-instagram': Instagram,
  'fa-brands fa-x-twitter': Twitter,
  'fa-brands fa-youtube': Youtube,
  'fa-solid fa-bolt': Zap,
  'fa-solid fa-check': Check,
  'fa-solid fa-check-circle': CheckCircle,
  'fa-solid fa-briefcase': Briefcase,
};

const sections = [
  { id: 'hero', label: 'Hook' },
  { id: 'product', label: 'Product' },
  { id: 'problem', label: 'Problem' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'market-feed', label: 'Market Feed' },
  { id: 'passport', label: 'Passport' },
  { id: 'pricing', label: 'Business Model' },
  { id: 'gtm', label: 'Go To Market' },
  { id: 'ask', label: 'The Ask' },
];

const scripts = {
  hero: 'U is a new interface for the internet. Instead of jumping between apps, feeds, and accounts, everything lives in one system — one feed, one inbox, one identity. It turns the internet into a single, organized environment.',
  product:
    'U unifies how people navigate the internet. One feed for content, one inbox for communication, and one profile layer for identity. Everything happens in one place.',
  problem:
    "The internet is connected, but the experience isn't. People jump between apps, logins, feeds, and services just to get through a day. That creates friction, lost context, and constant switching. U fixes that by turning it into one unified interface.",
  'how-it-works':
    'U sits on top of the existing internet. It connects platforms and reorganizes them into familiar surfaces — feed, inbox, and profile. AI helps organize and assist across everything, turning the interface into an intelligent layer.',
  'market-feed':
    'Market Feed brings transactions into the same system. Instead of switching apps, users book, buy, and manage services directly inside the feed. It’s not a separate product — it’s the same interface applied to commerce.',
  passport:
    'U Passport is the identity layer. It lets people share verified information, connect across platforms, and onboard instantly. It reduces friction everywhere — and becomes the foundation of the network over time.',
  pricing:
    'U uses a freemium model. Basic is free. Pro expands workflows. Max unlocks full power-user capabilities. Pricing scales with usage intensity.',
  gtm: 'U is built for broad adoption from day one. It’s useful to anyone navigating fragmented apps — and especially powerful for creators and multi-platform users. Passport drives sharing and onboarding, creating strong network effects.',
  ask: 'The prototype is built, and the direction is clear. This round funds the core team, expands integrations, and brings U to market. The internet is ready for a unified interface — and U is positioned to lead it.',
};

// Premium animation easing
const ease = [0.16, 1, 0.3, 1];

const reveal = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 1, ease },
};

const floatTransition = {
  duration: 8,
  repeat: Infinity,
  ease: 'easeInOut',
};

// Reusable premium styling classes
const glassCardLight =
  'bg-white/60 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04),_0_24px_60px_rgba(0,0,0,0.08),_inset_0_1px_1px_rgba(255,255,255,0.8)]';
const glassCardDark =
  'bg-[#111111]/80 backdrop-blur-2xl border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.4),_0_32px_80px_rgba(0,0,0,0.4),_inset_0_1px_1px_rgba(255,255,255,0.15)]';

const GraphicContainer = React.memo(function GraphicContainer({
  width,
  height,
  children,
}) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    let animationFrameId;
    const observer = new ResizeObserver((entries) => {
      if (entries[0]) {
        animationFrameId = requestAnimationFrame(() => {
          const { width: containerW, height: containerH } =
            entries[0].contentRect;
          const scaleW = containerW / width;
          const scaleH = containerH / height;
          const newScale = Math.min(scaleW, scaleH, 1);
          setScale((prev) =>
            Math.abs(prev - newScale) > 0.005 ? newScale : prev
          );
        });
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [width, height]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[40vh] md:h-[50vh] lg:h-full min-h-[250px] flex items-center justify-center overflow-visible perspective-[1200px]"
    >
      <div
        style={{
          width,
          height,
          transform: `scale(${scale * 0.95})`,
          transformOrigin: 'center',
        }}
        className="absolute flex-shrink-0 will-change-transform"
      >
        {children}
      </div>
    </div>
  );
});

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] ?? 'hero');

  useEffect(() => {
    const root = document.getElementById('main-scroll');
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let maxRatio = 0;
        let activeId = null;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            activeId = entry.target.id;
          }
        });

        if (activeId) setActive(activeId);
      },
      {
        root: root,
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0.1, 0.5, 0.9],
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function scrollToSection(id) {
  const node = document.getElementById(id);
  if (node) {
    node.scrollIntoView({ behavior: 'smooth' });
  }
}

const BrandMark = React.memo(function BrandMark({
  className = '',
  dark = false,
  compact = false,
}) {
  const mainFill = dark ? '#f8f8f8' : '#111111';

  return (
    <div
      className={`relative w-full ${
        compact ? 'max-w-[54px]' : 'max-w-[430px]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 240 280"
        className="relative z-10 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <filter id="uGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="35" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="uShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow
              dx="0"
              dy="24"
              stdDeviation="24"
              floodColor="rgba(0,0,0,0.15)"
            />
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="8"
              floodColor="rgba(0,0,0,0.08)"
            />
          </filter>
          <linearGradient
            id="bandFade"
            x1="0"
            y1="40"
            x2="0"
            y2="210"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" stopOpacity="1" />
            <stop offset="0.5" stopColor="white" stopOpacity="0.8" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="fadeMask">
            <rect x="0" y="0" width="240" height="280" fill="url(#bandFade)" />
          </mask>
        </defs>

        <motion.path
          d="M 30 20 V 180 A 90 90 0 0 0 210 180 V 20 H 150 V 180 A 30 30 0 0 1 90 180 V 20 Z"
          fill="#f28db2"
          filter="url(#uGlow)"
          animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '50% 50%' }}
        />

        <motion.path
          filter="url(#uShadow)"
          d="M 30 20 V 180 A 90 90 0 0 0 210 180 V 20 H 150 V 180 A 30 30 0 0 1 90 180 V 20 Z"
          fill={mainFill}
          animate={{ scale: [1, 1.01, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '50% 50%' }}
        />

        <motion.g
          mask="url(#fadeMask)"
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M 94 50 V 180 A 26 26 0 0 0 120 206"
            fill="none"
            stroke="#f28db2"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 102 75 V 180 A 18 18 0 0 0 120 198"
            fill="none"
            stroke="#98ceb4"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 110 100 V 180 A 10 10 0 0 0 120 190"
            fill="none"
            stroke="#8fb8e5"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    </div>
  );
});

const SectionEyebrow = React.memo(function SectionEyebrow({
  children,
  dark = false,
}) {
  return (
    <div
      className={[
        'mb-4 md:mb-6 text-[11px] md:text-[12px] font-bold uppercase tracking-[0.4em]',
        dark ? 'text-neutral-400' : 'text-neutral-500',
      ].join(' ')}
    >
      {children}
    </div>
  );
});

const SectionHeading = React.memo(function SectionHeading({
  lines,
  dark = false,
  align = 'left',
  subcopy,
}) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      <h2
        className={[
          'font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5rem] font-black uppercase leading-[0.92] tracking-tighter pb-1 bg-clip-text text-transparent',
          dark
            ? 'bg-gradient-to-b from-white via-neutral-100 to-neutral-400'
            : 'bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-500',
        ].join(' ')}
      >
        {lines.map((line, idx) => (
          <div key={idx} className={line === '' ? 'h-4 lg:h-6' : ''}>
            {line}
          </div>
        ))}
      </h2>
      {subcopy ? (
        <p
          className={[
            'mt-5 lg:mt-8 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed pb-2 font-medium',
            align === 'center' ? 'mx-auto' : '',
            dark ? 'text-neutral-400' : 'text-neutral-600',
          ].join(' ')}
        >
          {subcopy}
        </p>
      ) : null}
    </div>
  );
});

const SectionFrame = React.memo(function SectionFrame({
  id,
  children,
  dark = false,
}) {
  return (
    <section
      id={id}
      className={[
        'relative w-full h-screen overflow-hidden px-6 sm:px-10 lg:px-16 shrink-0 snap-center flex items-center justify-center transition-colors duration-1000',
        dark ? 'bg-[#0a0a0a]' : 'bg-transparent',
      ].join(' ')}
    >
      <div className="w-full h-full max-h-[1000px] max-w-[1440px] mx-auto py-8 lg:py-12 flex flex-col justify-center">
        {children}
      </div>
    </section>
  );
});

const SideNav = React.memo(function SideNav({ active }) {
  return (
    <div className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 md:flex">
      <div className="flex flex-col gap-4 rounded-full border border-white/50 bg-white/40 px-3.5 py-5 shadow-[0_20px_40px_rgba(0,0,0,0.08),_inset_0_1px_1px_rgba(255,255,255,0.8)] backdrop-blur-2xl">
        {sections.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              aria-label={label}
              title={label}
              className={[
                'relative h-2.5 w-2.5 rounded-full transition-all duration-500 ease-out',
                isActive
                  ? 'scale-150 bg-black shadow-[0_0_10px_rgba(0,0,0,0.4)]'
                  : 'bg-black/20 hover:scale-125 hover:bg-black/40',
              ].join(' ')}
            >
              {isActive ? (
                <span className="absolute inset-[-6px] rounded-full border border-black/10" />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
});

function ScrollProgress({ containerRef }) {
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed left-0 top-0 z-50 h-[3px] w-full bg-black/5">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-black to-neutral-700 shadow-[0_0_10px_rgba(0,0,0,0.2)]"
        style={{ scaleX }}
      />
    </div>
  );
}

const AmbientBackground = React.memo(function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f4f4f2]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.6),transparent_40%),linear-gradient(180deg,#f8f8f6_0%,#eaeae5_100%)]" />

      <motion.div
        className="absolute left-[5%] top-[10%] h-[30vw] w-[30vw] rounded-full bg-[#efc7d8]/30 blur-[100px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[5%] bottom-[10%] h-[35vw] w-[35vw] rounded-full bg-[#cfe0ee]/30 blur-[120px]"
        animate={{ x: [0, -40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute left-[40%] top-[40%] h-[25vw] w-[25vw] rounded-full bg-[#e0f2de]/30 blur-[90px]"
        animate={{ x: [0, 30, 0], y: [0, -40, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
});

const Surface = React.memo(function Surface({
  className = '',
  children,
  dark = false,
}) {
  return (
    <div
      className={[
        dark ? glassCardDark : glassCardLight,
        'rounded-[40px]',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
});

const FloatingCard = React.memo(function FloatingCard({
  className = '',
  children,
  dark = false,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 1, delay, ease }}
      className={[
        'absolute rounded-[32px] p-6',
        dark ? glassCardDark : glassCardLight,
        className,
      ].join(' ')}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ ...floatTransition, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
});

const BullseyeIcon = React.memo(() => (
  <div className="w-[16px] h-[16px] rounded-full border-[3px] border-white flex items-center justify-center shadow-sm">
    <div className="w-1.5 h-1.5 rounded-full bg-white" />
  </div>
));

const HeroSection = React.memo(function HeroSection() {
  return (
    <SectionFrame id="hero">
      <div className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-0 h-full">
        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-5 order-2 lg:order-1 flex justify-center lg:justify-start"
        >
          <BrandMark className="w-[60%] lg:w-full max-w-[430px]" />
        </motion.div>

        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-6 lg:col-start-6 order-1 lg:order-2 text-center lg:text-left lg:-ml-12 relative z-10"
        >
          <SectionEyebrow>U, powered by IDAI</SectionEyebrow>
          <SectionHeading lines={['UNIVERSALLY', 'YOU']} />
          <p className="mt-5 lg:mt-8 mx-auto lg:mx-0 max-w-md text-base lg:text-lg leading-relaxed text-neutral-600 font-medium">
            One interface for everything you do online.
          </p>
        </motion.div>
      </div>
    </SectionFrame>
  );
});

const ProductSection = React.memo(function ProductSection() {
  return (
    <SectionFrame id="product">
      <div className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-8 h-full">
        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-4 z-10 text-center lg:text-left mt-8 lg:mt-0"
        >
          <SectionEyebrow>The Product</SectionEyebrow>
          <SectionHeading
            lines={['ONE FEED.', 'ONE INBOX.', 'ONE PROFILE.']}
            subcopy={
              <>
                U brings content, communication, identity,
                <br />
                and AI actions into one premium interface.
              </>
            }
            align="left"
          />
        </motion.div>

        <motion.div
          {...reveal}
          className="relative col-span-1 lg:col-span-7 lg:col-start-6 h-full mt-10 lg:mt-0"
        >
          <GraphicContainer width={800} height={800}>
            <motion.div
              className={`absolute left-[22%] top-[5%] w-[340px] h-[820px] -translate-x-1/2 rounded-[48px] border-[10px] border-[#111] ${glassCardLight} overflow-hidden flex flex-col z-10 shadow-[0_40px_100px_rgba(0,0,0,0.2)]`}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="px-6 pt-7 pb-5 flex justify-between items-start bg-white/80 backdrop-blur-md z-20 border-b border-black/5">
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 rounded-full bg-[#111] shadow-inner" />
                  <div className="flex flex-col pt-0.5">
                    <span className="text-[10px] font-bold tracking-[0.25em] text-neutral-400 uppercase leading-none mb-1.5">
                      U Feed
                    </span>
                    <span className="text-[13px] font-bold text-neutral-800 leading-none">
                      All environments
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#f4bdcd] shadow-sm" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#a6e0c0] shadow-sm" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#bcdbf4] shadow-sm" />
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-6 px-5 pb-20 overflow-visible relative z-10 mt-6">
                <div className="bg-white rounded-[28px] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.04)] border border-black/5 transition-transform hover:scale-[1.02]">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f4bdcd] to-[#e0a8b9] flex items-center justify-center text-white font-black text-xl shadow-inner">
                      N
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 w-20 bg-neutral-800 rounded-full" />
                      <div className="h-2 w-24 bg-neutral-300 rounded-full" />
                    </div>
                  </div>
                  <div className="w-full h-[160px] bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-[20px] mb-4 shadow-inner" />
                  <div className="flex justify-between px-2">
                    <span className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase font-bold">
                      Reply
                    </span>
                    <span className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase font-bold">
                      Repost
                    </span>
                    <span className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase font-bold">
                      Sync
                    </span>
                  </div>
                </div>

                <div className="bg-white rounded-[28px] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.04)] border border-black/5 transition-transform hover:scale-[1.02]">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#a6e0c0] to-[#8fc8a9] flex items-center justify-center text-white shadow-inner">
                      <BullseyeIcon />
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 w-20 bg-neutral-800 rounded-full" />
                      <div className="h-2 w-24 bg-neutral-300 rounded-full" />
                    </div>
                  </div>
                  <div className="w-full h-[160px] bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-[20px] mb-4 shadow-inner" />
                  <div className="flex justify-between px-2">
                    <span className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase font-bold">
                      Reply
                    </span>
                    <span className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase font-bold">
                      Repost
                    </span>
                    <span className="text-[9px] tracking-[0.2em] text-neutral-400 uppercase font-bold">
                      Sync
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            <FloatingCard
              className="left-[-20%] top-[25%] w-[280px] z-30"
              delay={0.1}
            >
              <div className="text-[11px] uppercase tracking-widest font-bold text-neutral-500 mb-5 ml-1">
                Unified Inbox
              </div>
              <div className="space-y-3.5">
                <div className="bg-white/80 rounded-[24px] p-3.5 flex items-center gap-4 border border-black/5 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#a6e0c0] to-[#8fc8a9] flex items-center justify-center text-white shadow-inner">
                    <BullseyeIcon />
                  </div>
                  <div className="h-3 w-20 bg-neutral-500 rounded-full" />
                </div>
                <div className="bg-white/80 rounded-[24px] p-3.5 flex items-center gap-4 border border-black/5 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3e4349] to-[#2a2e33] flex items-center justify-center text-white shadow-inner">
                    <Car size={16} fill="currentColor" />
                  </div>
                  <div className="h-3 w-24 bg-neutral-500 rounded-full" />
                </div>
                <div className="bg-white/80 rounded-[24px] p-3.5 flex items-center gap-4 border border-black/5 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#92b7f6] to-[#7a9fe0] flex items-center justify-center text-white shadow-inner">
                    <ShoppingBag size={14} strokeWidth={2.5} />
                  </div>
                  <div className="h-3 w-28 bg-neutral-500 rounded-full" />
                </div>
              </div>
            </FloatingCard>

            <FloatingCard
              className="right-[30%] top-[14%] w-[260px] z-20"
              delay={0.2}
            >
              <div className="text-[11px] uppercase tracking-widest font-bold text-neutral-500 mb-5 ml-1">
                AI Layer
              </div>
              <div className="bg-white/80 rounded-[28px] p-5 flex gap-3.5 border border-black/5 shadow-sm">
                <div className="flex-1 aspect-square rounded-2xl bg-gradient-to-br from-[#f4bdcd] to-[#e0a8b9] shadow-inner" />
                <div className="flex-1 aspect-square rounded-2xl bg-gradient-to-br from-[#a6e0c0] to-[#8fc8a9] shadow-inner" />
                <div className="flex-1 aspect-square rounded-2xl bg-gradient-to-br from-[#bcdbf4] to-[#a5c4dd] shadow-inner" />
              </div>
            </FloatingCard>

            <FloatingCard
              className="right-[22%] bottom-[32%] w-[300px] z-30"
              delay={0.3}
            >
              <div className="text-[11px] uppercase tracking-widest font-bold text-neutral-500 mb-5 ml-1">
                Universal Composer
              </div>
              <div className="bg-white/80 rounded-[28px] p-6 border border-black/5 shadow-sm">
                <div className="h-3 w-28 bg-neutral-300 rounded-full mb-4" />
                <div className="h-3 w-20 bg-neutral-200 rounded-full mb-7" />
                <div className="flex gap-3.5">
                  <div className="flex-[2] h-10 rounded-full bg-gradient-to-r from-[#f4bdcd] to-[#e0a8b9] shadow-inner" />
                  <div className="flex-1 h-10 rounded-full bg-gradient-to-r from-[#a6e0c0] to-[#8fc8a9] shadow-inner" />
                  <div className="flex-1 h-10 rounded-full bg-gradient-to-r from-[#bcdbf4] to-[#a5c4dd] shadow-inner" />
                </div>
              </div>
            </FloatingCard>
          </GraphicContainer>
        </motion.div>
      </div>
    </SectionFrame>
  );
});

const ProblemSection = React.memo(function ProblemSection() {
  const flowApps = useMemo(
    () => [
      {
        name: 'Ride',
        icon: 'fa-solid fa-car',
        chaos: {
          x: 50,
          y: 40,
          r: -12,
          style:
            'bg-gradient-to-br from-[#3A3F46] to-[#2A2F36] text-white shadow-[0_16px_32px_rgba(0,0,0,0.2)] border border-white/10',
        },
        mid: {
          x: 380,
          y: 80,
          r: -4,
          style:
            'bg-gradient-to-br from-[#3A3F46] to-[#2A2F36] text-white shadow-md border border-white/5',
        },
        unified: { y: 110 },
      },
      {
        name: 'Social',
        icon: 'fa-solid fa-user-group',
        chaos: {
          x: 140,
          y: 180,
          r: 15,
          style:
            'bg-gradient-to-br from-[#E8A5B8] to-[#D996A9] text-white shadow-[0_16px_32px_rgba(232,165,184,0.4)] border border-white/20',
        },
        mid: {
          x: 400,
          y: 190,
          r: 5,
          style:
            'bg-gradient-to-br from-[#E8A5B8] to-[#D996A9] text-white shadow-md border border-white/10',
        },
        unified: { y: 210 },
      },
      {
        name: 'Shop',
        icon: 'fa-solid fa-bag-shopping',
        chaos: {
          x: 20,
          y: 320,
          r: -8,
          style:
            'bg-gradient-to-br from-[#7FA8FF] to-[#6A94ED] text-white shadow-[0_16px_32px_rgba(127,168,255,0.4)] border border-white/20',
        },
        mid: {
          x: 360,
          y: 310,
          r: -2,
          style:
            'bg-gradient-to-br from-[#7FA8FF] to-[#6A94ED] text-white shadow-md border border-white/10',
        },
        unified: { y: 310 },
      },
      {
        name: 'Music',
        icon: 'fa-solid fa-music',
        chaos: {
          x: 180,
          y: 460,
          r: 20,
          style:
            'bg-gradient-to-br from-[#5ECF9B] to-[#4CB88A] text-white shadow-[0_16px_32px_rgba(94,207,155,0.4)] border border-white/20',
        },
        mid: {
          x: 420,
          y: 430,
          r: 6,
          style:
            'bg-gradient-to-br from-[#5ECF9B] to-[#4CB88A] text-white shadow-md border border-white/10',
        },
        unified: { y: 410 },
      },
      {
        name: 'Chat',
        icon: 'fa-regular fa-comment',
        chaos: {
          x: 60,
          y: 580,
          r: -15,
          style:
            'bg-gradient-to-br from-[#8FE3C0] to-[#7DCFA8] text-[#143627] shadow-[0_16px_32px_rgba(143,227,192,0.4)] border border-white/20',
        },
        mid: {
          x: 370,
          y: 550,
          r: -5,
          style:
            'bg-gradient-to-br from-[#8FE3C0] to-[#7DCFA8] text-[#143627] shadow-md border border-white/10',
        },
        unified: { y: 510 },
      },
    ],
    []
  );

  return (
    <SectionFrame id="problem">
      <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center h-full relative">
        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-5 text-center lg:text-left z-20 mt-12 lg:mt-0"
        >
          <SectionEyebrow>The Problem</SectionEyebrow>
          <SectionHeading
            lines={[
              'THE INTERNET IS CONNECTED.',
              'THE EXPERIENCE IS FRAGMENTED.',
            ]}
            subcopy={
              <>
                Modern users move through connected services with disconnected
                interfaces,
                <br />
                repeated onboarding,
                <br />
                and constant context switching.
              </>
            }
          />
        </motion.div>

        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-7 h-[50vh] lg:h-full relative z-10 flex items-center justify-center"
        >
          <GraphicContainer width={960} height={700}>
            <div className="absolute inset-0 w-[960px] h-[700px] pointer-events-none">
              <svg className="absolute inset-0 w-full h-full overflow-visible z-0">
                <defs>
                  <linearGradient id="orderFlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(0,0,0,0.0)" />
                    <stop offset="50%" stopColor="rgba(0,0,0,0.1)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0.25)" />
                  </linearGradient>
                  <filter id="svgGlow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {flowApps.map((app, i) => (
                  <g key={`flow-${i}`}>
                    <motion.path
                      d={`M ${app.chaos.x + 160} ${app.chaos.y + 40} C ${
                        app.chaos.x + 260
                      } ${app.chaos.y + 40}, ${app.mid.x - 80} ${
                        app.mid.y + 40
                      }, ${app.mid.x} ${app.mid.y + 40} C ${app.mid.x + 200} ${
                        app.mid.y + 40
                      }, ${700 - 80} ${app.unified.y + 40}, 700 ${
                        app.unified.y + 40
                      }`}
                      fill="none"
                      stroke="url(#orderFlow)"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.5,
                        ease: 'easeInOut',
                        delay: i * 0.1,
                      }}
                    />
                    <motion.g
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.5 + i * 0.1 }}
                    >
                      <motion.path
                        d={`M ${app.chaos.x + 160} ${app.chaos.y + 40} C ${
                          app.chaos.x + 260
                        } ${app.chaos.y + 40}, ${app.mid.x - 80} ${
                          app.mid.y + 40
                        }, ${app.mid.x} ${app.mid.y + 40} C ${
                          app.mid.x + 200
                        } ${app.mid.y + 40}, ${700 - 80} ${
                          app.unified.y + 40
                        }, 700 ${app.unified.y + 40}`}
                        fill="none"
                        stroke="#8fb8e5"
                        strokeWidth="3"
                        strokeDasharray="4 20"
                        filter="url(#svgGlow)"
                        animate={{ strokeDashoffset: [60, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />
                    </motion.g>
                  </g>
                ))}
              </svg>

              {flowApps.map((app, i) => {
                const Icon = iconMap[app.icon];
                return (
                  <div
                    key={`chaos-${app.name}`}
                    className="absolute z-20 pointer-events-auto"
                    style={{ left: app.chaos.x, top: app.chaos.y }}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                        rotate: app.chaos.r,
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                    >
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                          rotate: [app.chaos.r, app.chaos.r + 3, app.chaos.r],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: i * 0.2,
                          ease: 'easeInOut',
                        }}
                        className={`flex items-center gap-4 w-[170px] h-[84px] rounded-[28px] px-5 font-bold ${app.chaos.style}`}
                      >
                        {Icon && <Icon size={22} />}
                        <span className="text-[15px] tracking-wide">
                          {app.name}
                        </span>
                      </motion.div>
                    </motion.div>
                  </div>
                );
              })}

              {flowApps.map((app, i) => {
                const Icon = iconMap[app.icon];
                return (
                  <div
                    key={`mid-${app.name}`}
                    className="absolute z-20 pointer-events-auto"
                    style={{ left: app.mid.x, top: app.mid.y }}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                    >
                      <motion.div
                        animate={{
                          y: [0, -5, 0],
                          rotate: [app.mid.r, app.mid.r],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          delay: i * 0.3,
                          ease: 'easeInOut',
                        }}
                        className={`flex items-center gap-3 w-[150px] h-[70px] rounded-[24px] px-4 font-bold backdrop-blur-xl opacity-90 ${app.mid.style}`}
                      >
                        {Icon && <Icon size={18} className="opacity-90" />}
                        <span className="text-[13px] tracking-wide opacity-90">
                          {app.name}
                        </span>
                      </motion.div>
                    </motion.div>
                  </div>
                );
              })}

              {flowApps.map((app, i) => {
                const Icon = iconMap[app.icon];
                return (
                  <div
                    key={`unified-${app.name}`}
                    className="absolute z-20 pointer-events-auto"
                    style={{ left: 700, top: app.unified.y }}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 1 + i * 0.1 }}
                    >
                      <div
                        className={`w-[230px] h-[84px] ${glassCardLight} rounded-[28px] p-4 flex items-center gap-4 transition-transform hover:scale-[1.02]`}
                      >
                        <div className="w-11 h-11 rounded-full bg-stone-100 flex items-center justify-center border border-black/5 shadow-inner">
                          {Icon && (
                            <Icon size={18} className="text-neutral-600" />
                          )}
                        </div>
                        <div className="flex-1 space-y-2.5">
                          <div className="h-2.5 w-full bg-black/10 rounded-full" />
                          <div className="h-2 w-2/3 bg-black/10 rounded-full" />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </GraphicContainer>
        </motion.div>
      </div>
    </SectionFrame>
  );
});

const HowItWorksSection = React.memo(function HowItWorksSection() {
  const apps = useMemo(
    () => [
      { name: 'Instagram', icon: 'fa-brands fa-instagram', x: 40, y: 150 },
      { name: 'X', icon: 'fa-brands fa-x-twitter', x: 200, y: 200 },
      { name: 'TikTok', icon: 'fa-brands fa-tiktok', x: 0, y: 280 },
      { name: 'WhatsApp', icon: 'fa-solid fa-message', x: 180, y: 320 },
      { name: 'Uber', icon: 'fa-brands fa-uber', x: 20, y: 420 },
      { name: 'Amazon', icon: 'fa-brands fa-amazon', x: 200, y: 460 },
      { name: 'Spotify', icon: 'fa-brands fa-spotify', x: 60, y: 560 },
      { name: 'Gmail', icon: 'fa-solid fa-envelope', x: 180, y: 600 },
    ],
    []
  );

  const surfaces = useMemo(
    () => [
      { label: 'Feed', x: 640, y: 180, icon: 'fa-layer-group' },
      { label: 'Inbox', x: 680, y: 350, icon: 'fa-inbox' },
      { label: 'Profile', x: 640, y: 520, icon: 'fa-user' },
    ],
    []
  );

  return (
    <SectionFrame id="how-it-works">
      <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center h-full relative">
        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-5 text-center lg:text-left z-20 mt-12 lg:mt-0"
        >
          <SectionEyebrow>How It Works</SectionEyebrow>
          <SectionHeading
            lines={['APP PORTALS.', 'UNIFIED FEEDS.', 'AI ASSISTANCE.']}
            subcopy="U connects external platforms and organizes them through IDAI into a unified feed, inbox, and profile."
          />
        </motion.div>

        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-7 h-[50vh] lg:h-full relative z-10 flex items-center justify-center"
        >
          <GraphicContainer width={960} height={700}>
            <div className="absolute inset-0 w-[960px] h-[700px] pointer-events-none">
              <svg className="absolute inset-0 w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="inGlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(0,0,0,0.02)" />
                    <stop offset="100%" stopColor="#f28db2" />
                  </linearGradient>
                  <linearGradient id="outGlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8fb8e5" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0.02)" />
                  </linearGradient>
                  <filter id="svgGlowPink">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="svgGlowBlue">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {apps.map((app, i) => (
                  <g key={`in-line-${i}`}>
                    <motion.path
                      d={`M ${app.x + 80} ${app.y} C ${app.x + 130} ${
                        app.y
                      }, 440 350, 510 350`}
                      fill="none"
                      stroke="url(#inGlow)"
                      strokeWidth="3"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        ease: 'easeInOut',
                        delay: i * 0.1,
                      }}
                    />
                    <motion.g
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.5 + i * 0.1 }}
                    >
                      <motion.path
                        d={`M ${app.x + 80} ${app.y} C ${app.x + 130} ${
                          app.y
                        }, 440 350, 510 350`}
                        fill="none"
                        stroke="#f28db2"
                        strokeWidth="3"
                        strokeDasharray="4 20"
                        filter="url(#svgGlowPink)"
                        animate={{ strokeDashoffset: [60, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />
                    </motion.g>
                  </g>
                ))}

                {surfaces.map((surf, i) => (
                  <g key={`out-line-${i}`}>
                    <motion.path
                      d={`M 510 350 C 580 350, 580 ${surf.y}, ${surf.x - 20} ${
                        surf.y
                      }`}
                      fill="none"
                      stroke="url(#outGlow)"
                      strokeWidth="3"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        ease: 'easeInOut',
                        delay: i * 0.2,
                      }}
                    />
                    <motion.g
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 2 + i * 0.2 }}
                    >
                      <motion.path
                        d={`M 510 350 C 580 350, 580 ${surf.y}, ${
                          surf.x - 20
                        } ${surf.y}`}
                        fill="none"
                        stroke="#8fb8e5"
                        strokeWidth="3"
                        strokeDasharray="4 20"
                        filter="url(#svgGlowBlue)"
                        animate={{ strokeDashoffset: [60, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />
                    </motion.g>
                  </g>
                ))}
              </svg>

              {apps.map((app, i) => {
                const Icon = iconMap[app.icon];
                return (
                  <div
                    key={app.name}
                    className="absolute z-20 pointer-events-auto"
                    style={{ left: app.x, top: app.y }}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.08 }}
                      className="relative -translate-x-1/2 -translate-y-1/2"
                    >
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          delay: i * 0.3,
                          ease: 'easeInOut',
                        }}
                        className={`flex items-center gap-3 w-[170px] h-[64px] rounded-[24px] ${glassCardLight} px-4 text-[14px] font-bold text-neutral-800 transition-transform hover:scale-[1.03]`}
                      >
                        <div className="w-11 h-11 rounded-full bg-stone-100 flex items-center justify-center shrink-0 border border-black/5 shadow-inner">
                          {Icon && <Icon size={18} className="opacity-70" />}
                        </div>
                        {app.name}
                      </motion.div>
                    </motion.div>
                  </div>
                );
              })}

              <div className="absolute left-[510px] top-[350px] z-30 pointer-events-auto -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  animate={{ scale: [1, 1.02, 1] }}
                  className="flex h-[140px] w-[140px] items-center justify-center rounded-[36px] bg-[#111] shadow-[0_32px_80px_rgba(0,0,0,0.25),_inset_0_2px_2px_rgba(255,255,255,0.15)] border border-white/10 ring-1 ring-white/5"
                >
                  <BrandMark dark className="w-[84px] max-w-[84px]" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="text-[12px] uppercase tracking-[0.3em] font-bold text-neutral-500 mt-6"
                >
                  Powered by IDAI
                </motion.div>
              </div>

              {surfaces.map((surf, i) => {
                const Icon = iconMap[surf.icon];
                return (
                  <div
                    key={surf.label}
                    className="absolute z-20 pointer-events-auto"
                    style={{ left: surf.x, top: surf.y }}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 1 + i * 0.2 }}
                      className="relative -translate-x-1/2 -translate-y-1/2"
                    >
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          delay: i * 0.4 + 1,
                          ease: 'easeInOut',
                        }}
                        className={`w-[230px] h-[144px] rounded-[32px] ${glassCardLight} p-6 flex flex-col justify-between transition-transform hover:scale-[1.02]`}
                      >
                        <div className="flex items-center gap-3 text-neutral-800">
                          {Icon && <Icon size={20} />}
                          <span className="text-[13px] uppercase tracking-[0.25em] font-bold">
                            {surf.label}
                          </span>
                        </div>
                        <div className="space-y-2.5 w-full">
                          <div className="flex gap-2.5 mb-3">
                            <div className="h-3 w-3 rounded-full bg-gradient-to-br from-[#f4bdcd] to-[#e0a8b9] shadow-inner" />
                            <div className="h-3 w-3 rounded-full bg-gradient-to-br from-[#a6e0c0] to-[#8fc8a9] shadow-inner" />
                            <div className="h-3 w-3 rounded-full bg-gradient-to-br from-[#bcdbf4] to-[#a5c4dd] shadow-inner" />
                          </div>
                          <div className="h-2 w-full bg-black/10 rounded-full" />
                          <div className="h-2 w-4/5 bg-black/10 rounded-full" />
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </GraphicContainer>
        </motion.div>
      </div>
    </SectionFrame>
  );
});

const MarketFeedSection = React.memo(function MarketFeedSection() {
  const services = [
    {
      label: 'Ride',
      tone: 'bg-gradient-to-br from-[#3A3F46] to-[#2A2F36]',
      icon: 'fa-solid fa-car',
    },
    {
      label: 'Dining',
      tone: 'bg-gradient-to-br from-[#E8A5B8] to-[#D996A9]',
      icon: 'fa-solid fa-utensils',
    },
    {
      label: 'Retail',
      tone: 'bg-gradient-to-br from-[#7FA8FF] to-[#6A94ED]',
      icon: 'fa-solid fa-bag-shopping',
    },
  ];

  return (
    <SectionFrame id="market-feed">
      <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center h-full relative">
        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-4 text-center lg:text-left mt-12 lg:mt-0 lg:-translate-y-8 z-20"
        >
          <SectionEyebrow>Market Feed</SectionEyebrow>
          <SectionHeading
            lines={['BOOK.', 'HAIL.', 'RESERVE.', 'BUY.', 'SELL.']}
            subcopy={
              <>
                Transactions, services, and listings appear in one unified feed.
                <br />
                Commerce becomes native to the U interface instead of a separate
                destination.
              </>
            }
          />
        </motion.div>

        <motion.div
          {...reveal}
          className="relative col-span-1 lg:col-span-7 lg:col-start-6 h-full flex justify-center lg:block"
        >
          <GraphicContainer width={740} height={660}>
            <div className="absolute inset-0 w-[740px] h-[660px] pointer-events-none">
              <div
                className={`absolute left-[20px] top-[30px] w-[420px] h-[580px] rounded-[48px] p-7 flex flex-col pointer-events-auto ${glassCardLight}`}
              >
                <div className="flex items-center justify-between mb-7">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.3em] font-bold text-neutral-500">
                      Market Feed
                    </div>
                    <div className="text-[15px] font-bold text-neutral-800 mt-1">
                      Unified services
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center shadow-inner border border-black/5">
                    <Search size={16} className="text-neutral-600" />
                  </div>
                </div>

                <div className="space-y-4 flex-1">
                  {services.map((service) => {
                    const Icon = iconMap[service.icon];
                    return (
                      <div
                        key={service.label}
                        className="w-full bg-white/80 backdrop-blur-md rounded-[28px] p-4 shadow-[0_12px_32px_rgba(0,0,0,0.04)] border border-white/60 flex items-center gap-4 transition-transform hover:scale-[1.02] cursor-pointer"
                      >
                        <div
                          className={`w-14 h-14 rounded-[20px] ${service.tone} flex items-center justify-center shadow-inner`}
                        >
                          {Icon && (
                            <Icon size={20} className="text-white shadow-sm" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="text-[12px] uppercase tracking-[0.25em] font-bold text-neutral-800 mb-2">
                            {service.label}
                          </div>
                          <div className="h-2.5 w-24 bg-neutral-200 rounded-full" />
                        </div>
                        <div className="h-10 w-10 rounded-full bg-stone-50 flex items-center justify-center border border-black/5 shadow-sm">
                          <ArrowRight size={12} className="text-neutral-500" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 w-full bg-stone-100/80 rounded-[32px] p-6 border border-black/5 shadow-inner">
                  <div className="flex justify-between items-center mb-5">
                    <div className="text-[11px] uppercase tracking-[0.25em] font-bold text-neutral-500">
                      Unified Cart
                    </div>
                    <div className="text-[13px] font-bold text-neutral-800">
                      3 Items
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1 h-14 bg-white rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-white" />
                    <div className="flex-1 h-14 bg-white rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-white" />
                    <div className="flex-1 h-14 bg-white rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-white" />
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 40, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                className={`absolute left-[360px] top-[150px] w-[360px] rounded-[48px] p-8 pointer-events-auto ${glassCardDark}`}
              >
                <div className="text-[11px] uppercase tracking-[0.3em] font-bold text-white/50 mb-8 text-center">
                  Consolidated Checkout
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-white/10 pb-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shadow-inner">
                        <Car size={14} className="text-white/80" />
                      </div>
                      <span className="text-[15px] font-medium text-white/90">
                        Ride
                      </span>
                    </div>
                    <span className="text-[15px] font-semibold text-white">
                      $18.00
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-white/10 pb-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shadow-inner">
                        <Utensils size={14} className="text-white/80" />
                      </div>
                      <span className="text-[15px] font-medium text-white/90">
                        Dinner
                      </span>
                    </div>
                    <span className="text-[15px] font-semibold text-white">
                      $64.00
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-white/10 pb-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shadow-inner">
                        <ShoppingBag size={14} className="text-white/80" />
                      </div>
                      <span className="text-[15px] font-medium text-white/90">
                        Retail
                      </span>
                    </div>
                    <span className="text-[15px] font-semibold text-white">
                      $74.00
                    </span>
                  </div>
                </div>

                <div className="mt-8 pt-2 flex justify-between items-center mb-8">
                  <span className="text-[13px] font-bold text-white/60 uppercase tracking-[0.2em]">
                    Total
                  </span>
                  <span className="text-4xl font-black text-white tracking-tight">
                    $156.00
                  </span>
                </div>

                <button className="w-full bg-white text-neutral-900 font-bold text-[13px] uppercase tracking-[0.2em] py-5 rounded-full shadow-[0_16px_32px_rgba(255,255,255,0.15)] hover:scale-[1.02] transition-transform">
                  Pay with U
                </button>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
                className="absolute left-[300px] top-[70px] bg-white rounded-full shadow-[0_16px_40px_rgba(0,0,0,0.1)] px-5 py-3.5 flex items-center gap-3 border border-black/5 pointer-events-auto"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="text-[11px] uppercase font-bold text-neutral-800 tracking-[0.2em]">
                  Driver arriving
                </span>
              </motion.div>
            </div>
          </GraphicContainer>
        </motion.div>
      </div>
    </SectionFrame>
  );
});

const PassportSection = React.memo(function PassportSection() {
  const instantApps = [
    {
      name: 'Spotify',
      icon: 'fa-brands fa-spotify',
      bg: 'bg-gradient-to-br from-[#5ECF9B] to-[#4CB88A]',
      color: 'text-white',
    },
    {
      name: 'Uber',
      icon: 'fa-brands fa-uber',
      bg: 'bg-gradient-to-br from-[#3A3F46] to-[#2A2F36]',
      color: 'text-white',
    },
    {
      name: 'Amazon',
      icon: 'fa-brands fa-amazon',
      bg: 'bg-gradient-to-br from-[#7FA8FF] to-[#6A94ED]',
      color: 'text-white',
    },
    {
      name: 'Netflix',
      icon: 'N',
      bg: 'bg-gradient-to-br from-[#F497A9] to-[#E38698]',
      color: 'text-white',
    },
    {
      name: 'TikTok',
      icon: 'fa-brands fa-tiktok',
      bg: 'bg-gradient-to-br from-[#555] to-[#333]',
      color: 'text-white',
    },
  ];

  const toggles = [
    { label: 'Profile', state: true },
    { label: 'Phone', state: true },
    { label: 'Email', state: true },
    { label: 'Home Address', state: false },
  ];

  const qrPattern = Array.from({ length: 49 }).map((_, i) => {
    const row = Math.floor(i / 7);
    const col = i % 7;
    const isAnchor =
      (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2);
    if (isAnchor) return true;
    return i % 2 === 0 || i % 5 === 0 || i % 7 === 2;
  });

  return (
    <SectionFrame id="passport">
      <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center h-full relative">
        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-4 text-center lg:text-left mt-12 lg:mt-0 lg:-translate-y-12"
        >
          <SectionEyebrow>U PASSPORT</SectionEyebrow>
          <SectionHeading
            lines={['CONNECT', 'EVERYWHERE', 'AT', 'ONCE.']}
            subcopy={
              <>
                A QR-based identity layer for selective sharing,
                <br />
                instant onboarding, and portable profile
                <br />
                controls across platforms.
              </>
            }
          />
        </motion.div>

        <motion.div
          {...reveal}
          className="relative col-span-1 lg:col-span-7 lg:col-start-6 h-full flex justify-center lg:block"
        >
          <GraphicContainer width={700} height={760}>
            <div className="absolute inset-0 w-[700px] h-[760px]">
              <Surface
                className={`absolute left-[38%] lg:left-[45%] top-1/2 w-[480px] -translate-x-1/2 -translate-y-1/2 p-10 z-20 ${glassCardLight}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[12px] font-bold uppercase tracking-[0.3em] text-neutral-600">
                    Share Passport
                  </div>
                  <div className="rounded-full bg-[#111] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2.5 shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                    Live
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-5 rounded-[28px] bg-stone-100/80 p-5 border border-white shadow-inner">
                  <div className="h-16 w-16 rounded-full bg-[#111] shadow-inner" />
                  <div className="flex-1">
                    <div className="h-3.5 w-36 rounded-full bg-neutral-800" />
                    <div className="mt-3 h-2.5 w-24 rounded-full bg-neutral-400" />
                  </div>
                  <div className="rounded-full bg-[#cfe8d8] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#2c6e49] shadow-sm border border-[#a6e0c0]/50">
                    Verified
                  </div>
                </div>

                <div className="relative mt-12 mb-14 flex justify-center z-40">
                  <div className="absolute inset-0 -m-6 pointer-events-none z-0">
                    <div className="absolute top-0 left-0 w-10 h-10 border-t-[4px] border-l-[4px] border-[#82B1FF] rounded-tl-3xl opacity-80" />
                    <div className="absolute top-0 right-0 w-10 h-10 border-t-[4px] border-r-[4px] border-[#82B1FF] rounded-tr-3xl opacity-80" />
                    <div className="absolute bottom-0 left-0 w-10 h-10 border-b-[4px] border-l-[4px] border-[#82B1FF] rounded-bl-3xl opacity-80" />
                    <div className="absolute bottom-0 right-0 w-10 h-10 border-b-[4px] border-r-[4px] border-[#82B1FF] rounded-br-3xl opacity-80" />
                  </div>

                  <motion.div
                    className="relative z-10 rounded-[40px] bg-white p-8 shadow-[0_24px_60px_rgba(0,0,0,0.08)] border border-black/5"
                    animate={{
                      boxShadow: [
                        '0 24px 60px rgba(0,0,0,0.08)',
                        '0 32px 80px rgba(130,177,255,0.3)',
                        '0 24px 60px rgba(0,0,0,0.08)',
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <div className="grid grid-cols-7 gap-2.5">
                      {qrPattern.map((active, i) => (
                        <div
                          key={i}
                          className={`h-7 w-7 rounded-[8px] ${
                            active ? 'bg-[#111] shadow-sm' : 'bg-black/5'
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </div>

                <div className="space-y-4 relative z-40">
                  {toggles.map((item) => (
                    <div
                      key={item.label}
                      className={`flex items-center justify-between rounded-[24px] px-6 py-5 border transition-all duration-300 ${
                        item.state
                          ? 'bg-white shadow-[0_8px_24px_rgba(0,0,0,0.04)] border-white/60'
                          : 'bg-transparent border-black/5 opacity-60'
                      }`}
                    >
                      <div className="text-[15px] font-bold text-neutral-800 tracking-wide">
                        {item.label}
                      </div>
                      <span
                        className={`h-8 w-14 rounded-full p-1 shadow-inner flex items-center transition-colors duration-300 ${
                          item.state ? 'bg-emerald-400' : 'bg-black/10'
                        }`}
                      >
                        <span
                          className={`block h-6 w-6 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                            item.state ? 'translate-x-6' : 'translate-x-0'
                          }`}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </Surface>

              <FloatingCard
                className="left-[-5%] bottom-[12%] w-60 z-10 hidden lg:block"
                delay={0.18}
              >
                <div className="text-[12px] uppercase tracking-[0.25em] text-neutral-500 mb-5 font-bold text-center">
                  Linked Surfaces
                </div>
                <div className="flex gap-3.5 justify-center">
                  {['Social', 'Commerce', 'Messaging'].map((platform, i) => (
                    <div
                      key={platform}
                      className="flex flex-col items-center gap-3"
                    >
                      <div
                        className={`h-12 w-12 rounded-full shadow-inner flex items-center justify-center ${
                          i === 0
                            ? 'bg-gradient-to-br from-[#F3C3D0] to-[#e8a5b8] text-white'
                            : i === 1
                            ? 'bg-gradient-to-br from-[#E5D3B3] to-[#d4b98c] text-white'
                            : 'bg-gradient-to-br from-[#82B1FF] to-[#6A94ED] text-white'
                        }`}
                      >
                        {i === 0 && <Users size={16} />}
                        {i === 1 && <ShoppingBag size={16} />}
                        {i === 2 && <MessageCircle size={16} />}
                      </div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-600 font-bold">
                        {platform}
                      </div>
                    </div>
                  ))}
                </div>
              </FloatingCard>

              <FloatingCard
                className="right-[-4%] lg:right-[4%] top-[12%] lg:top-[12%] w-[400px] z-30 p-7"
                delay={0.24}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="text-[13px] uppercase tracking-[0.25em] text-neutral-800 font-black">
                    One-Click Account
                  </div>
                  <Zap size={18} className="text-[#82B1FF]" />
                </div>

                <div className="w-full h-12 bg-stone-50 rounded-[20px] flex items-center px-5 mb-7 border border-black/5 shadow-inner">
                  <Search size={14} className="text-neutral-400 mr-3" />
                  <div className="text-[13px] text-neutral-400 font-medium">
                    Search platforms...
                  </div>
                </div>

                <div className="flex justify-between items-center px-1 mb-7">
                  {instantApps.map((app) => {
                    const Icon = iconMap[app.icon];
                    return (
                      <div
                        key={app.name}
                        className="flex flex-col items-center gap-3"
                      >
                        <div
                          className={`w-[52px] h-[52px] rounded-[18px] flex items-center justify-center shadow-md ${app.bg} ${app.color} transition-transform hover:scale-110`}
                        >
                          {app.icon === 'N' ? (
                            <span className="font-black text-[24px] tracking-tighter">
                              N
                            </span>
                          ) : (
                            Icon && <Icon size={24} />
                          )}
                        </div>
                        <span className="text-[11px] font-bold text-neutral-600">
                          {app.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="w-full py-5 bg-gradient-to-r from-[#82B1FF] to-[#6A94ED] rounded-[24px] flex items-center justify-center shadow-[0_12px_24px_rgba(130,177,255,0.4)] transition-transform hover:scale-[1.02] cursor-pointer">
                  <span className="text-[12px] uppercase tracking-[0.25em] font-black text-white">
                    Create / Connect Account
                  </span>
                </div>
              </FloatingCard>
            </div>
          </GraphicContainer>
        </motion.div>
      </div>
    </SectionFrame>
  );
});

const PricingCard = React.memo(function PricingCard({
  tier,
  price,
  copy,
  features,
  featured = false,
  dark = false,
}) {
  return (
    <motion.div
      {...reveal}
      className={[
        'rounded-[40px] p-6 lg:p-8 flex flex-col transition-transform duration-500 hover:-translate-y-2',
        dark
          ? glassCardDark
          : featured
          ? `bg-white/80 backdrop-blur-2xl border-2 border-[#82B1FF]/50 shadow-[0_24px_80px_rgba(130,177,255,0.2),_inset_0_2px_4px_rgba(255,255,255,1)] text-neutral-900`
          : glassCardLight + ' text-neutral-800',
      ].join(' ')}
    >
      <div className="text-[11px] lg:text-xs uppercase tracking-[0.3em] font-bold text-neutral-500 mb-2">
        {tier}
      </div>
      <div className="mt-2 lg:mt-3 text-5xl lg:text-6xl font-black tracking-[-0.06em] bg-clip-text text-transparent bg-gradient-to-b from-current to-current opacity-90">
        {price}
      </div>
      <div className="mt-3 lg:mt-4 text-[15px] font-medium text-neutral-500 min-h-[48px] leading-relaxed">
        {copy}
      </div>

      <div
        className={`mt-6 lg:mt-8 pt-6 lg:pt-8 border-t ${
          dark ? 'border-white/10' : 'border-black/5'
        } space-y-4 text-[15px] font-medium flex-1`}
      >
        {features.map((feature, i) => (
          <div key={i} className="flex items-start gap-4">
            <div
              className={`mt-1 h-4 w-4 rounded-full flex items-center justify-center ${
                dark ? 'bg-white/10 text-white' : 'bg-black/5 text-black'
              }`}
            >
              <Check size={10} className="opacity-80" strokeWidth={3} />
            </div>
            <span className="opacity-80">{feature}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
});

const PricingSection = React.memo(function PricingSection() {
  return (
    <SectionFrame id="pricing">
      <div className="w-full mt-10 lg:mt-0">
        <motion.div {...reveal} className="mb-10 lg:mb-16">
          <SectionEyebrow>Business Model</SectionEyebrow>
          <SectionHeading
            lines={['BASIC.', 'PRO.', 'MAX.']}
            align="center"
            subcopy="Three tiers that scale from simple participation to full power-user control."
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto">
          <PricingCard
            tier="Basic"
            price="$0"
            copy="The free gateway into the U environment."
            features={[
              'Unified social feed',
              'Merged inbox',
              'Full Market Feed access',
              'Standard U Passport',
              'Simultaneous posting (up to 3)',
              'Multi-model AI prompts (up to 3)',
            ]}
          />
          <PricingCard
            tier="Pro"
            price="$24"
            copy="The productivity tier for multi-account workflows."
            featured
            features={[
              'Everything in Basic',
              'Up to 4 custom feed environments',
              'Simultaneous posting (up to 10)',
              'Audio playback & read-aloud',
              'Expanded multi-model AI prompting',
            ]}
          />
          <PricingCard
            tier="Max"
            price="$99"
            copy="Built for creators and power users."
            dark
            features={[
              'Unlimited simultaneous posting',
              'Unlimited custom feed environments',
              'Unlimited multi-model AI prompting',
              'Deep feed analytics',
              'Full voice interface',
            ]}
          />
        </div>
      </div>
    </SectionFrame>
  );
});

const PhoneMockupCard = React.memo(function PhoneMockupCard({
  title,
  desc,
  top,
  left,
  rotate,
  zIndex,
  delay,
  children,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80, y: 40, rotate: rotate - 3 }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease }}
      className={`absolute w-[800px] h-[440px] rounded-[4rem] border-[10px] border-[#111] bg-[#fdfdfc] shadow-[0_40px_100px_rgba(0,0,0,0.25)] overflow-hidden flex flex-row ${zIndex}`}
      style={{ top, left }}
    >
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-8 h-36 bg-[#111] rounded-r-3xl z-50 shadow-sm border-r border-[#333]" />

      <div className="w-[300px] h-full bg-white/90 backdrop-blur-xl p-10 pl-14 z-20 flex flex-col justify-center shrink-0 shadow-[16px_0_32px_rgba(0,0,0,0.04)] border-r border-black/5">
        <h3 className="text-[32px] font-black text-neutral-900 mb-5 leading-[1.1] tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-neutral-900 to-neutral-600">
          {title}
        </h3>
        <p className="text-[16px] text-neutral-500 leading-[1.6] font-medium pr-2">
          {desc}
        </p>
      </div>

      <div className="flex-1 relative h-full overflow-hidden p-8 flex items-center justify-center bg-[#f4f4f2]">
        {children}
      </div>
    </motion.div>
  );
});

const GTMSection = React.memo(function GTMSection() {
  return (
    <SectionFrame id="gtm">
      <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center h-full relative">
        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-4 text-center lg:text-left z-50 mt-12 lg:mt-0 relative"
        >
          <SectionEyebrow>GO TO MARKET</SectionEyebrow>
          <SectionHeading
            lines={['BUILT FOR', 'BROAD ADOPTION', 'FROM DAY ONE.']}
          />
        </motion.div>

        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-8 flex justify-end items-center h-full w-full relative z-10"
        >
          <GraphicContainer width={700} height={700}>
            <div className="absolute inset-0 w-full h-full pointer-events-none">
              <PhoneMockupCard
                title="Internet Users"
                desc="Drawn by the U Passport and free access. Connect services, share identity, and participate without onboarding friction."
                top={-20}
                left={-80}
                rotate={-2}
                zIndex="z-10"
                delay={0.1}
              >
                <div
                  className={`w-full max-w-[340px] rounded-[32px] p-8 shadow-sm flex flex-col items-center ${glassCardLight}`}
                >
                  <div className="text-[16px] uppercase font-bold tracking-widest text-neutral-600 mb-8">
                    U Passport
                  </div>
                  <div className="grid grid-cols-6 gap-2 w-[180px] h-[180px] opacity-80">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-full w-full rounded-[6px] ${
                          i % 2 === 0 || i % 5 === 0
                            ? 'bg-black'
                            : 'bg-black/10'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="mt-8 px-6 py-3.5 bg-[#cfe8d8] text-[#2c6e49] rounded-full text-[14px] uppercase font-bold tracking-widest shadow-inner flex items-center gap-2.5">
                    <CheckCircle size={18} /> Verified
                  </div>
                </div>
              </PhoneMockupCard>

              <PhoneMockupCard
                title="Creators"
                desc="Attracted by simultaneous posting across multiple platforms. U removes the need to publish separately on each network."
                top={-30}
                left={420}
                rotate={3}
                zIndex="z-20"
                delay={0.2}
              >
                <div className="w-full max-w-[380px] flex flex-col">
                  <div className="text-[15px] uppercase font-bold tracking-widest text-neutral-500 mb-5 px-2">
                    Composer
                  </div>
                  <div
                    className={`rounded-[32px] p-8 shadow-sm mb-8 flex-1 ${glassCardLight}`}
                  >
                    <div className="flex items-center gap-5 mb-6">
                      <div className="w-16 h-16 rounded-full bg-[#111] shadow-inner" />
                      <div className="h-4 w-32 bg-black/10 rounded-full" />
                    </div>
                    <div className="space-y-4">
                      <div className="h-3.5 w-full bg-black/10 rounded-full" />
                      <div className="h-3.5 w-5/6 bg-black/10 rounded-full" />
                    </div>
                  </div>
                  <div className="flex gap-4 justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#f4bdcd] to-[#e0a8b9] flex items-center justify-center text-white shadow-md">
                      <Instagram size={26} />
                    </div>
                    <div className="w-16 h-16 rounded-full bg-[#111] flex items-center justify-center text-white shadow-md">
                      <Twitter size={26} />
                    </div>
                    <div className="w-16 h-16 rounded-full bg-[#111] flex items-center justify-center text-white shadow-md">
                      <Video size={26} />
                    </div>
                  </div>
                </div>
              </PhoneMockupCard>

              <PhoneMockupCard
                title="Power Users"
                desc="Users who want feeds, communication, and services unified. U becomes the operating layer for daily digital activity."
                top={340}
                left={-40}
                rotate={-1}
                zIndex="z-30"
                delay={0.3}
              >
                <div className="w-full max-w-[400px] flex flex-col gap-6">
                  <div className="flex items-center gap-3 px-2 pb-2">
                    <div className="h-4 w-4 rounded-full bg-[#82B1FF] shadow-[0_0_10px_rgba(130,177,255,0.8)]" />
                    <div className="text-[15px] uppercase font-bold tracking-widest text-neutral-500">
                      Feed + Inbox
                    </div>
                  </div>
                  <div
                    className={`rounded-[32px] p-6 flex items-center gap-5 ${glassCardLight}`}
                  >
                    <div className="w-16 h-16 rounded-full bg-[#111] text-white flex items-center justify-center shadow-inner">
                      <Twitter size={26} />
                    </div>
                    <div className="space-y-3.5 flex-1">
                      <div className="h-3.5 w-32 bg-black/20 rounded-full" />
                      <div className="h-3.5 w-full bg-black/10 rounded-full" />
                    </div>
                  </div>
                  <div
                    className={`rounded-[32px] p-6 flex items-center gap-5 relative border-[2px] border-[#82B1FF]/40 ${glassCardLight}`}
                  >
                    <div className="absolute top-5 right-5 w-3.5 h-3.5 rounded-full bg-[#82B1FF] shadow-[0_0_8px_rgba(130,177,255,0.8)]" />
                    <div className="w-16 h-16 rounded-full bg-stone-200 flex items-center justify-center text-neutral-500 shadow-inner">
                      <User size={26} />
                    </div>
                    <div className="space-y-3.5 flex-1 pr-6">
                      <div className="h-3.5 w-36 bg-black/20 rounded-full" />
                      <div className="h-3.5 w-full bg-black/10 rounded-full" />
                    </div>
                  </div>
                </div>
              </PhoneMockupCard>

              <PhoneMockupCard
                title="Multi-Account Users"
                desc="Professionals managing multiple identities or environments. Run distinct profiles and workflows inside one system."
                top={310}
                left={460}
                rotate={2}
                zIndex="z-40"
                delay={0.4}
              >
                <div className="w-full max-w-[400px] flex flex-col gap-6">
                  <div className="text-[15px] uppercase font-bold tracking-widest text-neutral-600 mb-2 px-2">
                    Environments
                  </div>

                  <div
                    className={`rounded-[32px] p-7 border-[2px] border-emerald-400 shadow-[0_16px_32px_rgba(52,211,153,0.15)] flex items-center justify-between ${glassCardLight}`}
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-full bg-[#111] shadow-inner" />
                      <span className="text-[18px] font-bold text-neutral-800">
                        Personal
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-emerald-400 flex items-center justify-center text-white shadow-sm">
                      <Check size={18} />
                    </div>
                  </div>

                  <div
                    className={`rounded-[32px] p-7 flex items-center justify-between opacity-80 ${glassCardLight}`}
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#f4bdcd] to-[#e0a8b9] shadow-inner flex items-center justify-center text-white">
                        <Camera size={24} />
                      </div>
                      <span className="text-[18px] font-bold text-neutral-700">
                        Creator
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full border-[3px] border-black/10" />
                  </div>
                </div>
              </PhoneMockupCard>
            </div>
          </GraphicContainer>
        </motion.div>
      </div>
    </SectionFrame>
  );
});

const AskSection = React.memo(function AskSection() {
  return (
    <SectionFrame id="ask" dark>
      <div className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-8 h-full">
        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-5 flex justify-center lg:justify-start"
        >
          <BrandMark
            className="mx-auto lg:mx-0 max-w-[250px] lg:max-w-full"
            dark
          />
        </motion.div>

        <motion.div
          {...reveal}
          className="col-span-1 lg:col-span-6 lg:col-start-7 text-center lg:text-left"
        >
          <SectionEyebrow dark>The Ask</SectionEyebrow>
          <SectionHeading
            dark
            lines={[
              'RAISING SEED CAPITAL',
              'TO BUILD THE NEXT',
              'INTERFACE FOR THE INTERNET.',
            ]}
            subcopy="Funding supports engineering, AI infrastructure, integrations, and launch of the first unified environment."
          />
        </motion.div>
      </div>
    </SectionFrame>
  );
});

function DevSanityChecks() {
  useEffect(() => {
    const ids = sections.map((section) => section.id);
    const uniqueCount = new Set(ids).size;

    console.assert(ids.length === 9, 'Expected exactly 9 sections');
    console.assert(ids.length === uniqueCount, 'Section ids must be unique');
    console.assert(ids[0] === 'hero', 'First section should be hero');
    console.assert(ids[ids.length - 1] === 'ask', 'Last section should be ask');
    console.assert(ids.includes('pricing'), 'Pricing section must exist');
    console.assert(ids.includes('gtm'), 'GTM section must exist');
  }, []);

  return null;
}

export default function App() {
  const ids = useMemo(() => sections.map((s) => s.id), []);
  const active = useActiveSection(ids);
  const scrollRef = useRef(null);
  const activeRef = useRef(active);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const handleNext = useCallback(() => {
    const currentIndex = ids.indexOf(activeRef.current);
    const nextIndex = (currentIndex + 1) % ids.length;
    scrollToSection(ids[nextIndex]);
  }, [ids]);

  const handlePrev = useCallback(() => {
    const currentIndex = ids.indexOf(activeRef.current);
    const prevIndex = (currentIndex - 1 + ids.length) % ids.length;
    scrollToSection(ids[prevIndex]);
  }, [ids]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      const docEl = document.documentElement;
      const requestFS =
        docEl.requestFullscreen ||
        docEl.webkitRequestFullscreen ||
        docEl.msRequestFullscreen;

      if (requestFS) {
        requestFS.call(docEl).catch(() => setIsFullscreen(true));
      } else {
        setIsFullscreen(true);
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => setIsFullscreen(false));
      } else {
        setIsFullscreen(false);
      }
    }
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')
        return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Home') scrollToSection(ids[0]);
      if (e.key === 'End') scrollToSection(ids[ids.length - 1]);
      if (e.key.toLowerCase() === 'm') setShowNotes((prev) => !prev);
      if (e.key.toLowerCase() === 'f') toggleFullscreen();
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleNext, handlePrev, ids, toggleFullscreen]);

  useEffect(() => {
    const handleFullscreenChange = () =>
      setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-[99999] overflow-hidden bg-[#f4f4f2] text-neutral-900 antialiased font-sans transition-colors duration-1000'
          : 'relative h-screen w-screen overflow-hidden bg-[#f4f4f2] text-neutral-900 antialiased font-sans transition-colors duration-1000'
      }
    >
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      <DevSanityChecks />
      <AmbientBackground />
      <ScrollProgress containerRef={scrollRef} />
      <SideNav active={active} />

      <main
        id="main-scroll"
        ref={scrollRef}
        className="h-full w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth hide-scrollbar relative z-10"
      >
        <HeroSection />
        <ProductSection />
        <ProblemSection />
        <HowItWorksSection />
        <MarketFeedSection />
        <PassportSection />
        <PricingSection />
        <GTMSection />
        <AskSection />
      </main>

      <AnimatePresence>
        {showNotes && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className={`fixed bottom-24 left-6 sm:left-10 lg:left-16 w-[90%] max-w-2xl ${glassCardLight} rounded-[32px] p-8 z-50 flex flex-col items-start text-left pointer-events-auto select-text shadow-[0_32px_80px_rgba(0,0,0,0.15)]`}
          >
            <div className="text-[12px] uppercase tracking-[0.2em] text-neutral-500 font-bold mb-4 flex items-center gap-2 select-none">
              <Mic size={16} className="text-[#82B1FF]" /> Presenter Notes
            </div>
            <p className="text-[16px] md:text-[18px] text-neutral-800 leading-[1.8] font-medium selection:bg-[#82B1FF]/30">
              {scripts[active]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-1.5 ${glassCardLight} p-2 rounded-full border border-white/50 transition-opacity hover:opacity-100 opacity-60`}
      >
        <button
          onClick={handlePrev}
          className="p-2.5 rounded-full hover:bg-black/5 text-neutral-700 transition-colors"
          title="Previous Slide"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={handleNext}
          className="p-2.5 rounded-full hover:bg-black/5 text-neutral-700 transition-colors"
          title="Next Slide"
        >
          <ChevronRight size={18} />
        </button>

        <div className="w-px h-6 bg-black/10 mx-1" />

        <button
          onClick={() => setShowNotes(!showNotes)}
          className={`p-2.5 rounded-full transition-all ${
            showNotes
              ? 'bg-[#82B1FF] text-white shadow-md'
              : 'hover:bg-black/5 text-neutral-700'
          }`}
          title="Toggle Spoken Script (M)"
        >
          {showNotes ? <Mic size={18} /> : <MicOff size={18} />}
        </button>

        <div className="w-px h-6 bg-black/10 mx-1" />

        <button
          onClick={toggleFullscreen}
          className="p-2.5 rounded-full hover:bg-black/5 text-neutral-700 transition-colors"
          title="Toggle Fullscreen (F)"
        >
          {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
        </button>

        <div className="w-px h-6 bg-black/10 mx-1" />

        <div className="px-2">
          <BrandMark compact className="w-7 h-7" />
        </div>
      </div>
    </div>
  );
}
