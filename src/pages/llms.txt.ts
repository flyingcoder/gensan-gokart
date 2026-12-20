// /llms.txt — a plain-text summary for AI assistants and answer engines.
// Built from src/data/site.ts so its facts can't drift from the rest of the site.
import type { APIRoute } from 'astro';
import { APP_URL, MESSENGER_URL, PHONE, hoursLong, location, packages, ride, rules, track } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = site?.href ?? 'https://gensan-gokart.com/';
  const url = (path: string) => new URL(path, base).href;
  const pkgs = packages.map((p) => `${p.label} (${p.paxLabel} riders)`).join(', ');

  const body = `# GenSan GoKart

> Off-road go-kart track in General Santos City, Philippines. ${track.surface} track, about ${track.lengthM} m with ${track.corners} corners. Open ${hoursLong}. A regular ride is ${ride.price} ${ride.priceNote} and includes a helmet, a safety briefing and ${ride.laps} laps.

- No experience needed; every rider gets a safety briefing first.
${rules.map((r) => `- ${r}`).join('\n')}
- Riders book a heat in the GenSan GoKart rider app: ${APP_URL}
- Groups book over Facebook Messenger: ${MESSENGER_URL}

## Pages

- [Home](${url('/')}): overview, the track, packages and FAQ
- [Packages & Pricing](${url('/packages/')}): ${pkgs}
- [The Experience](${url('/about/')}): what a ride is like and safety
- [Rider App](${url('/app/')}): book a heat and keep a logbook of rides
- [Location & Contact](${url('/contact/')}): directions, hours, contact
- [Events](${url('/events/')}): races and special events
- [News](${url('/blog/')}): announcements

## Location

- ${location.googleName}, ${location.street}, Barangay ${location.barangay}, ${location.city}, ${location.province} ${location.postalCode}, Philippines
- Coordinates: ${location.lat}, ${location.lng}
- Google Maps: ${location.mapsUrl}

## Contact

- Phone: ${PHONE.display} (${PHONE.tel})
- Facebook: https://www.facebook.com/gensangokart
- Messenger: ${MESSENGER_URL}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
