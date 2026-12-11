# Changelog

## [Unreleased] — branch `alt-text-fixes`: image alt text

- Homepage "Trusted by" logos: the second (looping) copy had alt="", which Bing Webmaster Tools flagged as 6 missing alts. Both copies now say "<Brand> logo"; the second copy stays aria-hidden so screen readers read the list once.
- Portfolio: the two Glastonbury Wellness ads now have alt text describing the picture; the card caption keeps the short title. The full-size lightbox uses the image's own alt instead of "Full View".
- Portfolio: Biochi, British Chelonia Group and Pet Info Club tabs are hidden (`hidden: true` in `Portfolio.tsx`) because their 11 images return 404. Code and alt text kept so they can be restored once the images are re-uploaded. With only Glastonbury Wellness left, the tab row is hidden.
- Avalon Tree Services logo on the service page: alt is now "Avalon Tree Services logo".
- Header and footer icon stay alt="" on purpose: it sits next to the words "Avatar Alchemy" in the same link, so it is decorative.
- New build check (`scripts/check-img-alt.mjs`, run by `npm run build`): fails the build if any <img>/<Image> in src/, any image in a Markdown blog post, or any image in the built pages has no alt attribute. alt="" is allowed for decorative images.

## [Unreleased] — branch `youtube-videos`

### Added
- Video & AI Avatars page: a "My YouTube channel" section with Kenny's trailer (large) and three more of his avatar videos, plus "Subscribe on YouTube" (opens the subscribe prompt) and "See all videos" buttons. Videos are click-to-play: the thumbnail shows first and YouTube only loads when clicked, using youtube-nocookie.com.
- Footer (both sites): a YouTube link to the channel.
- Video & AI Avatars page: the Brighton Aquarium documentary (30 minutes, made with David Alderton) in its own "Long-form video" section, click-to-play. It stays unlisted on YouTube.
- Video & AI Avatars page: an insurance explainer made with NotebookLM (through David Alderton), embedded from a private Vimeo link. Kenny owns the rights, and no client is named.
### Removed
- The "Meet Tom" AI presenter section on the Video & AI Avatars page, plus its three video files (about 55 MB). Kenny's own avatar videos now show the Digital Twin instead. The FAQ answer that mentioned Tom now points to the Video & AI Avatars page.

- Still to add: David Alderton's own Vimeo video, and a line about David.

## [Unreleased] — branch `ai-visibility-updates`: AI visibility and pricing updates

- Programmatic SEO now has a 6-month minimum: "£3,000 build, then £1,000/month. 6-month minimum, then rolling monthly. You keep every page built." (`/pricing`, FAQ, shared prices note).
- Footer: "Based in Wells, Somerset. Serving Wells, Glastonbury, Street, Shepton Mallet, Bath, Bristol and businesses across the UK." plus "not affiliated with avataralchemy.net" in small text. About text now says Wells, Somerset and across the UK.
- Schema: ProfessionalService + Person (Kenny Swann, founder) with town Wells, areaServed = footer towns + United Kingdom, YouTube added to sameAs, hours Mon–Fri 9–5. Service schema on `/pricing` (both services); FAQPage on service pages that show FAQs.
- New `/llms.txt`.
- Two articles published from Markdown (`src/content/blog/`) at `/blog/how-a-local-tradesperson-gets-recommended-by-chatgpt` and `/blog/ai-visibility-agency-or-diy`, with Article + FAQPage schema, on the homepage blog list and in the sitemap. Adds `marked` (already installed via mermaid).

## 2026-11-16 — branch `one-story`, Steps 2–7: one story, two ways to buy (live)

### Homepage (Step 2)
- New hero: "I help local businesses get found on Google and in AI search", plus a line on customers asking Google and AI tools for recommendations. Buttons: "Book a free AI visibility check" and "Try the free audit tool" (audit.avatar-alchemy.com).
- The Get Found / Get Seen / Scale Up row is removed from the hero.
- The "Three Pillars" section is replaced by a two-step path: Step 1 AI Visibility (links to /ai-visibility), Step 2 Programmatic SEO (links to pseo.avatar-alchemy.com).
- Removed: the three old tiers (£595 / £1,250 / £2,495), the comparison table, the "Marketing Landscape Has Changed" section and the Tom video (moved to /video).
- "Our Work in Action / Real results for real businesses" is now "Recent work".
- New About section, using the same wording as the pSEO site.
- FAQ: two new questions ("What's the difference between AI Visibility and Programmatic SEO?" and "Why is there a minimum term?"). The FAQ intro and the Contact heading ("Ready to Start Trending?" → "Get in touch") are reworded.
- Homepage title: "Avatar Alchemy | Get found on Google and in AI search".

### New pages (Steps 3, 4, 6)
- `/ai-visibility`: what it is, what's included each month, what I won't promise, prices, a link to Programmatic SEO, and Service schema with both prices.
- `/pricing`: three cards (AI Visibility £395/month 6-month "Best value", AI Visibility £495/month 3-month, Programmatic SEO £3,000 build + £1,000/month), with the brief's line underneath.
- `/video`: Digital Twins and the Content Lab, with no prices. Each has an "Ask me about this" email link, and the Tom videos sit at the bottom. In the main menu (Kenny asked for it there instead of only in the footer).
- Prices live in one place (`src/components/shared/site-links.ts`), shared with the pSEO site.

### Old pages
- `/services` now redirects to /pricing, `/services/ai-search-visibility` to /ai-visibility, and `/services/digital-twins` and `/services/video-repurposing` to /video. Their content is covered by the new pages.
- `/services/website-design` stays (not linked from the menu), and its back link now goes Home.
- The sitemap now lists /ai-visibility, /pricing and /video.

### Checks (Step 7)
- All 11 main pages and 10 pSEO pages load on a phone screen with no sideways scrolling and no errors. All 39 links between the two sites work.
- Prices are the same everywhere: £395, £495, £3,000, £1,000. No old prices remain.
- Banned words: none in the new pages. Some remain in older blog posts, listed for Kenny.

## 2026-11-16 — branch `one-story`, Step 1: shared look and navigation (live)

### Changed
- New shared header and footer, kept identical with pseo.avatar-alchemy.com (`src/components/shared/`).
  - Navigation: Home | AI Visibility | Programmatic SEO | Video & AI Avatars | Pricing | About (full menu on screens 1280px and wider; ☰ menu below that), plus the "Book a free AI visibility check" button. Programmatic SEO goes to pseo.avatar-alchemy.com.
  - Footer: trading name, Somerset, UK (no town, as Kenny asked), email and Privacy.
  - The old footer's quick links, social icons and Terms link are gone (not in the brief).
- Same font as the pSEO site (Geist, was Inter / Plus Jakarta Sans) and the same navy colours.
- Buttons now have white text on blue, as on the pSEO site.
- One call to action everywhere: "Book a free AI visibility check", going to `/book` (Calendly). This replaces "Book Premium Audit", "Book a consultation" and the blog posts' audit buttons, which went to audit.avatar-alchemy.com or /book.
- `/book` page: new heading and text describing the free AI visibility check, and the footer added.
- Homepage hero: a second button, "Try the free audit tool", goes to audit.avatar-alchemy.com (the self-serve audit app). It replaces the "Learn More" button, which did nothing.

### Not yet built (links in the new navigation that go nowhere until later steps)
- `/ai-visibility` (Step 3), `/pricing` (Step 4), `/#about` (Step 2), `/video` (Step 6).

## 2026-11-09 — branch `contact-form` (live)

### Fixed
- The contact form now works. Messages go to kenny.swann@avatar-alchemy.com through Web3Forms (Kenny tested it; the recipient is set in the Web3Forms dashboard) (`src/components/ContactForm.tsx`). Name, email and message are required. Visitors see "Thanks, your message has been sent" afterwards, or an error with the email address if sending fails. A hidden spam trap filters out bots. Each email's subject line is "New website enquiry from [name]".
- To do: mention Web3Forms in the Privacy Policy when it is written.

## 2026-11-09: logo file names

### Fixed
- The new logo kept the old file names, so browsers that had visited before kept showing the old cached logo. The logo files now have new names (`avatar-alchemy-icon.png` for the top bar, `avatar-alchemy-logo.png` for link previews and business details), so every visitor gets the new navy logo. The old file names still exist with the new logo in them, for any outside links.

## 2026-11-08 — branch `service-pages` (live)

### Added
- A page for each service, plus a `/services` overview:
  - `/services/ai-search-visibility`: Google & AI Search Visibility (combined, as Kenny asked)
  - `/services/website-design`: Website Design
  - `/services/digital-twins`: Digital Twins & AI Video Avatars (includes the Tom demo videos)
  - `/services/video-repurposing`: Video Repurposing (Content Lab)
- Each page has: who it's for, the problem, how we solve it, what's included, how it works, pricing, example work, related FAQs, further reading, booking buttons, and Service schema for search engines and AI tools.
- All four pages are written from Kenny's notes (`docs/service-page-notes.md`) plus text already on the site. No placeholders remain. All content is in `src/lib/services.ts`.
- The pages are no longer drafts, so they can be found by search engines and are listed in the sitemap.
- Website Design example: Avalon Tree Services, with their logo and a link to avalontreeservices.co.uk.
- Examples still to come (those sections are hidden until then): Kenny's own Digital Twin, and the Brighton Aquarium documentary for Video Repurposing.
- Video Repurposing "What's included" now covers every vertical platform (TikTok, Instagram Reels, Facebook Reels, YouTube Shorts) and long-form and documentary-style video.

- LinkedIn company page address updated to linkedin.com/company/avataralchemy (Kenny changed it from `avataralchemyai`), in the footer button and the business details.

### Changed
- Top menu and footer: "Solutions" replaced by "Services", which goes to `/services`.
- Homepage pillars (Get Found / Get Seen / Scale) each have a "Learn more" link to their service page.
- FAQ answers moved to `src/lib/faqs.ts` so service pages can reuse them.
- Digital Twin "Book a consultation" link now works from any page (`/#contact`).

## 2026-11-08 — branch `logo-update` (live)

### Changed
- New Avatar Alchemy logo, from Kenny's hexagon-dome logo with "AI" removed from the name, the name re-centred and a small corner watermark removed. The dome and name are white on navy (#1E3A8A), the colour Kenny chose.
  - `public/brand-logo.png`: white dome on a blue circle, used in the website's top bar (replaces the old brain-circuit icon).
  - `public/brand-logo-full.png`: dome plus "AVATAR ALCHEMY" on a blue square, used for link previews and the business details Google reads, and for the Google Business Profile logo.
- Footer social buttons now go to the business pages: Facebook (https://www.facebook.com/profile.php?id=61551733191534) and the LinkedIn company page (https://www.linkedin.com/company/avataralchemyai/). They previously went to Kenny's personal profiles. The X (Twitter) button was removed because it linked to a personal account.
- Business details: `sameAs` now lists the business Facebook and LinkedIn pages. It previously had an incorrect LinkedIn address (`avatar-alchemy-ai`). Opening hours are now Mon–Sat 9–5, matching the Google Business Profile.
- The source image was 200×200 px, so it has been enlarged; edges are slightly soft at large sizes.

## 2026-11-08 — branch `visibility-fixes` (live)

### Fixed
- Business details for search engines (schema.org LocalBusiness) are now written into the page HTML. Before, they were only added by JavaScript, so AI crawlers that don't run JavaScript couldn't see them.
- Each blog post now has its own page title and description, taken from the post's own text. All three previously showed only "Avatar Alchemy" and the homepage description.

### Added
- FAQ answers (DRAFT, written by Claude from general knowledge, for Kenny to review before going live). Questions now open and close when tapped, and the answers are in the page HTML with FAQPage schema so search engines and AI tools can read them.
- `/sitemap.xml`, listing the homepage, booking page and the three blog posts. Privacy and Terms are left out while they are placeholders.
- `/robots.txt`, allowing all search engines and AI crawlers and pointing them to the sitemap.
- Article details (BlogPosting schema) on each blog post: headline, description, publish date, category, publisher.
- Canonical addresses for the homepage and blog posts, plus Open Graph details used for link previews.

### Removed
- Virgin Media logo from the client logo strip (logo file deleted too).

### Added (logos)
- Avalon Tree Services logo in the client logo strip, in the place Virgin Media had (`public/logos/avalon-tree-services.png`). Made from Kenny's navy-lettering version: background made transparent, lettering turned white, and the green matched to his dark-background version, so it suits the dark site.

### Changed
- Business reach is now worldwide. Meta description: "Websites, Google visibility and AI search for local businesses worldwide, from a base in the South West of the UK." The business details now list the area served as "Worldwide" (still based in Somerset, with no town or street address).
- Removed the "SEO is dead" contradiction. The Problem card "Traditional SEO is Dead" is now "Traditional SEO Isn't Enough", with wording saying SEO still matters alongside AI. The AI Visibility pillar's "Traditional SEO is dying…" now reads "Traditional SEO alone is no longer enough…". This matches the FAQ answer.
- FAQ: first question no longer says "local", and the video repurposing answer now says each project starts with a conversation about the client's goals and content.
- Homepage Get Found / Get Seen / Scale row: on phones the headings now line up at the bottom, and the third heading now reads "Scale Up" (was "Scale"), so all three fill two lines on phones and the taglines align. The navbar tagline "Get Found. Get Seen. Scale." is unchanged.
- "Based in Glastonbury." removed from the meta description at Kenny's request.
- Business details: location is now Somerset only, with no street address or town (was London), and Somerset is listed as the area served, and the description matches the meta description (was "AI-Powered Branding Audit, Digital Twins, and Next-Gen SEO Marketing"). The business address now uses www.avatar-alchemy.com, matching Vercel's main domain.
- Business details are kept in one place (`src/lib/site.ts`). Phone number updated to 07856 430336 (was 07476 711611), email to kenny.swann@avatar-alchemy.com (was info@avatar-alchemy.com), and Kenny confirmed Mon–Fri 9–5 hours. The "$$$" price range label was removed so it doesn't put people off; prices are on the pricing section.

## 2026-11-08 — branch `site-fixes-2026-11` (live)

### Added
- `/privacy` and `/terms` pages with clearly marked `[PLACEHOLDER — to be written]` sections (shared layout in `src/components/LegalPage.tsx`). Both are set to `noindex` until the placeholders are filled in.

### Changed
- Meta description is now "Websites, Google visibility and AI search for Somerset businesses. Based in Glastonbury." (was "AI-Powered Branding Audit").
- Business name is now "Avatar Alchemy" everywhere (was "Avatar Alchemy AI"): navbar, logo alt text, footer, copyright line and the business details read by search engines (structured data).
- Contact email is now kenny.swann@avatar-alchemy.com (was kennysunshine.sun@gmail.com) in the Contact section and footer. The footer email is now a clickable link.
- Pricing comparison table: the column headers now use the tier names (Entity Signal Protocol / Authority Vector System / Omnipresence Ecosystem) instead of "Protocol 1/2/3".

### Fixed
- Footer "Privacy Policy" and "Terms of Service" links now go to `/privacy` and `/terms`. They previously pointed to "#".
- Footer quick links (The Problem, Solutions, Pricing, Contact, Blog) now go to the homepage sections from every page. On the blog and booking pages they previously went nowhere.
- Pricing comparison table: the tick and dash icons now have text equivalents ("Included" / "Not included"), so screen readers and crawlers no longer see empty cells.
- Client logos: the carousel's second copy (needed for the seamless scroll) is now hidden from screen readers and crawlers, so each logo is listed once.
- Digital Twin video: the fallback text "Your browser does not support the video tag." has been replaced by a link with the video's title, and the video now has a descriptive label. The video itself already played correctly.
