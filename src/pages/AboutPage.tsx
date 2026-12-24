import React, { useRef } from 'react';
import { usePageMotion } from '../lib/motion';
import { aboutPage as t } from '../content/mainPages';
import { about } from '../content/about';
import { contact } from '../content/contact';
import { partners } from '../content/work';
import NameList from '../components/ui/NameList';
import EnquirySection from '../components/contact/EnquiryPanel';
import { Breadcrumbs, PageGlow, PageHeading } from '../components/ui/PageHead';

/** /about/: who we are, with the facts set like a film's end credits. Words: content/about.ts and content/mainPages.ts. */
const AboutPage: React.FC = () => {
    const root = useRef<HTMLDivElement>(null);
    usePageMotion(root);
    const credits = [
        ...t.credits,
        { role: t.place, names: contact.address.lines },
        { role: t.hours, names: [contact.hoursText] },
    ];

    return (
        <div ref={root} className="relative bg-noir text-ivory">
            <PageGlow />
            <header className="relative mx-auto max-w-[1600px] px-5 md:px-10 pt-10 md:pt-16 pb-16 md:pb-24">
                <Breadcrumbs trail={[{ name: t.crumb }]} />
                <PageHeading title={t.title} className="mt-8 md:mt-12" />
                <div className="mt-8 md:mt-12 grid gap-x-10 gap-y-7 lg:grid-cols-12">
                    <p data-intro className="font-display text-[clamp(1.4rem,1rem+1.2vw,2.1rem)] leading-[1.4] text-ivory lg:col-span-7">{about.intro}</p>
                    <div data-intro className="space-y-5 leading-[1.8] text-ivory-soft lg:col-span-4 lg:col-start-9">
                        {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
                    </div>
                </div>
            </header>

            <div className="relative mx-auto max-w-[1600px] px-5 md:px-10 pb-16 md:pb-24">
                {/* The facts, rolled like end credits: roles on the left, names on the right */}
                <section data-block aria-labelledby="credits-title" className="border-t border-gold/20 py-16 md:py-28">
                    <h2 id="credits-title" data-rise className="text-center font-display font-normal text-headline">{t.creditsTitle}</h2>
                    <dl className="mt-12 md:mt-16 space-y-9 text-center md:space-y-7">
                        {credits.map((c) => (
                            <div key={c.role} data-rise className="gap-x-10 md:grid md:grid-cols-[2fr_3fr]">
                                <dt className="text-gold-light md:pt-[0.35rem] md:text-right">{c.role}</dt>
                                <dd className="mt-1.5 font-display text-[1.35rem] leading-[1.45] text-ivory md:mt-0 md:text-left md:text-[1.6rem]">
                                    {c.names.map((name) => <span key={name} className="block">{name}</span>)}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section data-block aria-labelledby="ai-title" className="border-t border-gold/20 pt-12 pb-20 md:pt-14 md:pb-28 grid gap-8 lg:grid-cols-12">
                    <h2 id="ai-title" data-rise className="font-display font-normal text-headline lg:col-span-4">{t.ai.title}</h2>
                    <ul className="space-y-5 text-[1.0625rem] leading-[1.75] text-ivory-soft md:text-lg lg:col-span-8">
                        {t.ai.points.map((p) => (
                            <li key={p} data-rise className="flex gap-4">
                                <span aria-hidden="true" className="mt-[0.7em] h-[6px] w-[6px] shrink-0 rotate-45 bg-gold/80" />
                                {p}
                            </li>
                        ))}
                    </ul>
                </section>

                <section data-block aria-labelledby="clients-title" className="border-t border-gold/20 pt-12 pb-20 md:pt-14 md:pb-28 grid gap-6 lg:grid-cols-12">
                    <h2 id="clients-title" data-rise className="font-display font-normal text-headline lg:col-span-4">{t.clients}</h2>
                    <NameList names={partners.names} className="lg:col-span-8" />
                </section>

                <EnquirySection />
            </div>
        </div>
    );
};

export default AboutPage;
