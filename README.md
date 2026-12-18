# Prasad Suryavanshi — Portfolio

A modern, animated, glassmorphism portfolio site. **Pure static** — plain HTML, CSS and
JavaScript with **no build step and no database**. Live at
**https://ps2000007.github.io/Profile/** (GitHub Pages).

**To update your details, use the web form — no code editing needed:**
1. Go to **https://app.pagescms.org** (or click *Admin Login* in the site footer).
2. Sign in with GitHub and open the **Profile** repository.
3. Edit any section (bio, skills, experience, projects, CV upload …) and click **Save**.
4. Pages CMS commits the change to GitHub; the live site updates in about a minute.

---

## Files to deploy

Upload **all of these together** (keep them in the same folder):

| File | Purpose |
|------|---------|
| `index.html` | The page (open this) |
| `style.css` | All styling |
| `app.js` | All animations & logic |
| `loader.js` | Loads `profile.json`, then starts `app.js` |
| `profile.json` | **Your content** — edited via the Pages CMS form |
| `config.js` | Technical settings: theme, nav, experience start date |
| `.pages.yml` | Pages CMS form definition (which fields appear) |
| `favicon.svg` | Browser tab icon |
| `robots.txt` | Search-engine hint |
| `files/` | Uploads — CV PDF (Resume button), photos |

> Everything else in this folder (`.git`, `.code-review-graph`, this README) is **not**
> needed on the live site — you can skip it when uploading.

The animation libraries (GSAP, Lenis) and Google Fonts load from public CDNs, so the
live site needs an internet connection but **no install**.

---

## Free hosting — no Git, no command line

Pick any one. All are free and give you an HTTPS link in ~1 minute.

### 1. Netlify Drop  *(easiest)*
1. Go to **https://app.netlify.com/drop**
2. **Drag this whole folder** onto the page.
3. You get a live URL instantly (e.g. `your-name.netlify.app`).
4. To update later, drag the folder again. You can also rename the site / add a custom
   domain for free in the site settings.

### 2. Cloudflare Pages — Direct Upload
1. Go to **https://pages.cloudflare.com** → *Create a project* → **Upload assets**.
2. Drag the folder (or a `.zip` of it) and **Deploy**.
3. Live at `your-project.pages.dev`.

### 3. Tiiny.host
1. Go to **https://tiiny.host**.
2. Zip the folder, drag the `.zip` in, and publish. Free subdomain included.

### 4. GitHub Pages *(web upload — still no Git tools)*
1. Create a free GitHub account → **New repository** → name it `your-username.github.io`.
2. **Add file → Upload files**, drag all the files in, **Commit**.
3. **Settings → Pages →** Branch: `main` / `root` → Save.
4. Live at `https://your-username.github.io` in a minute or two.

---

## Editing your content

All content (name, roles, bio, skills, experience, AI section, projects, education,
certifications, contact details) lives in **`profile.json`**. Edit it through **Pages CMS** (see top),
or by hand in `profile.json` if you prefer.

- **Experience is automatic.** It's counted from `CAREER_START` (May 2022) in
  `config.js` and grows by itself. In any text write `{years}` for e.g. "4.6+"
  or `{experience}` for e.g. "4 years 7 months"; the hero stat set to
  *Auto: experience* shows "4.6+" (and "5+" from 1 May 2027).
- **Bold text:** wrap words in `**double asterisks**` in the bio and bullet points.
- **Contact form** delivers via WhatsApp or Email (visitor picks), using
  `personal.phone` and `personal.email`.
- **Resume button:** upload a new PDF in the *Resume / CV* field of the form.
- **Theme colors / nav links** stay in `config.js` (not in the form).

---

## Local preview / run it on your machine

**Just double-click `host.bat`.** It starts a tiny local web server (no downloads —
uses the bundled `server.js`) and opens the site in your browser at
`http://localhost:3000`. Keep the window open; press **Ctrl+C** to stop.

- Needs Node.js installed (already set up here).
- Prefer no auto-open? Run `set NO_OPEN=1` before `node server.js`.

Double-clicking `index.html` directly **won't load your content** — browsers block
reading `profile.json` from a `file://` page. Always use `host.bat` for local preview.

> Note: `host.bat` / `server.js` are only for **running it on your own computer**. They
> are **not needed** on the live site — for the internet, use the drag-and-drop hosts above.
