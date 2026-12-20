# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

GenSan GoKart serves three group audiences about equally; no single one leads:

- **Families**: parents planning a weekend or holiday outing with kids (Family Package, 3–6 pax). Safety and "can my kid ride?" are their first questions.
- **Barkadas**: friend groups looking for a shared thrill and a friendly challenge (Barkadahan Package, 7–10 pax).
- **Teams / organizations**: companies, schools and groups booking a team-building activity (Team Building Package, 10+ pax).

They mostly arrive on a phone, often from Facebook or Messenger. Their job is to decide whether the ride is worth it and safe enough, pick a package, and reserve a date.

## Product Purpose

A marketing and booking site for GenSan GoKart, an off-road go-kart experience in General Santos City, Philippines. It exists to turn local interest (largely social media) into booked rides. Success means visitors booking a heat in the rider app or messaging to reserve, which is tracked through GA4 and Meta Pixel events.

## Positioning

GenSan GoKart is an **off-road dirt-track** go-kart experience in General Santos City, and it is **built around groups**: packages for families, barkadas and teams rather than solo time-trial laps. Future work should lean on both of these together: the dirt track and the group format.

## Operating Context

- Visitors are mostly on mobile and often come from Facebook, Messenger or Instagram posts.
- Messenger is a real booking and inquiry channel alongside the rider app, and the channel for group packages.
- The site takes no bookings itself: riders book in the rider app, groups over Messenger.
- Home page conversion flow (`docs/visitor-flow.md`): Hero → Experience Preview → The Track → Promo Packages → Rider App → Safety / FAQ → Footer CTA (all bookings go through the rider app at /app).
- Pages: Home, Packages, Rider App, About / Experience, Events (coming soon), Blog / News, Contact / Location.

## Capabilities and Constraints

**Confirmed facts:**
- **Hours:** 9:00 AM – 10:00 PM, Monday to Sunday (confirmed 2026-12-21).
- **Location:** Purok Spring Mudia, Barangay Labangal, General Santos City 9500. Google Maps listing: "GenSan Go-Kart Leisure Hub" (https://maps.app.goo.gl/BER2kKtz41ofMwtv7).
- **Phone:** 0906 836 0163.
- **Social:** Facebook and Messenger only. There is no Instagram account yet.
- **Regular ride:** ₱550 per rider. This includes a helmet, a safety briefing and an 8-lap ride.
- **Minors** must be accompanied by an adult.
- **All riders** must sign a waiver.
- **Packages:** Family (3–6 pax), Barkadahan (7–10 pax), Team Building (10+ pax).
- **Track:** dirt, about 600 m per lap, 8 corners (from the owner's poster, `src/assets/images/GenSan-Go-Kart-Race-Track-Poster.png`).

**Undecided / do not present as fact:**
- Package pricing.
- Package inclusions as currently written in `PackagesPreview.astro` (e.g. "mini race tournament", "dedicated track slot", "customizable program"). These are placeholders until confirmed.
- Minimum age and height requirements. None are set beyond the minors-with-adult rule.
- Events page content. It is a "coming soon" page.

**Terminology:** "barkada" / "Barkadahan" (friend group) and "pax" (persons) are intentional local terms.

**Technical:** the site is built with Astro (static-first) and Tailwind, hosted on Netlify. Secrets live only in Netlify environment variables.

## Brand Commitments

- The name is "GenSan GoKart".
- Logos and brand images are in `src/assets/images/` (main logo, logo-with-text variants, rider illustration, dirt/track background photography). Social artboards and photos are in `docs/social-media-images/`.
- Social: facebook.com/gensangokart, m.me/gensangokart.
- An existing palette guide is in `docs/color-pallete-design-guide.md`. It specifies a red/orange/yellow racing-poster palette, with blue reserved for clickable and action elements only. Treat it as an existing brand commitment.

## Evidence on Hand

- Real photography: `gokart-driver-back.jpg`, `gokart-driver-back2.jpg`, `barkada-gokart-racing.jpg`, and the track/dirt backgrounds in `src/assets/images/`.
- No testimonials, reviews, ratings, rider counts or press exist yet. Do not fabricate any.

## Product Principles

1. **Safety answers come before hype.** Families and first-timers need the helmet, briefing, waiver and adult-supervision facts close to every booking decision.
2. **Groups are the unit.** Frame the experience and its calls to action around the people riding together, not a solo driver.
3. **The dirt is the difference.** Off-road racing is the thing a neighboring venue can't claim. Show it honestly.
4. **Booking is never more than one tap away**, through either the site form or Messenger.
5. **Only state confirmed facts.** Prices, inclusions and rules that aren't confirmed stay out or are clearly marked.

## Accessibility & Inclusion

- Mobile-first, for people on mid-range phones and variable connections, so images should be light.
- Copy uses English with familiar local terms (barkada, pax).
