export async function GET() {
  const urls = [
    { path: '/', lang: 'pt' },
    { path: '/parcerias/', lang: 'pt' },
    { path: '/como-funciona/', lang: 'pt' },
    { path: '/contacto/', lang: 'pt' },
    { path: '/faq/', lang: 'pt' },
    { path: '/en/', lang: 'en' },
    { path: '/en/partnerships/', lang: 'en' },
    { path: '/en/how-it-works/', lang: 'en' },
    { path: '/en/contact/', lang: 'en' },
    { path: '/en/faq/', lang: 'en' },
  ];

  const pathPairs: Record<string, string> = {
    '/': '/en/',
    '/parcerias/': '/en/partnerships/',
    '/como-funciona/': '/en/how-it-works/',
    '/contacto/': '/en/contact/',
    '/faq/': '/en/faq/',
  };
  const reversePairs = Object.fromEntries(Object.entries(pathPairs).map(([k, v]) => [v, k]));

  const today = new Date().toISOString().split('T')[0];
  const site = 'https://proteinomat.pt';

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(({ path, lang }) => {
    const altPath = lang === 'pt' ? pathPairs[path] : reversePairs[path];
    const altLang = lang === 'pt' ? 'en' : 'pt';
    return `  <url>
    <loc>${site}${path}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="${lang === 'pt' ? 'pt-PT' : 'en-US'}" href="${site}${path}"/>
    <xhtml:link rel="alternate" hreflang="${altLang === 'pt' ? 'pt-PT' : 'en-US'}" href="${site}${altPath}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${lang === 'pt' ? path : altPath}"/>
  </url>`;
  }).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
