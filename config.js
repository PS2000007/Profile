/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║                 PORTFOLIO — SITE SETTINGS                ║
 * ║                                                          ║
 * ║  Your CONTENT (bio, skills, experience, projects, …)     ║
 * ║  lives in  profile.json  and is edited through the       ║
 * ║  Pages CMS form:  https://app.pagescms.org               ║
 * ║                                                          ║
 * ║  This file only holds technical settings that the form   ║
 * ║  doesn't need to touch: theme, navigation, and the       ║
 * ║  auto-calculated experience.                             ║
 * ╚══════════════════════════════════════════════════════════╝
 */

/* ── EXPERIENCE (auto-calculated) ───────────────────────────
 |  Total experience is computed from this start date on every
 |  page load, so it increases by itself each month.
 |  month is 1-based (5 = May).
 |  In profile.json, write anywhere in the tagline, bio, or highlights:
 |    {years}       → e.g. "4.6+"  (decimal years, rounded DOWN)
 |    {experience}  → e.g. "4 years 7 months"
 |  The hero counter shows the decimal form (4.6+ … 5+ on 1 May 2027).
 ─────────────────────────────────────────────────────────── */
const CAREER_START = { year: 2022, month: 5 };

const EXP = (() => {
  const now = new Date();
  const total = Math.max(0,
    (now.getFullYear() - CAREER_START.year) * 12 + (now.getMonth() + 1 - CAREER_START.month));
  const years = Math.floor(total / 12), months = total % 12;
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  // Decimal years from the exact start day, rounded DOWN so it never overstates
  const startDate = new Date(CAREER_START.year, CAREER_START.month - 1, 1);
  const decimal = Math.max(0, Math.floor((now - startDate) / (365.25 * 864e5) * 10) / 10);
  return {
    years, months, totalMonths: total, decimal,
    decimalText: decimal + '+',
    text: months ? `${plural(years, 'year')} ${plural(months, 'month')}` : plural(years, 'year'),
  };
})();

const CONFIG = {

  /* ── CONTACT DELIVERY ───────────────────────────────────────
   |  The contact form lets the visitor send their message via
   |  WhatsApp or Email — no API keys or accounts required.
   |  Recipients come from personal.phone / personal.email in
   |  profile.json.
   ─────────────────────────────────────────────────────────── */

  /* ── THEME ─────────────────────────────────────────────── */
  theme: {
    defaultMode: 'dark',          // 'dark' | 'light'
    accentColor:  '#7c3aed',      // primary violet
    accentColor2: '#06b6d4',      // secondary cyan
    accentColor3: '#f59e0b',      // highlight amber
    particleCount: 80,            // background particles (lower = better perf)
    enableCursor:  true,          // custom animated cursor
    enableParticles: true,        // particle network background
    enableTilt: true,             // 3D card tilt on hover
  },

  /* ── NAV LINKS ──────────────────────────────────────────── */
  navLinks: [
    { label: 'About',     href: '#about'    },
    { label: 'Skills',    href: '#skills'   },
    { label: 'Experience', href: '#experience' },
    { label: 'AI',        href: '#ai'       },
    { label: 'Projects',  href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Certs',     href: '#certifications' },
    { label: 'Contact',   href: '#contact'  },
  ],

  /* Where the editable content lives (loaded by loader.js) */
  contentFile: 'profile.json',
  adminUrl:    'https://app.pagescms.org',

  // personal, stats, skillCategories, techBadges, experience, ai,
  // projects, education, certifications, aboutTags
  // → filled in from profile.json at page load (see loader.js)
};
