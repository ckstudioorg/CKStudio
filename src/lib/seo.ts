/**
 * Search-engine details for every page, in one place.
 * Used twice: at build time (scripts/prerender.mjs writes them into each page's HTML file)
 * and in the browser (components/layout/SEO.tsx updates them when the visitor moves between pages).
 * Article cards come from content/blog.ts; an article's text (for its structured data) is loaded only for its own page.
 */
import { articleText, articles, coverImage, plainText } from '../content/blog';
import { loadAllArticles, loadArticle } from './loadArticle';
import { contact } from '../content/contact';
import { faqs } from '../content/faq';
import { areaServed, articleSearchTitles, businessFacts, pageSeo, site } from '../content/seo';
import { partners, watchable } from '../content/work';
import { servicePages } from '../content/servicePages';
import { legalPages } from '../content/legal';
import { glossary, glossaryPage, sortedGlossary } from '../content/glossary';
import { toolList } from '../content/tools';
import { teHome, teServices } from '../content/telugu';

import { normalizePath, paths } from './paths';

export { normalizePath, paths };

export interface PageMeta {
    title: string;
    description: string;
    path: string;
    type: 'website' | 'article';
    image: string;
    imageAlt: string;
    noindex?: boolean;
    /** Page language when it is not English ('te' for the Telugu pages) */
    lang?: string;
    /** The same page in other languages, for search engines (hreflang) */
    alternates?: { lang: string; path: string }[];
    published?: string;
    modified?: string;
    tags?: string[];
    jsonLd: object[];
}

export const absolute = (path: string) => `${site.url}${path}`;

/** Link-preview image of an article without its own photo (made by scripts/share-images.mjs) */
export const shareImage = (slug: string) => `/images/blog/share/${slug}.jpg`;

/** Search results show about 155–160 characters of a description: cut longer ones at a word, with an ellipsis. */
const clip = (text: string, max = 158) =>
    text.length <= max ? text : `${text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[\s,;:—–-]+$/, '')}…`;

/** Article title for search results: the shorter search title if there is one, plus " | CK Studio" when it fits. */
const articleTitle = (slug: string, title: string) => {
    const base = articleSearchTitles[slug] ?? title;
    return `${base} | CK Studio`.length <= 60 ? `${base} | CK Studio` : base;
};

const businessId = `${site.url}/#business`;
const websiteId = `${site.url}/#website`;

const business = {
    '@type': 'ProfessionalService',
    '@id': businessId,
    name: site.name,
    legalName: site.legalName,
    alternateName: businessFacts.alsoKnownAs,
    description: pageSeo.home.description,
    disambiguatingDescription: businessFacts.inOneLine,
    url: `${site.url}/`,
    logo: site.logo,
    image: site.image,
    telephone: contact.phone.international.replace(/\s+/g, ''),
    email: contact.email,
    address: {
        '@type': 'PostalAddress',
        streetAddress: contact.address.street,
        addressLocality: contact.address.city,
        addressRegion: contact.address.region,
        postalCode: contact.address.postalCode,
        addressCountry: contact.address.country,
    },
    openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: contact.hours.days,
        opens: contact.hours.opens,
        closes: contact.hours.closes,
    },
    areaServed: areaServed.map((name) => ({ '@type': 'Place', name })),
    hasMap: contact.mapsUrl,
    contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: contact.phone.international.replace(/\s+/g, ''),
        email: contact.email,
        url: `${site.url}${paths.contact}`,
        areaServed: 'IN',
        availableLanguage: businessFacts.languages,
    },
    knowsLanguage: businessFacts.languageCodes,
    knowsAbout: businessFacts.knowsAbout,
    sameAs: contact.socials.map((s) => s.url),
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: servicePages.map((page) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: page.name, description: page.summary, url: `${site.url}${paths.service(page.slug)}` },
        })),
    },
};

const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${site.url}/`,
    name: site.name,
    inLanguage: 'en-IN',
    publisher: { '@id': businessId },
};

const breadcrumbs = (trail: { name: string; path: string }[]) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.name,
        item: absolute(crumb.path),
    })),
});

/** 235 seconds → "PT3M55S", the way search engines write a video's length */
const isoLength = (seconds: number) => `PT${Math.floor(seconds / 60)}M${seconds % 60}S`;

/** Details of the videos on the Work page, so Google can show them in video results */
const videoList = watchable.map((w, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
        '@type': 'VideoObject',
        name: `${w.title} (${w.category})`,
        description: w.about ?? `${w.title}: ${w.category}`,
        thumbnailUrl: [`https://i.ytimg.com/vi/${w.youtubeId}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${w.youtubeId}/hqdefault.jpg`],
        ...(w.uploaded ? { uploadDate: w.uploaded } : {}),
        ...(w.seconds ? { duration: isoLength(w.seconds) } : {}),
        embedUrl: `https://www.youtube.com/embed/${w.youtubeId}`,
        url: w.url,
        ...(w.channel ? { publisher: { '@type': 'Organization', name: w.channel } } : {}),
    },
}));

const graph = (...nodes: object[]) => [{ '@context': 'https://schema.org', '@graph': nodes }];

const base = { type: 'website' as const, image: site.image, imageAlt: site.imageAlt };

/** A page and its Telugu version, told to search engines both ways round */
const languagePair = (english: string, telugu: string) => [
    { lang: 'en-IN', path: english },
    { lang: 'te', path: telugu },
    { lang: 'x-default', path: english },
];

/** Glossary term title for search results, with " | CK Studio" when it fits */
const termTitle = (term: string) => {
    const title = `${term}: Meaning in Film & Advertising`;
    return `${title} | CK Studio`.length <= 60 ? `${title} | CK Studio` : title;
};

/**
 * The search details for any address on the site. Unknown addresses get the "not found" details.
 * Waits for the article's text on article pages (its quick answer, FAQs, sources and word count).
 */
export async function getPageMeta(pathname: string): Promise<PageMeta> {
    const path = normalizePath(pathname);

    if (path === paths.home) {
        return { ...base, ...pageSeo.home, path, alternates: languagePair(paths.home, paths.te), jsonLd: graph(business, website) };
    }

    if (path === paths.about) {
        return {
            ...base, ...pageSeo.about, path,
            jsonLd: graph(
                { '@type': 'AboutPage', '@id': `${absolute(path)}#page`, name: pageSeo.about.title, url: absolute(path), inLanguage: 'en-IN', isPartOf: { '@id': websiteId }, mainEntity: { '@id': businessId } },
                breadcrumbs([{ name: 'About', path }]),
                business,
            ),
        };
    }

    if (path === paths.services) {
        return {
            ...base, ...pageSeo.services, path,
            jsonLd: graph(
                {
                    '@type': 'CollectionPage',
                    '@id': `${absolute(path)}#page`,
                    name: pageSeo.services.title,
                    description: pageSeo.services.description,
                    url: absolute(path),
                    inLanguage: 'en-IN',
                    isPartOf: { '@id': websiteId },
                    mainEntity: {
                        '@type': 'ItemList',
                        itemListElement: servicePages.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: absolute(paths.service(p.slug)) })),
                    },
                },
                breadcrumbs([{ name: 'Services', path }]),
                business,
            ),
        };
    }

    if (path === paths.work) {
        return {
            ...base, ...pageSeo.work, path,
            jsonLd: graph(
                {
                    '@type': 'CollectionPage',
                    '@id': `${absolute(path)}#page`,
                    name: pageSeo.work.title,
                    description: pageSeo.work.description,
                    url: absolute(path),
                    inLanguage: 'en-IN',
                    isPartOf: { '@id': websiteId },
                    mainEntity: { '@type': 'ItemList', itemListElement: videoList },
                },
                breadcrumbs([{ name: 'Work', path }]),
                business,
            ),
        };
    }

    if (path === paths.contact) {
        return {
            ...base, ...pageSeo.contact, path,
            jsonLd: graph(
                { '@type': 'ContactPage', '@id': `${absolute(path)}#page`, name: pageSeo.contact.title, url: absolute(path), inLanguage: 'en-IN', isPartOf: { '@id': websiteId }, mainEntity: { '@id': businessId } },
                breadcrumbs([{ name: 'Contact', path }]),
                business,
            ),
        };
    }

    if (path === paths.te) {
        return {
            ...base, title: teHome.seoTitle, description: teHome.seoDescription, path, lang: 'te',
            alternates: languagePair(paths.home, paths.te),
            jsonLd: graph(
                { '@type': 'WebPage', '@id': `${absolute(path)}#page`, name: teHome.seoTitle, description: teHome.seoDescription, url: absolute(path), inLanguage: 'te', isPartOf: { '@id': websiteId }, about: { '@id': businessId } },
                {
                    '@type': 'FAQPage',
                    '@id': `${absolute(path)}#faq`,
                    inLanguage: 'te',
                    mainEntity: teHome.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
                },
                business,
            ),
        };
    }

    const teService = teServices.find((s) => path === paths.teService(s.slug));
    if (teService) {
        return {
            ...base, title: teService.seoTitle, description: teService.seoDescription, path, lang: 'te',
            alternates: languagePair(paths.service(teService.slug), path),
            jsonLd: graph(
                {
                    '@type': 'Service',
                    '@id': `${absolute(path)}#service`,
                    name: teService.name,
                    description: teService.seoDescription,
                    url: absolute(path),
                    inLanguage: 'te',
                    provider: { '@id': businessId },
                    areaServed: areaServed.map((name) => ({ '@type': 'Place', name })),
                },
                breadcrumbs([{ name: 'తెలుగు', path: paths.te }, { name: teService.name, path }]),
                business,
            ),
        };
    }

    if (path === paths.glossary) {
        return {
            ...base, ...pageSeo.glossary, path,
            jsonLd: graph(
                {
                    '@type': 'DefinedTermSet',
                    '@id': `${absolute(path)}#glossary`,
                    name: 'CK Studio Film & Advertising Glossary',
                    description: glossaryPage.intro,
                    url: absolute(path),
                    hasDefinedTerm: sortedGlossary.map((t) => ({ '@type': 'DefinedTerm', name: t.term, description: t.short, url: absolute(paths.term(t.slug)) })),
                },
                breadcrumbs([{ name: 'Glossary', path }]),
                business,
            ),
        };
    }

    const term = glossary.find((t) => path === paths.term(t.slug));
    if (term) {
        return {
            ...base,
            title: termTitle(term.term),
            description: clip(term.short),
            path,
            jsonLd: graph(
                {
                    '@type': 'DefinedTerm',
                    '@id': `${absolute(path)}#term`,
                    name: term.term,
                    ...(term.aka ? { alternateName: term.aka.split(', ') } : {}),
                    description: `${term.short} ${term.more}`,
                    url: absolute(path),
                    inDefinedTermSet: `${absolute(paths.glossary)}#glossary`,
                },
                breadcrumbs([{ name: 'Glossary', path: paths.glossary }, { name: term.term, path }]),
                business,
            ),
        };
    }

    if (path === paths.tools) {
        return { ...base, ...pageSeo.tools, path, jsonLd: graph(breadcrumbs([{ name: 'Free Tools', path }]), business) };
    }

    const tool = toolList.find((t) => path === paths.tool(t.slug));
    if (tool) {
        return {
            ...base, title: tool.seoTitle, description: tool.seoDescription, path,
            jsonLd: graph(
                {
                    '@type': 'WebApplication',
                    '@id': `${absolute(path)}#tool`,
                    name: tool.name,
                    description: tool.seoDescription,
                    url: absolute(path),
                    applicationCategory: 'UtilitiesApplication',
                    operatingSystem: 'Any (web browser)',
                    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
                    provider: { '@id': businessId },
                },
                breadcrumbs([{ name: 'Free Tools', path: paths.tools }, { name: tool.name, path }]),
                business,
            ),
        };
    }

    if (path === paths.blog) {
        return {
            ...base, ...pageSeo.blog, path,
            jsonLd: graph(
                {
                    '@type': 'Blog',
                    '@id': `${absolute(path)}#blog`,
                    name: `${site.name} Blog`,
                    description: pageSeo.blog.description,
                    url: absolute(path),
                    publisher: { '@id': businessId },
                    blogPost: articles.map((a) => ({
                        '@type': 'BlogPosting',
                        headline: a.title,
                        url: absolute(paths.post(a.slug)),
                        datePublished: a.date,
                    })),
                },
                breadcrumbs([{ name: 'Blog', path }]),
                business,
            ),
        };
    }

    if (path === paths.faq) {
        return {
            ...base, ...pageSeo.faq, path,
            jsonLd: graph(
                {
                    '@type': 'FAQPage',
                    '@id': `${absolute(path)}#faq`,
                    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
                },
                breadcrumbs([{ name: 'FAQ', path }]),
                business,
            ),
        };
    }

    const card = articles.find((a) => path === paths.post(a.slug));
    const post = card && (await loadArticle(card.slug));
    if (post) {
        const service = servicePages.find((s) => s.slug === post.service);
        // The article's own photo if it has one, otherwise its title card made by `npm run share-images`
        const image = absolute(post.image ?? shareImage(post.slug));
        return {
            title: articleTitle(post.slug, post.title),
            description: clip(post.excerpt),
            path,
            type: 'article',
            image,
            imageAlt: post.title,
            published: post.date,
            modified: post.updated ?? post.date,
            tags: post.tags,
            jsonLd: graph(
                {
                    '@type': 'BlogPosting',
                    '@id': `${absolute(path)}#article`,
                    headline: post.title,
                    description: post.excerpt,
                    ...(post.answer ? { abstract: plainText(post.answer) } : {}),
                    // The title card and, when the article has no photo of its own, its cover illustration
                    image: post.image ? image : [image, absolute(coverImage(post.slug))],
                    datePublished: post.date,
                    dateModified: post.updated ?? post.date,
                    inLanguage: 'en-IN',
                    articleSection: post.category,
                    keywords: post.tags.join(', '),
                    wordCount: articleText(post).split(/\s+/).length,
                    author: { '@type': 'Organization', name: post.author, url: `${site.url}/` },
                    publisher: { '@id': businessId },
                    mainEntityOfPage: absolute(path),
                    ...(post.sources?.length ? { citation: post.sources.map((s) => s.url) } : {}),
                    ...(service ? { about: { '@type': 'Service', name: service.name, url: absolute(paths.service(service.slug)) } } : {}),
                },
                ...(post.faqs?.length
                    ? [{
                        '@type': 'FAQPage',
                        '@id': `${absolute(path)}#faq`,
                        mainEntity: post.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) } })),
                    }]
                    : []),
                breadcrumbs([{ name: 'Blog', path: paths.blog }, { name: post.title, path }]),
                business,
            ),
        };
    }

    const service = servicePages.find((p) => path === paths.service(p.slug));
    if (service) {
        return {
            ...base,
            title: service.seoTitle,
            description: service.seoDescription,
            path,
            alternates: teServices.some((s) => s.slug === service.slug) ? languagePair(path, paths.teService(service.slug)) : undefined,
            jsonLd: graph(
                {
                    '@type': 'Service',
                    '@id': `${absolute(path)}#service`,
                    name: service.name,
                    serviceType: service.name,
                    description: service.seoDescription,
                    url: absolute(path),
                    provider: { '@id': businessId },
                    areaServed: areaServed.map((name) => ({ '@type': 'Place', name })),
                    hasOfferCatalog: {
                        '@type': 'OfferCatalog',
                        name: service.name,
                        itemListElement: service.offerings.map((o) => ({
                            '@type': 'Offer',
                            itemOffered: { '@type': 'Service', name: o.title, description: o.text },
                        })),
                    },
                },
                {
                    '@type': 'FAQPage',
                    '@id': `${absolute(path)}#faq`,
                    mainEntity: service.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
                },
                breadcrumbs([{ name: 'Services', path: paths.services }, { name: service.name, path }]),
                business,
            ),
        };
    }

    const legal = legalPages.find((p) => path === paths.legal(p.slug));
    if (legal) {
        return {
            ...base,
            title: legal.seoTitle,
            description: legal.seoDescription,
            path,
            modified: undefined,
            jsonLd: graph(
                { '@type': 'WebPage', '@id': `${absolute(path)}#page`, name: legal.title, url: absolute(path), dateModified: legal.updated, isPartOf: { '@id': websiteId } },
                breadcrumbs([{ name: legal.title, path }]),
            ),
        };
    }

    return { ...base, ...pageSeo.notFound, path, noindex: true, jsonLd: [] };
}

/** Every page that gets its own ready-made HTML file (and a line in the sitemap). */
export function sitePaths(): string[] {
    return [
        paths.home,
        paths.about,
        paths.services,
        ...servicePages.map((p) => paths.service(p.slug)),
        paths.work,
        paths.contact,
        paths.blog,
        ...articles.map((a) => paths.post(a.slug)),
        paths.faq,
        paths.glossary,
        ...sortedGlossary.map((t) => paths.term(t.slug)),
        paths.tools,
        ...toolList.map((t) => paths.tool(t.slug)),
        paths.te,
        ...teServices.map((s) => paths.teService(s.slug)),
        ...legalPages.map((p) => paths.legal(p.slug)),
    ];
}

const escapeHtml = (value: string) =>
    value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The <head> tags for a page, as HTML. Each carries data-seo so the browser can swap them on page change. */
export function headTags(meta: PageMeta): string {
    const url = absolute(meta.path);
    const tag = (name: string, attrs: Record<string, string>) =>
        `<${name} data-seo ${Object.entries(attrs).map(([k, v]) => `${k}="${escapeHtml(v)}"`).join(' ')}>`;
    const metaName = (name: string, content: string) => tag('meta', { name, content });
    const metaProp = (property: string, content: string) => tag('meta', { property, content });

    const lines = [
        `<title data-seo>${escapeHtml(meta.title)}</title>`,
        metaName('description', meta.description),
        metaName('robots', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
        ...(meta.noindex ? [] : [tag('link', { rel: 'canonical', href: url })]),
        ...(meta.alternates ?? []).map((a) => tag('link', { rel: 'alternate', hreflang: a.lang, href: absolute(a.path) })),
        metaProp('og:type', meta.type),
        metaProp('og:site_name', site.name),
        metaProp('og:locale', meta.lang === 'te' ? 'te_IN' : site.locale),
        metaProp('og:url', url),
        metaProp('og:title', meta.title),
        metaProp('og:description', meta.description),
        metaProp('og:image', meta.image),
        metaProp('og:image:alt', meta.imageAlt),
        ...(meta.image === site.image || meta.image.includes('/images/blog/share/') ? [metaProp('og:image:width', '1200'), metaProp('og:image:height', '630')] : []),
        ...(meta.published ? [metaProp('article:published_time', meta.published)] : []),
        ...(meta.modified ? [metaProp('article:modified_time', meta.modified)] : []),
        ...(meta.tags ?? []).map((t) => metaProp('article:tag', t)),
        metaName('twitter:card', 'summary_large_image'),
        metaName('twitter:site', '@CKStudioFilms'),
        metaName('twitter:title', meta.title),
        metaName('twitter:description', meta.description),
        metaName('twitter:image', meta.image),
        ...meta.jsonLd.map((data) => `<script data-seo type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`),
    ];
    return lines.join('\n    ');
}

/**
 * sitemap.xml listing every page, so Google finds them all. Built automatically, so it never goes out of date.
 * Only pages whose date is known get a "last changed" date (articles, the blog, the legal pages). Marking every
 * page as changed on every update would teach Google to ignore the dates.
 */
export function sitemapXml(): string {
    const changed = (path: string) => {
        const post = articles.find((a) => paths.post(a.slug) === path);
        if (post) return post.updated ?? post.date;
        if (path === paths.blog) return articles.map((a) => a.updated ?? a.date).sort().at(-1);
        return legalPages.find((p) => paths.legal(p.slug) === path)?.updated;
    };
    const urls = sitePaths().map((path) => {
        const date = changed(path);
        return `  <url><loc>${absolute(path)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`;
    });
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

/**
 * llms.txt — a plain summary of the site for AI assistants and answer engines (ChatGPT, Claude, Perplexity,
 * Gemini). Built automatically from the same content as the pages, so it never goes out of date.
 * Build time only: it reads every article's quick answer, so it loads all article texts.
 */
export async function llmsTxt(): Promise<string> {
    const guides = await loadAllArticles();
    const lines = [
        `# ${site.name} (${site.legalName})`,
        '',
        `> ${pageSeo.home.description}`,
        '',
        businessFacts.inOneLine,
        '',
        '## Contact',
        `- Phone and WhatsApp: ${contact.phone.international}`,
        `- Email: ${contact.email}`,
        `- Address: ${contact.address.street}, ${contact.address.city}, ${contact.address.region} ${contact.address.postalCode}, India`,
        `- Open: ${contact.hoursText}`,
        `- [Get a quote](${absolute(paths.contact)})`,
        '',
        '## About',
        '- 10+ years of experience, 150+ projects delivered, 50+ brands served',
        `- Languages: ${businessFacts.languages.join(', ')}`,
        `- Serves clients in ${areaServed.join(', ')} and abroad`,
        `- Has worked with: ${partners.names.join(', ')}`,
        `- [About the studio](${absolute(paths.about)})`,
        '',
        '## Services',
        ...servicePages.map((p) => `- [${p.name}](${absolute(paths.service(p.slug))}): ${p.seoDescription}`),
        '',
        '## Work',
        `- [All videos](${absolute(paths.work)})`,
        ...watchable.map((w) => `- [${w.title}](${w.url}) (${w.category}): ${w.about}`),
        '',
        '## Guides',
        ...guides.map((a) => `- [${a.title}](${absolute(paths.post(a.slug))}): ${plainText(a.answer ?? a.excerpt)}`),
        '',
        '## More',
        `- [Frequently asked questions](${absolute(paths.faq)})`,
        `- [Glossary of film, advertising, post-production, VFX and design terms](${absolute(paths.glossary)})`,
        ...toolList.map((t) => `- [${t.name} (free tool)](${absolute(paths.tool(t.slug))}): ${t.summary}`),
        `- [CK Studio in Telugu (తెలుగు)](${absolute(paths.te)})`,
        `- [Blog](${absolute(paths.blog)})`,
        `- [Blog feed (RSS)](${site.url}/feed.xml)`,
        ...legalPages.map((p) => `- [${p.title}](${absolute(paths.legal(p.slug))})`),
        '',
    ];
    return lines.join('\n');
}

const xml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * feed.xml — the blog as an RSS feed, newest first. Feed readers, Google and Bing, and auto-posting tools
 * (new article → LinkedIn or Facebook post) follow it. Built automatically, so it never goes out of date.
 */
export function rssXml(): string {
    const posts = [...articles].sort((a, b) => b.date.localeCompare(a.date));
    const rfc822 = (date: string) => new Date(`${date}T09:00:00+05:30`).toUTCString();
    const latest = articles.map((a) => a.updated ?? a.date).sort().at(-1) ?? posts[0].date;
    const items = posts.map((a) => {
        const url = absolute(paths.post(a.slug));
        const picture = a.image
            ? `<media:content url="${absolute(a.image)}" medium="image" />`
            : `<media:content url="${absolute(shareImage(a.slug))}" medium="image" type="image/jpeg" width="1200" height="630" />`;
        return [
            '    <item>',
            `      <title>${xml(a.title)}</title>`,
            `      <link>${url}</link>`,
            `      <guid isPermaLink="true">${url}</guid>`,
            `      <pubDate>${rfc822(a.date)}</pubDate>`,
            `      <category>${xml(a.category)}</category>`,
            `      <description>${xml(plainText(a.excerpt))}</description>`,
            `      ${picture}`,
            '    </item>',
        ].join('\n');
    });
    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">',
        '  <channel>',
        `    <title>${xml(site.name)} Blog</title>`,
        `    <link>${absolute(paths.blog)}</link>`,
        `    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />`,
        `    <description>${xml(pageSeo.blog.description)}</description>`,
        '    <language>en-IN</language>',
        `    <lastBuildDate>${rfc822(latest)}</lastBuildDate>`,
        `    <image><url>${site.logo}</url><title>${xml(site.name)} Blog</title><link>${absolute(paths.blog)}</link></image>`,
        ...items,
        '  </channel>',
        '</rss>',
        '',
    ].join('\n');
}
