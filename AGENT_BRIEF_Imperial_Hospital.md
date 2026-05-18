# DESIGN BRIEF — Imperial Hospital Website Redesign
> This file is a brief for the AI design agent using Impeccable + OpenCode.
> Read this fully before starting. Then run `/impeccable craft` to begin.

---

## PROJECT OVERVIEW

**Client:** Imperial Hospital
**Current Website:** https://www.imperialhosp.org
**Location:** Walugogo Estates, Iganga, Uganda
**Type:** Private Specialist Hospital
**Goal:** Redesign the full website to fix all identified weaknesses while
keeping everything that already works well.

---

## WHO USES THIS WEBSITE

- **Patients** who are sick and need to find a doctor or book an appointment fast
- **Parents** looking for a good hospital for their children
- **Insurance holders** checking if their insurance is accepted
- **New patients** who don't know the hospital yet and need to trust it first
- Most users are on **mobile phones** with average internet speeds in Uganda

---

## WHAT TO KEEP (Strengths — Do Not Remove These)

These things are working well on the current site. Keep them in the redesign:

- Contact information (phone, email, 24/7 availability) visible at the very top
- WhatsApp chat button — keep it at the bottom right of every page
- List of all medical services (Dental, Orthopedic, Pediatrics, Gynecology, etc.)
- Insurance company logos (AAR, Jubilee, Sanlam, Prudential, ICEA, LIBERTY)
- Health packages with prices (Pre-school Basic UGX 20,000 / Gold UGX 35,000 / Premium UGX 45,000)
- Doctor profiles — most doctors have photos, keep and improve this section
- Blog/News section with health articles — keep it and make it prominent

---

## WHAT TO FIX (Weaknesses — These Must Be Solved in the Redesign)

### Fix 1 — Navigation Links Open Wrong Pages
The current site has a broken services menu where clicking one service
opens a completely different one (e.g. clicking Physiotherapy opens Dental).
**Solution:** Build a correctly linked services navigation where every
menu item opens exactly the right page.

### Fix 2 — Book Appointment Must Actually Book
Currently "Book Appointment" just opens a basic contact form.
**Solution:** Design a proper appointment booking section with:
- A dropdown to select the department (e.g. Dental, Pediatrics)
- A field for preferred date
- A field for patient name and phone number
- A clear submit button that says "Confirm Appointment"

### Fix 3 — No Patient Testimonials
There are zero patient reviews anywhere on the current site.
**Solution:** Add a Testimonials section on the homepage with
at least 3 patient review cards showing name, a short quote,
and a star rating (5 stars style).

### Fix 4 — Footer Links Are All Dead
FAQ, Jobs & Career, Our Services links in the footer do nothing.
**Solution:** Build a proper footer with working navigation links
grouped into columns (e.g. Services | About | Contact | Useful Links).

### Fix 5 — No Search Bar
Users cannot search for anything on the current site.
**Solution:** Add a search bar in the header/navigation area
that is visible on every page.

### Fix 6 — Blog Not Updated Since 2024
**Solution:** Redesign the blog/news section so it looks clean
and modern, with a clear date on every post and a "Read More" button.
The layout should make it easy to add new posts regularly.

### Fix 7 — No Language Options
The site is English only. Many Iganga patients speak Lusoga/Luganda.
**Solution:** Add a language switcher button in the header
showing at minimum: English | Luganda

### Fix 8 — Slow Loading / Heavy Images
**Solution:** Use optimised, lightweight images. Avoid heavy sliders
or animation plugins. Keep the homepage fast and clean.

### Fix 9 — Poor Mobile Experience
**Solution:** Build mobile-first. Every section must work perfectly
on a phone screen. Navigation must collapse into a hamburger menu
on mobile that opens and closes correctly.

---

## DESIGN DIRECTION

### Colours
- **Primary:** Deep Medical Blue — `#0A3D62` (trust, health, professionalism)
- **Accent:** Clean White — `#FFFFFF`
- **Highlight:** Warm Green — `#1E8449` (health, life, Uganda connection)
- **Text:** Near-black — `#1A1A2E`
- **Background:** Very light grey — `#F7F9FC`
- Do NOT use purple gradients or generic AI colour schemes

### Typography
- Headings: A clean, modern serif or strong sans-serif (e.g. Playfair Display or DM Sans)
- Body text: Readable, minimum 16px on mobile
- Do NOT use Inter or Arial as the primary font

### Tone & Feel
- Professional but warm — this is a hospital, it must feel safe and caring
- Clean and uncluttered — patients are often stressed, simplicity helps
- Trustworthy — use real photos, real prices, real doctor names

### Layout
- Hero section: Full-width with a clear headline, one sentence about the hospital,
  and two buttons: "Book Appointment" and "Our Services"
- Sections in order: Hero → Services → Doctors → Insurance → Packages → Testimonials → Blog → Footer
- No cards nested inside cards
- Generous whitespace between sections

---

## PAGES TO BUILD

1. **Homepage** — Hero, Services overview, Doctor highlights, Insurance logos,
   Health packages, Testimonials, Blog preview, Footer
2. **Services Page** — Grid of all departments with icons and short descriptions
3. **Our Doctors Page** — Doctor cards with photo, name, specialisation
4. **Book Appointment Page** — Proper booking form (see Fix 2 above)
5. **Blog/News Page** — Clean list of articles with date and category
6. **Contact Page** — Map placeholder, phone numbers, email, WhatsApp link, contact form

---

## AGENT COMMANDS TO RUN (in order)

```
/impeccable teach        ← First: load this brief as design context
/impeccable craft        ← Build the full homepage first
/audit homepage          ← Check for accessibility and performance issues
/critique homepage       ← Review UX and hierarchy
/polish homepage         ← Final cleanup before moving on
/adapt mobile            ← Make sure it works on phones
/harden contact-form     ← Make the appointment form solid
/typeset                 ← Fix font choices and text hierarchy
/layout                  ← Fix spacing and visual rhythm
/polish all              ← Final pass across all pages
```

---

## ANTI-PATTERNS TO AVOID (Impeccable Rules)

- No Inter font as primary typeface
- No purple or blue-purple gradients
- No gray text on coloured backgrounds
- No cards nested inside cards
- No bounce or elastic CSS animations
- No generic stock-photo doctor images if possible — use placeholders with real names
- No wall of text — break content into digestible sections

---

## OUTPUT EXPECTED

A complete, multi-page HTML/CSS website (or component files if using a framework)
that a developer can deploy. Mobile-first, fast-loading, with all the weaknesses
from the current imperialhosp.org fixed and all the strengths preserved.
