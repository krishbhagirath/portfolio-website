// Emails me when someone on a company's network opens the site, such as "Stripe, Inc.".
// It only knows which network the visit came from, never who the person is. IP addresses are not saved or emailed.
//
// Settings in Vercel (Project > Settings > Environment Variables). Without all three, this does nothing:
//   IPINFO_TOKEN     from ipinfo.io
//   RESEND_API_KEY   from resend.com
//   VISIT_EMAIL_TO   the address you signed up to Resend with

export const config = { runtime: 'edge' };

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|scan|curl|wget|python|axios|facebookexternalhit/i;

// Networks that say nothing about where someone works.
const NOT_A_COMPANY = new RegExp(
  [
    // home internet and phones
    'telecom', 'communications?\\b', 'broadband', 'cable', 'mobile', 'wireless', 'cellular', 'internet', 'fib(er|re)\\b', 'telephone', 'telef[oó]nica',
    '\\bisp\\b', '\\bbell\\b', 'rogers', 'telus', 'shaw', 'cogeco', 'videotron', 'teksavvy', 'freedom', 'eastlink', 'sasktel', 'distributel', 'beanfield', 'start\\.ca',
    'comcast', 'charter', 'spectrum', 'verizon', 'at&t', '\\bcox\\b', 'centurylink', 'lumen', 'level 3', 'frontier', 'cogent', 'starlink', 'spacex', 'space exploration',
    'vodafone', 'orange', '\\bbt\\b', 'virgin media', 'sky uk', 'airtel', '\\bjio\\b', 'bsnl',
    // rented servers, VPNs and privacy relays, mostly bots
    'amazon', '\\baws\\b', 'google cloud', 'hosting', 'cloud', 'data ?cent', 'server', '\\bvpn\\b', 'proxy', 'digitalocean', 'linode', 'akamai', 'fastly',
    'ovh', 'hetzner', 'vultr', 'choopa', 'constant company', 'contabo', 'leaseweb', 'm247', 'datacamp', 'cdn77', 'zscaler', 'netskope', 'colocrossing', 'packethub',
    // my own campus
    'mcmaster',
  ].join('|'),
  'i',
);
// Real companies whose names would otherwise match the list above.
const IS_A_COMPANY = /zoom video|cloudera|servicenow/i;
// These run offices and rented servers on the same network, so the visit could be either.
const COULD_BE_A_SERVER = /google|microsoft|oracle|alibaba|tencent/i;

const nothing = () => new Response(null, { status: 204 });
const oneLine = (value, max) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const decode = (value) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

export default async function handler(req) {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  const { IPINFO_TOKEN, RESEND_API_KEY, VISIT_EMAIL_TO } = process.env;
  if (!IPINFO_TOKEN || !RESEND_API_KEY || !VISIT_EMAIL_TO) return nothing();

  // Only accept calls made by the site itself, from a normal browser.
  const header = (name) => req.headers.get(name) ?? '';
  if (header('origin') !== `https://${header('host')}` || BOT.test(header('user-agent') || 'bot')) return nothing();
  const ip = header('x-forwarded-for').split(',')[0].trim();
  if (!ip) return nothing();

  try {
    const lookup = await fetch(`https://api.ipinfo.io/lite/${encodeURIComponent(ip)}?token=${encodeURIComponent(IPINFO_TOKEN)}`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!lookup.ok) {
      console.error('Visitor lookup failed:', lookup.status);
      return nothing();
    }
    const network = await lookup.json();
    const company = oneLine(network.as_name, 80);
    if (!company || (NOT_A_COMPANY.test(company) && !IS_A_COMPANY.test(company))) return nothing();

    const body = await req.json().catch(() => ({}));
    const place = [decode(header('x-vercel-ip-city')), header('x-vercel-ip-country-region'), oneLine(network.country, 60)].filter(Boolean).join(', ');
    const now = new Date();
    const lines = [
      `Someone on ${company}'s network opened your portfolio.`,
      '',
      `When: ${now.toLocaleString('en-CA', { timeZone: 'America/Toronto', dateStyle: 'medium', timeStyle: 'short' })} (Toronto time)`,
      `Where: ${place || 'unknown'} (rough, based on the network)`,
      `Came from: ${oneLine(body?.from, 100) || 'typed the address, or the link did not say'}`,
      `Company website: ${oneLine(network.as_domain, 100) || 'unknown'}`,
    ];
    if (COULD_BE_A_SERVER.test(company)) lines.push('', 'This company also rents out servers, so this could be a bot rather than an employee.');

    // One email per company per day: Resend turns away a second one with the same key.
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `visit-${oneLine(network.asn, 20)}-${now.toISOString().slice(0, 10)}`,
      },
      body: JSON.stringify({
        from: 'Portfolio <onboarding@resend.dev>',
        to: VISIT_EMAIL_TO,
        subject: `Someone from ${company} viewed your portfolio`,
        text: lines.join('\n'),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!sent.ok && sent.status !== 409) console.error('Visitor email failed:', sent.status, oneLine(await sent.text(), 200));
  } catch (error) {
    console.error('Visitor check failed:', error?.name);
  }
  return nothing();
}
