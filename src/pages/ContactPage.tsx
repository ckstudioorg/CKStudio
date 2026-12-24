import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageMotion } from '../lib/motion';
import { contactPage as t } from '../content/mainPages';
import { contact, mailtoUrl, whatsappUrl } from '../content/contact';
import { faqs } from '../content/faq';
import { EnquiryCard } from '../components/contact/EnquiryPanel';
import { Breadcrumbs, PageGlow, PageHeading } from '../components/ui/PageHead';

const link = 'text-ivory transition-colors duration-300 hover:text-gold-light';

/** /contact/: the enquiry form first, then every other way to reach the studio. Words: content/mainPages.ts and content/contact.ts. */
const ContactPage: React.FC = () => {
    const root = useRef<HTMLDivElement>(null);
    usePageMotion(root);

    // An article or guide that leads here says what its reader probably needs; tick it once the page is running
    const { state } = useLocation();
    const [need, setNeed] = useState<string>();
    useEffect(() => setNeed((state as { need?: string } | null)?.need), [state]);

    const direct = [
        { label: t.direct.whatsapp, value: contact.phone.display, href: whatsappUrl(), external: true },
        { label: t.direct.call, value: contact.phone.display, href: `tel:${contact.phone.tel}` },
        { label: t.direct.email, value: contact.email, href: mailtoUrl() },
    ];
    const answers = t.faqs.map((question) => faqs.find((f) => f.question === question)).filter((f) => !!f);

    return (
        <div ref={root} className="relative bg-noir text-ivory">
            <PageGlow />
            <div className="relative mx-auto max-w-[1600px] px-5 md:px-10 pt-10 md:pt-16 pb-16 md:pb-24">
                <Breadcrumbs trail={[{ name: t.crumb }]} />

                <div className="mt-8 md:mt-12 grid gap-x-12 gap-y-9 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
                    <header className="lg:col-span-5">
                        <PageHeading title={t.title} className="lg:text-[clamp(2.6rem,1rem+3.8vw,5rem)]" />
                        <p data-intro className="mt-5 max-w-md text-[1.0625rem] leading-[1.75] text-ivory/90 md:mt-7 md:text-lg">{t.intro}</p>
                    </header>

                    <div id="enquiry" data-intro className="scroll-mt-20 md:scroll-mt-24 lg:col-span-7 lg:row-span-2">
                        <EnquiryCard key={need ?? ''} need={need} />
                    </div>

                    {/* Phone, WhatsApp, email and the studio itself */}
                    <section aria-labelledby="direct-title" className="mt-8 lg:col-span-5 lg:mt-4">
                        <h2 id="direct-title" className="font-display text-[1.7rem] font-normal text-gold-light">{t.direct.title}</h2>
                        <dl className="mt-4 border-t border-gold/20">
                            {direct.map((d) => (
                                <div key={d.label} className="grid grid-cols-[5.5rem_1fr] items-baseline sm:grid-cols-[6.5rem_1fr] border-b border-gold/15 py-4">
                                    <dt className="text-sm text-ivory-dim">{d.label}</dt>
                                    <dd className="font-display text-[clamp(1.1rem,5.4vw,1.3rem)] md:text-[1.45rem]">
                                        <a href={d.href} {...(d.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={link}>{d.value}</a>
                                    </dd>
                                </div>
                            ))}
                            <div className="grid grid-cols-[5.5rem_1fr] items-baseline sm:grid-cols-[6.5rem_1fr] border-b border-gold/15 py-4">
                                <dt className="text-sm text-ivory-dim">{t.direct.studio}</dt>
                                <dd className="leading-[1.7] text-ivory/90">
                                    <address className="not-italic">{contact.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
                                    <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block py-1 text-sm text-gold-light underline decoration-gold/35 underline-offset-[6px] transition-colors hover:decoration-gold">{t.direct.directions}</a>
                                </dd>
                            </div>
                            <div className="grid grid-cols-[5.5rem_1fr] items-baseline sm:grid-cols-[6.5rem_1fr] border-b border-gold/15 py-4">
                                <dt className="text-sm text-ivory-dim">{t.direct.hours}</dt>
                                <dd className="text-ivory/90">{contact.hoursText}</dd>
                            </div>
                        </dl>
                    </section>
                </div>

                <section data-block aria-labelledby="next-title" className="mt-20 md:mt-28 border-t border-gold/20 pt-12 pb-20 md:pt-14 md:pb-28">
                    <h2 id="next-title" data-rise className="font-display font-normal text-headline">{t.next.title}</h2>
                    <ol className="mt-9 grid gap-9 md:grid-cols-3 md:gap-10">
                        {t.next.steps.map((step, i) => (
                            <li key={step.title} data-rise className="border-t border-gold/25 pt-5">
                                <span aria-hidden="true" className="font-display text-[2rem] italic leading-none text-gold-light">{i + 1}</span>
                                <h3 className="mt-3 font-display text-[1.6rem] font-normal leading-[1.2] text-ivory">{step.title}</h3>
                                <p className="mt-2 max-w-sm leading-[1.75] text-ivory-soft">{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section data-block aria-labelledby="faq-title" className="border-t border-gold/20 pt-12 md:pt-14 grid gap-8 lg:grid-cols-12">
                    <h2 id="faq-title" data-rise className="font-display font-normal text-headline lg:col-span-4">{t.faqTitle}</h2>
                    <dl className="lg:col-span-8">
                        {answers.map((f) => (
                            <div key={f.question} data-rise className="border-b border-gold/15 py-6 first:pt-0 md:py-7">
                                <dt className="font-display text-[1.45rem] font-normal leading-[1.25] text-ivory md:text-[1.7rem]">{f.question}</dt>
                                <dd className="mt-2.5 leading-[1.75] text-ivory-soft md:text-[1.0625rem]">{f.answer}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            </div>
        </div>
    );
};

export default ContactPage;
