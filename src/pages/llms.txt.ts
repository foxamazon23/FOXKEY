/**
 * /llms.txt (https://llmstxt.org): a plain Markdown summary of the business for AI assistants and search tools.
 * Built from src/config/site.ts at build time, so prices, coverage and makes stay in step with the pages.
 */
import type { APIRoute } from 'astro';
import {
  SITE, VAT_LABEL, HGV_SERVICES, HGV_CALLOUT, GENERAL_PRICE_NOTE, OWNERSHIP_PROOF, WHAT_WE_DONT_DO,
  enabledTruckMakes, FLEET, AREAS, REACH, FAQ_GENERAL, FAQ_HGV, SEO,
} from '../config/site';

const url = (path: string) => SITE.url + path;
const link = (label: string, path: string, note: string) => `- [${label}](${url(path)}): ${note}`;
// The service titles use an en dash as a separator; keep the text plain for readers that strip punctuation.
const plain = (s: string) => s.replace(/\s+–\s+/g, ', ');

const areas = [...AREAS].sort((a, b) => a.roadMiles - b.roadMiles);
const faqs = [...FAQ_GENERAL, ...FAQ_HGV].filter((f) => !/to be confirmed/i.test(f.a));

const text = `# ${SITE.name}

> ${SITE.name} is a mobile lorry and HGV locksmith and diagnostics service based in ${SITE.baseTown}, ${SITE.baseRegion}, UK. We cut and programme lorry keys, replace lost keys, repair cab remotes, run diagnostics and code modules at the lorry (yard, depot, lorry park or roadside), ${SITE.hours}, up to ${SITE.operatingMiles} miles from ${SITE.baseTown}. Lorries and HGVs only: no cars or vans.

## Key facts

- Phone and WhatsApp: ${SITE.phoneDisplay} (${SITE.phoneTel}), ${SITE.hoursShort}. WhatsApp: ${SITE.whatsapp}
- Base: ${SITE.baseTown}, ${SITE.baseRegion}. Fully mobile, no workshop and no street address to visit.
- Coverage: ${SITE.coverage.primary}. ${SITE.coverage.secondary}.
- Call-out: free within ${SITE.freeCalloutMiles} road miles of ${SITE.baseTown}, the same price day or night. Further out, travel is quoted before we set off.
- Price: confirmed by phone before we travel. For key work you pay once the lorry starts and the key works.
- Payment: ${SITE.payment.join(', ')}. Fleet accounts are invoiced monthly.
- Truck makes covered today: ${enabledTruckMakes().map((m) => m.name).join('; ')}. Other makes: send the registration and we confirm.
- Equipment: ${SITE.equipmentGeneric}
- ${SITE.name} is an independent business, not a dealer, agent or partner of any vehicle manufacturer.

## Services and starting prices (${VAT_LABEL})

${HGV_SERVICES.map((s) => `- ${plain(s.title)}: from ${s.priceFrom}. ${s.description}`).join('\n')}
- ${HGV_CALLOUT.title}: ${HGV_CALLOUT.text}

${GENERAL_PRICE_NOTE}

## Proof of ownership

${OWNERSHIP_PROOF.text}

## What we don't do

${WHAT_WE_DONT_DO.items.map((i) => `- ${i}`).join('\n')}

${WHAT_WE_DONT_DO.outro}

## Fleet and operator accounts

${FLEET.intro}

${FLEET.benefits.map((b) => `- ${b.title}: ${b.text}`).join('\n')}

## Areas

Towns with their own page (approximate road miles from ${SITE.baseTown}):

${areas.map((a) => `- [${a.name}](${url(`/areas/${a.slug}`)}): ${a.roadMiles === 0 ? 'our base' : `${a.roadMiles} miles`}, call-out ${a.free ? 'free' : 'quoted'}.`).join('\n')}

Other places in range, by region:

${REACH.map((r) => `- ${r.region}: ${r.places.join(', ')}`).join('\n')}

## Pages

${link('Home', '/', SEO.home.description)}
${link('HGV services', '/hgv', SEO.hgv.description)}
${link('Prices', '/prices', SEO.prices.description)}
${link('Truck makes', '/makes', SEO.makes.description)}
${link('Areas we cover', '/areas', SEO.areas.description)}
${link('Get a quote', '/quote', SEO.quote.description)}
${link('Fleet enquiry', '/fleet', SEO.fleet.description)}
${link('Contact', '/contact', SEO.contact.description)}

## FAQ

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Optional

${link('About', '/about', SEO.about.description)}
${link('FAQ page', '/faq', SEO.faq.description)}
${link('Privacy policy', '/privacy', SEO.privacy.description)}
`;

export const GET: APIRoute = () =>
  new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
