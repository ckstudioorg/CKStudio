import React, { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { scrollToSection } from '../lib/smoothScroll';
import { usePageMotion } from '../lib/motion';
import { isPlainClick } from '../lib/enquirySource';
import { paths } from '../lib/paths';
import { getServicePage, proof, servicePages, servicePageText as t } from '../content/servicePages';
import { partners, portfolio } from '../content/work';
import { articles, readTime } from '../content/blog';
import { formatDate } from '../lib/dates';
import { contact, whatsappUrl } from '../content/contact';
import ArticleCover from '../components/ui/ArticleCover';
import NameList from '../components/ui/NameList';
import VideoCard, { videoRow } from '../components/ui/VideoCard';
import EnquirySection from '../components/contact/EnquiryPanel';
import { Arrow, Breadcrumbs, PageGlow, PageHeading } from '../components/ui/PageHead';
import { WhatsAppIcon } from '../components/ui/SocialIcons';

const sectionTitle = 'font-display font-normal text-headline';
const section = 'border-t border-gold/20 pt-14 pb-20 md:pb-28';
const textLink = 'text-gold-light underline decoration-gold/35 underline-offset-[6px] transition-colors duration-300 hover:decoration-gold';

/** Small gold diamond used as a list marker */
const Diamond: React.FC = () => <span aria-hidden="true" className="mt-[0.7em] h-[6px] w-[6px] shrink-0 rotate-45 bg-gold/80" />;

/** Scrolls to the form on this page */
const toForm = (e: React.MouseEvent) => {
    if (!isPlainClick(e)) return;
    e.preventDefault();
    scrollToSection('enquiry');
};

/** A page for one service, e.g. /services/movie-post-production/. Words live in content/servicePages.ts. */
const ServicePage: React.FC = () => {
    const { slug } = useParams();
    const page = getServicePage(slug);
    const root = useRef<HTMLElement>(null);
    usePageMotion(root, [slug]);

    if (!page) {
        return (
            <div className="flex min-h-[70svh] items-center justify-center bg-noir px-5 text-center text-ivory">
                <div>
                    <h1 className="font-display font-normal text-headline">{t.notFound.title}</h1>
                    <p className="mt-4 text-ivory-soft">{t.notFound.text}</p>
                    <Link to={paths.services} className="lux-btn-ghost mt-8 px-6 py-3.5">{t.notFound.back}</Link>
                </div>
            </div>
        );
    }

    const work = (page.work ?? []).flatMap((title) => portfolio.works.filter((w) => w.title === title));
    // Hand-picked guides first, then any other guide written for this service
    const guides = [...new Set([...page.articles, ...articles.filter((a) => a.service === page.slug).map((a) => a.slug)])]
        .map((s) => articles.find((a) => a.slug === s))
        .filter((a) => !!a);
    const reading = guides.slice(0, 3);
    const moreReading = guides.slice(3, 15);
    const message = `Hi CK Studio! I need a quote for ${page.name}.`;

    return (
        <article ref={root} data-whatsapp={message} className="relative bg-noir text-ivory">
            <PageGlow />

            {/* Intro */}
            <header className="relative mx-auto max-w-[1600px] px-5 md:px-10 pt-10 md:pt-16 pb-14 md:pb-20">
                <Breadcrumbs trail={[{ name: t.breadcrumbServices, to: paths.services }, { name: page.name }]} />
                <PageHeading title={page.headline} className="mt-8 md:mt-12 max-w-[17ch]" />
                <div className="mt-8 md:mt-10 grid gap-9 lg:grid-cols-12">
                    <p data-intro className="max-w-3xl text-[1.0625rem] leading-[1.75] text-ivory/90 md:text-[1.3rem] md:leading-[1.65] lg:col-span-7">{page.intro}</p>
                    <div data-intro className="lg:col-span-4 lg:col-start-9">
                        <div className="flex flex-wrap gap-3">
                            <a href="#enquiry" onClick={toForm} className="lux-btn flex-1 whitespace-nowrap px-4 py-4 sm:flex-none sm:px-7">{t.quote}</a>
                            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="lux-btn-ghost flex-1 whitespace-nowrap px-4 py-4 sm:flex-none sm:px-7">
                                <WhatsAppIcon aria-hidden="true" className="h-4 w-4" />
                                {t.whatsapp}
                            </a>
                        </div>
                        <p className="mt-5 text-ivory-soft">
                            {t.call} <a href={`tel:${contact.phone.tel}`} className={textLink}>{contact.phone.display}</a>
                        </p>
                    </div>
                </div>
                <ul data-intro className="mt-12 md:mt-16 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-gold/20 py-6 text-ivory-soft sm:flex sm:flex-wrap sm:gap-x-12">
                    {proof.map((p) => (
                        <li key={p.label}><span className="mb-1.5 block font-display text-[1.6rem] italic leading-none text-gold-light sm:mb-0 sm:mr-1.5 sm:inline">{p.value}</span> {p.label}</li>
                    ))}
                    <li className="self-end">{t.languages}</li>
                </ul>
            </header>

            <div className="relative mx-auto max-w-[1600px] px-5 md:px-10">
                {/* Work to watch, or the companies we have worked with */}
                {work.length > 0 ? (
                    <section data-block aria-labelledby="work-title" className="pb-20 md:pb-28">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
                            <h2 id="work-title" data-rise className={sectionTitle}>{t.work}</h2>
                            <Link data-rise to={paths.work} className={textLink}>{t.allWork}</Link>
                        </div>
                        <ul className={`mt-10 ${work.length === 1 ? 'max-w-4xl' : videoRow.list}`}>
                            {work.map((w) => (
                                <li key={w.title} data-rise className={work.length === 1 ? undefined : videoRow.item}>
                                    <VideoCard work={w} large={work.length === 1} sizes={work.length === 1 ? '(min-width: 960px) 896px, 100vw' : videoRow.sizes} />
                                </li>
                            ))}
                        </ul>
                    </section>
                ) : (
                    <section data-block aria-labelledby="clients-title" className="grid gap-8 pb-20 md:pb-28 lg:grid-cols-12">
                        <h2 id="clients-title" data-rise className={`${sectionTitle} lg:col-span-4`}>{t.clients}</h2>
                        <NameList names={partners.names} className="lg:col-span-8" />
                    </section>
                )}

                {/* What's included, and who it suits */}
                <section data-block aria-labelledby="included-title" className={section}>
                    <h2 id="included-title" data-rise className={sectionTitle}>{t.included}</h2>
                    <ul className="mt-8 md:mt-10 grid gap-x-12 md:grid-cols-2">
                        {page.offerings.map((item) => (
                            <li key={item.title} data-rise className="border-b border-gold/15 py-6 md:py-7">
                                <h3 className="font-display text-[1.45rem] md:text-[1.7rem] font-normal leading-[1.2] text-ivory">{item.title}</h3>
                                <p className="mt-2 leading-[1.7] text-ivory-soft">{item.text}</p>
                                {item.page && <Link to={paths.service(item.page)} className={`mt-3 inline-block py-1 text-sm ${textLink}`}>{t.seePage}<span className="sr-only">: {item.title}</span></Link>}
                            </li>
                        ))}
                    </ul>
                    <div data-rise className="mt-10 flex flex-wrap items-baseline gap-x-5 gap-y-3">
                        <h3 className="font-display text-[1.45rem] text-gold-light">{t.goodFor}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {page.goodFor.map((g) => <li key={g} className="border border-gold/25 px-4 py-2 text-sm text-ivory/90">{g}</li>)}
                        </ul>
                    </div>
                </section>

                {/* When this route is right, and when another is better */}
                {page.fit && (
                    <section data-block aria-label={`${page.fit.yesTitle} … ${page.fit.noTitle}`} className={`${section} grid gap-12 md:grid-cols-2 md:gap-16`}>
                        {[{ title: page.fit.yesTitle, items: page.fit.yes }, { title: page.fit.noTitle, items: page.fit.no }].map((side) => (
                            <div key={side.title}>
                                <h2 data-rise className="font-display text-[clamp(1.8rem,1rem+1.8vw,2.9rem)] font-normal leading-[1.15]">{side.title}</h2>
                                <ul className="mt-6 space-y-4 text-[1.0625rem] leading-[1.7] text-ivory-soft">
                                    {side.items.map((item) => <li key={item} data-rise className="flex gap-4"><Diamond />{item}</li>)}
                                </ul>
                            </div>
                        ))}
                    </section>
                )}

                {/* How a job runs */}
                <section data-block aria-labelledby="steps-title" className={`${section} grid gap-8 lg:grid-cols-12`}>
                    <h2 id="steps-title" data-rise className={`${sectionTitle} lg:col-span-4`}>{t.steps}</h2>
                    <ol className="lg:col-span-8">
                        {page.steps.map((step, i) => (
                            <li key={step.title} data-rise className="grid grid-cols-[2.6rem_1fr] border-b border-gold/15 py-5 first:pt-0 md:grid-cols-[4rem_1fr] md:py-6">
                                <span aria-hidden="true" className="font-display text-[1.7rem] italic leading-[1.2] text-gold-light md:text-[2rem]">{i + 1}</span>
                                <div>
                                    <h3 className="font-display text-[1.45rem] font-normal leading-[1.35] text-ivory md:text-[1.7rem] md:leading-[1.4]">{step.title}</h3>
                                    <p className="mt-1.5 leading-[1.7] text-ivory-soft">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* What decides the price */}
                <section data-block aria-labelledby="price-title" className={`${section} grid gap-8 lg:grid-cols-12`}>
                    <h2 id="price-title" data-rise className={`${sectionTitle} lg:col-span-4`}>{t.price}</h2>
                    <div className="lg:col-span-8">
                        <p data-rise className="max-w-2xl text-[1.0625rem] leading-[1.75] text-ivory/90 md:text-lg">{t.priceText}</p>
                        <ul className="mt-6 space-y-3.5 text-[1.0625rem] leading-[1.7] text-ivory-soft md:text-lg">
                            {page.price.factors.map((f) => <li key={f} data-rise className="flex gap-4"><Diamond />{f}</li>)}
                        </ul>
                        <p data-rise className="mt-8"><Link to={page.price.guide.page} className={textLink}>{page.price.guide.label}</Link></p>
                    </div>
                </section>

                {/* Questions */}
                <section data-block aria-labelledby="faq-title" className={`${section} grid gap-8 lg:grid-cols-12`}>
                    <h2 id="faq-title" data-rise className={`${sectionTitle} lg:col-span-4`}>{t.faqs}</h2>
                    <dl className="lg:col-span-8">
                        {page.faqs.map((f) => (
                            <div key={f.question} data-rise className="border-b border-gold/15 py-6 first:pt-0 md:py-7">
                                <dt className="font-display text-[1.45rem] font-normal leading-[1.25] text-ivory md:text-[1.7rem]">{f.question}</dt>
                                <dd className="mt-2.5 text-base leading-[1.75] text-ivory-soft md:text-[1.0625rem]">{f.answer}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <EnquirySection key={page.slug} need={page.need} />

                {/* Related articles */}
                {reading.length > 0 && (
                    <section data-block aria-labelledby="reading-title" className={section}>
                        <h2 id="reading-title" data-rise className={sectionTitle}>{t.articles}</h2>
                        <ul className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-3">
                            {reading.map((a) => (
                                <li key={a.slug} data-rise>
                                    <Link to={paths.post(a.slug)} className="group block">
                                        <div className="relative aspect-[3/2] overflow-hidden">
                                            <ArticleCover article={a} index={articles.indexOf(a)} className="transition-transform duration-[1200ms] ease-cinema group-hover:scale-[1.04]" />
                                            <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/15 transition-[box-shadow] duration-700 group-hover:ring-gold/45" />
                                        </div>
                                        <p className="lux-label mt-6">{a.category}</p>
                                        <h3 className="mt-3 font-display text-[1.5rem] font-normal leading-[1.2] text-ivory transition-colors duration-500 group-hover:text-gold-light">{a.title}</h3>
                                        <p className="mt-3 text-[0.64rem] uppercase tracking-[0.24em] text-ivory-dim">{formatDate(a.date)} · {readTime(a)}</p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        {moreReading.length > 0 && (
                            <div data-rise className="mt-16 md:mt-20">
                                <h3 className="font-display text-[1.45rem] text-gold-light">{t.moreArticles}</h3>
                                <ul className="mt-5 grid border-t border-gold/25 md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
                                    {moreReading.map((a) => (
                                        <li key={a.slug} className="border-b border-gold/15">
                                            <Link to={paths.post(a.slug)} className="block h-full py-4 font-display text-[1.15rem] leading-[1.35] text-ivory transition-colors duration-500 hover:text-gold-light md:py-5">{a.title}</Link>
                                        </li>
                                    ))}
                                </ul>
                                <Link to={paths.blog} className={`mt-8 inline-block ${textLink}`}>{t.allArticles}</Link>
                            </div>
                        )}
                    </section>
                )}

                {/* Other services */}
                <nav data-block aria-labelledby="others-title" className="border-t border-gold/20 pt-14 pb-28 md:pb-40">
                    <h2 id="others-title" data-rise className={sectionTitle}>{t.others}</h2>
                    <ul className="mt-8 grid md:grid-cols-2 md:gap-x-12">
                        {servicePages.filter((p) => p.slug !== page.slug).map((o) => (
                            <li key={o.slug} data-rise className="border-b border-gold/15">
                                <Link to={paths.service(o.slug)} className="group flex h-full items-center justify-between gap-6 py-5">
                                    <span className="font-display text-[clamp(1.45rem,1rem+1.1vw,2.1rem)] font-normal leading-[1.15] text-ivory transition-colors duration-500 group-hover:text-gold-light">{o.name}</span>
                                    <Arrow className="h-5 w-5 shrink-0 text-gold transition-transform duration-500 ease-cinema group-hover:rotate-45" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </article>
    );
};

export default ServicePage;
