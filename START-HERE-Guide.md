# Ismail Liaqat Cargo Transport — Website Guide

A complete, fast, mobile-first, SEO-ready website for the cargo transport business.
This guide tells you **(1)** what you have, **(2)** what to change before launch, **(3)** how to put it online, **(4)** how to rank on Google, and **(5)** how to actually get more sales.

---

## 1. What's inside

A real multi-page website (not a single page), all linked together:

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero with a live 3D truck, services, trust, fleet, process, coverage, reviews, FAQ |
| Our Fleet | `fleet.html` | 3-ton & 10-ton trucks in 3D, full specs, comparison table |
| Services | `services.html` | 6 detailed services (cargo, moving, warehouse, materials, fodder, e-commerce) |
| Coverage | `coverage.html` | All 7 Emirates + Dubai zones + popular routes + map |
| Get a Quote | `quote.html` | **Live price estimator** + callback form (both push to WhatsApp) |
| About | `about.html` | Your licence details shown as verified credentials (builds trust) |
| FAQ | `faq.html` | 18 questions answered (also helps SEO) |
| Contact | `contact.html` | Call/WhatsApp cards, form, map |

**Features:** interactive 3D trucks (drag to rotate), instant quote calculator, click-to-call,
floating WhatsApp button, sticky mobile call bar, scroll animations, fast loading,
full SEO tags + structured data (so Google understands the business), and it adapts perfectly to Android/iPhone.

**Your number `+971 54 759 3023` is the only number used, everywhere.**

---

## 2. ⚠️ Change these before you go live

The domain is already set to **`ismailcargo.com`** throughout the site. If you ever move to a different
domain, find-and-replace `ismailcargo.com` in every `.html` file, `robots.txt`, and `sitemap.xml`.

Still to personalise:

1. **Email** — `info@ismailcargo.com` is a placeholder. Create that mailbox in Hostinger (free email), or change it.
2. **Social links** — Facebook/Instagram links in the footer point to `#`. Add real profile URLs (or remove them).
3. **Customer reviews** — the 3 testimonials are **samples**. Replace them with **real** client quotes.
   *Never invent reviews* — it's against Google's rules and customers can tell. Ask 3–5 happy clients for a sentence.
4. **Prices** — the estimator uses guide prices (3-ton from AED 280, 10-ton from AED 750). Adjust the numbers in
   `assets/js/main.js` (the `TRUCK`, `DEST`, `SERVICE` values) to match the real rates.
5. **Phone check** — the trade licence lists `056 410 0516`, but per your instruction the site uses
   `054 759 3023`. Confirm with the client that this is the correct number to receive calls.

---

## 2b. WhatsApp / social share preview (the big image)

When you paste `ismailcargo.com` into WhatsApp, Facebook or Instagram, it now shows a large branded
preview card (the 3D truck + your phone number). This is already built in. For it to work live:

1. **Upload `og-image.png` to your hosting root** (`public_html`) — the same folder as `index.html`.
   It must be reachable at `https://ismailcargo.com/og-image.png`. (It's included in the package.)
2. That's it — every page already links to it with the correct tags (including the width/height tags that
   make WhatsApp show the **big** preview instead of a tiny thumbnail).

**Important — clearing the preview cache:** WhatsApp and Facebook *cache* link previews. If you shared the
link before the image was uploaded and it showed no picture, do this to refresh:

- Go to **developers.facebook.com/tools/debug**, paste `https://ismailcargo.com`, and click **Scrape Again**.
  This forces the preview to refresh (WhatsApp uses the same data).
- To test on WhatsApp without waiting, send the link with a tiny tag on the end, e.g. `ismailcargo.com/?v=2`
  — that's treated as a "new" link so it fetches a fresh preview.



---

## 3. How to put it online (pick one)

You need two things: a **domain** (e.g. `ismailcargo.com`) and **hosting**.

### Easiest — free hosting (great to start)
1. Go to **netlify.com** (or **vercel.com**) and sign up (free).
2. Drag-and-drop the whole website folder onto the dashboard. It's live in seconds on a free link.
3. Buy a domain (below) and connect it in the dashboard under "Domain settings".

### Classic — shared hosting (Hostinger, Namecheap, GoDaddy, etc.)
1. Buy a hosting plan + a `.ae` or `.com` domain (Hostinger is cheap and beginner-friendly).
2. In the hosting **File Manager** (cPanel), open the `public_html` folder.
3. Upload **all files and the `assets` folder**, keeping the structure exactly the same.
4. Visit your domain — done.

### Buying a `.ae` domain
A `.ae` domain (like `.ae` or `.com`) signals "UAE business" to Google and customers.
Buy from any registrar that sells `.ae` (e.g. an accredited UAE registrar) or use a `.com` if simpler.

> Tip: keep the folder structure intact. `index.html` must sit at the top level, with the `assets` folder next to it.

---

## 4. Get found on Google (the ranking checklist)

The website is already SEO-optimized (titles, descriptions, keywords, sitemap, structured data, fast and mobile).
But for a **local service business in the UAE, the single biggest ranking factor is the steps below — especially Google Business Profile.** Do these in order:

1. **Create a Google Business Profile** (google.com/business) — this is the #1 thing.
   - Use the exact business name, the Deira address, and `+971 54 759 3023`.
   - Category: "Trucking company" / "Moving company" / "Logistics service".
   - Add 10+ real photos of the trucks and jobs. Add your services and service areas (all Emirates).
   - This is what makes you appear in the Google **map pack** when people search "pickup truck near me".
2. **Collect Google reviews.** After every job, send the client your review link. Aim for a steady trickle of
   5-star reviews — this drives both ranking *and* trust more than anything else.
3. **Google Search Console** (search.google.com/search-console) — add your domain, verify it,
   and submit `sitemap.xml`. This tells Google to index every page.
4. **Bing Webmaster Tools** — same idea, submit the sitemap (Bing is small but free traffic).
5. **List the business in UAE directories** (consistent name, address, phone everywhere):
   Yellow Pages UAE, Yalla Classifieds, Dubizzle, connect.ae, and any local business directories.
   These "citations" boost local ranking.
6. **Keep the FAQ growing.** Every real question a customer asks = a potential new FAQ entry that can rank for that search.

Search results don't appear overnight — Google usually takes a few weeks to index and rank a new site.
Google Business Profile + reviews can bring calls much faster than organic ranking alone.

---

## 5. How to actually increase sales

Ranking is only half the job — turning visitors and calls into bookings is the other half.

**Respond instantly.** In this business, the company that replies first usually wins. The whole site funnels people
to WhatsApp and call — answer within minutes, every time, day and night. A 2-minute reply beats a perfect ad.

**Make WhatsApp do the selling.** When a lead messages, reply with: a quick confirmation, a clear fixed price, and
"shall I send the truck?" Save photos of your trucks and past jobs to send instantly — it builds trust.

**Win on trust, not just price.** The site already leads with your licence number and "no hidden charges" — lean
into that on calls too. Customers in Dubai are tired of surprise fees and damaged goods; being the reliable,
accountable option lets you charge fairly instead of racing to the bottom.

**Chase repeat business (this is where the real money is).** A homeowner moves once; a shop, warehouse, fit-out
contractor or e-commerce seller needs transport *every week*. After any business job, ask: "Want me to set up a
regular weekly/monthly run for you?" One contract client is worth dozens of one-off moves.

**Ask every happy customer for two things:** a Google review, and a referral. Word-of-mouth + reviews compound over time.

**Run a small Google Ads / Instagram budget once you're live.** Even AED 30–50/day on Google Search Ads targeting
"3 ton pickup Dubai", "10 ton truck Dubai", "movers Dubai" can bring calls immediately while SEO builds up.
Point the ads straight at the **Get a Quote** page.

**Be specific in your offer.** "Same-day 3-ton & 10-ton trucks with a driver, fixed price, all 7 Emirates" is far
stronger than "we move things". The site already says this — repeat it everywhere (WhatsApp status, Instagram bio, ads).

**Quick wins, in order:**
1. Set up Google Business Profile + get your first 5 reviews.
2. Reply to every enquiry within minutes on WhatsApp.
3. Turn one-off business jobs into weekly/monthly contracts.
4. Put a small daily budget on Google Search Ads → Quote page.
5. Post real job photos on Instagram/Facebook 2–3× a week and link the site.

---

## Files & folders

```
/  (upload everything below to your hosting root)
├── index.html, fleet.html, services.html, coverage.html,
│   quote.html, about.html, faq.html, contact.html
├── og-image.png   (the WhatsApp/social share picture — keep at root)
├── robots.txt, sitemap.xml
└── assets/
    ├── css/styles.css
    ├── js/main.js
    └── img/   (real truck photos: 3-ton, 10-ton, JAC)
```

The site now uses your **real truck photos** (Isuzu 3-ton, JAC 3-ton and the 10-ton box truck) on the
home and fleet pages, and on the share card — no more 3D models. To swap in better photos later, just
replace the files in `assets/img/` keeping the same names.

Need changes — different colours, more pages, a booking system, Arabic version, real photos dropped in?
Just ask and I'll update it.
