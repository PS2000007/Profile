/**
 * LOADER — fetches profile.json (edited via Pages CMS), merges it
 * into CONFIG, fills in auto-calculated values, then starts app.js.
 *
 * Text conventions inside profile.json:
 *   **bold**       → <strong>bold</strong>   (bio, highlights)
 *   {years}        → e.g. "4.6+"              (anywhere)
 *   {experience}   → e.g. "4 years 7 months"  (anywhere)
 */
(function loadProfile() {
  'use strict';

  const self = document.currentScript;
  const version = (self && self.src.split('?')[1]) || '';
  const withVersion = url => version ? `${url}?${version}` : url;

  const arr  = v => Array.isArray(v) ? v : [];
  const str  = v => (v === undefined || v === null) ? '' : String(v);
  const exp  = s => str(s).split('{experience}').join(EXP.text).split('{years}').join(EXP.decimalText);
  const rich = s => exp(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const plain = s => exp(s).replace(/\*\*(.+?)\*\*/g, '$1');
  // Pages CMS stores uploads as "/files/x.pdf"; the site lives under /Profile/,
  // so make local paths relative. Full URLs are left alone.
  const localPath = p => /^[a-z]+:\/\//i.test(str(p)) ? str(p) : str(p).replace(/^\/+/, '');

  // "May 2022 — Present"  →  "May 2022 — Present · 4 yrs 7 mos" (recomputed on every visit)
  const MONTHS = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
  function withTenure(period) {
    const m = period.match(/^\s*([A-Za-z]{3})[a-z]*\.?\s+(\d{4}).*present/i);
    if (!m) return period;
    const start = MONTHS.indexOf(m[1].toLowerCase());
    if (start < 0) return period;
    const now = new Date();
    const total = (now.getFullYear() - +m[2]) * 12 + now.getMonth() - start;
    if (total < 1) return period;
    const y = Math.floor(total / 12), mo = total % 12;
    const parts = [];
    if (y) parts.push(`${y} yr${y === 1 ? '' : 's'}`);
    if (mo) parts.push(`${mo} mo${mo === 1 ? '' : 's'}`);
    return `${period} · ${parts.join(' ')}`;
  }

  function applyProfile(data) {
    const p = data.personal || {};
    CONFIG.personal = {
      name: str(p.name), nameShort: str(p.nameShort), title: str(p.title),
      tagline: plain(p.tagline),
      bio: arr(p.bio).map(rich),
      roles: arr(p.roles).map(plain),
      email: str(p.email), phone: str(p.phone), location: str(p.location),
      linkedin: str(p.linkedin), github: str(p.github),
      twitter: str(p.twitter), website: str(p.website),
      resume: localPath(p.resume), avatar: localPath(p.avatar),
    };

    CONFIG.aboutTags  = arr(data.aboutTags);
    CONFIG.techBadges = arr(data.techBadges);

    CONFIG.skillCategories = arr(data.skillCategories).map(c => ({
      icon: str(c.icon), title: str(c.title),
      skills: arr(c.skills).map(s => ({ name: str(s.name), level: +s.level || 0, color: str(s.color) || 'accent' })),
    }));

    CONFIG.experience = arr(data.experience).map(j => ({
      role: str(j.role), company: str(j.company), period: withTenure(str(j.period)), type: str(j.type),
      highlights: arr(j.highlights).map(rich),
      projects: arr(j.projects).map(pr => ({ name: str(pr.name), stack: str(pr.stack), highlights: arr(pr.highlights).map(rich) })),
      tags: arr(j.tags),
    }));

    // AI section: production impact cards + one showcase project
    const ai = data.ai || {};
    const aiProj = ai.project || {};
    CONFIG.ai = {
      impact: arr(ai.impact).map(m => ({
        value: str(m.value), title: str(m.title), desc: plain(m.desc), meta: str(m.meta),
        color: str(m.color) || 'linear-gradient(to bottom,#7c3aed,#6366f1)',
      })),
      project: aiProj.title ? {
        icon: str(aiProj.icon), kicker: str(aiProj.kicker), title: str(aiProj.title), lead: plain(aiProj.lead),
        highlights: arr(aiProj.highlights).map(rich), flow: arr(aiProj.flow).map(plain),
        tags: arr(aiProj.tags), github: str(aiProj.github),
      } : null,
    };

    CONFIG.projects = arr(data.projects).map(pr => ({
      icon: str(pr.icon), title: str(pr.title), desc: plain(pr.desc), tags: arr(pr.tags),
      color: str(pr.color) || 'linear-gradient(135deg,#7c3aed,#6366f1)',
      github: str(pr.github), live: str(pr.live), featured: !!pr.featured,
    }));

    CONFIG.education = arr(data.education).map(e => ({
      icon: str(e.icon), degree: str(e.degree), school: str(e.school),
      place: str(e.place), period: str(e.period), score: str(e.score),
    }));

    CONFIG.certifications = arr(data.certifications).map(c => ({
      badge: str(c.badge), code: str(c.code), title: str(c.title),
      org: str(c.org), year: str(c.year), color: str(c.color) || '#7c3aed',
    }));

    // Stats: 'experience' and 'technologies' are calculated, others use value/suffix
    CONFIG.stats = arr(data.stats).map(s => {
      if (s.auto === 'experience')
        return { label: str(s.label), value: EXP.decimal, suffix: '+' };
      if (s.auto === 'technologies')
        return { label: str(s.label), value: CONFIG.techBadges.length, suffix: str(s.suffix) };
      return { label: str(s.label), value: +s.value || 0, suffix: str(s.suffix) };
    });
  }

  function startApp() {
    const s = document.createElement('script');
    s.src = withVersion('app.js');
    document.body.appendChild(s);
  }

  function showError(err) {
    console.error('Could not load profile.json:', err);
    const box = document.createElement('div');
    box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;inset:auto 16px 16px 16px;z-index:99999;padding:14px 18px;border-radius:12px;' +
      'background:#7f1d1d;color:#fff;font:14px/1.5 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.4)';
    box.textContent = location.protocol === 'file:'
      ? 'Profile data can’t load when index.html is opened directly. Double-click host.bat to preview the site locally.'
      : 'Profile data (profile.json) failed to load — check that the file exists and is valid JSON.';
    document.body.appendChild(box);
    const pre = document.getElementById('preloader');
    if (pre) pre.style.display = 'none';
  }

  fetch(withVersion(CONFIG.contentFile || 'profile.json'), { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
    .then(data => { applyProfile(data); startApp(); })
    .catch(showError);
})();
