import React, { useRef } from 'react';
import { usePageMotion } from '../lib/motion';
import { workPage as t } from '../content/mainPages';
import { partners, portfolio, watchable } from '../content/work';
import VideoCard from '../components/ui/VideoCard';
import NameList from '../components/ui/NameList';
import EnquirySection from '../components/contact/EnquiryPanel';
import { Breadcrumbs, PageGlow, PageHeading } from '../components/ui/PageHead';

/** /work/: every video in one place. A single link to send to a client. Words: content/mainPages.ts, projects: content/work.ts. */
const WorkPage: React.FC = () => {
    const root = useRef<HTMLDivElement>(null);
    usePageMotion(root);
    const more = portfolio.works.filter((w) => !w.youtubeId);

    return (
        <div ref={root} className="relative bg-noir text-ivory">
            <PageGlow />
            <header className="relative mx-auto max-w-[1600px] px-5 md:px-10 pt-10 md:pt-16 pb-12 md:pb-16">
                <Breadcrumbs trail={[{ name: t.crumb }]} />
                <PageHeading title={t.title} className="mt-8 md:mt-12 max-w-[15ch]" />
                <p data-intro className="mt-7 max-w-2xl text-[1.0625rem] leading-[1.75] text-ivory/90 md:text-[1.2rem]">{t.intro}</p>
            </header>

            <div className="relative mx-auto max-w-[1600px] px-5 md:px-10 pb-16 md:pb-24">
                {t.sections.map((section, s) => {
                    const videos = watchable.filter((w) => section.categories.includes(w.category));
                    // The first section opens with one large video, the rest stacked beside it
                    const lead = s === 0 && videos.length === 3;
                    return (
                        <section key={section.title} data-block aria-labelledby={`work-${s}`} className="border-t border-gold/20 pt-12 pb-20 md:pt-14 md:pb-28">
                            <div className="grid gap-x-10 gap-y-4 lg:grid-cols-12 lg:items-end">
                                <h2 id={`work-${s}`} data-rise className="font-display font-normal text-headline lg:col-span-7">{section.title}</h2>
                                <p data-rise className="max-w-xl leading-[1.75] text-ivory-soft lg:col-span-5 lg:justify-self-end">{section.text}</p>
                            </div>
                            <ul className={`mt-10 grid gap-x-6 gap-y-12 ${videos.length === 1 ? 'max-w-4xl' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
                                {videos.map((w, i) => (
                                    <li key={w.title} data-rise className={lead && i === 0 ? 'md:col-span-2 lg:row-span-2' : ''}>
                                        <VideoCard
                                            work={w}
                                            large={(lead && i === 0) || videos.length === 1}
                                            sizes={lead && i === 0 ? '(min-width: 1024px) 66vw, 100vw' : undefined}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                })}

                {more.length > 0 && (
                    <section data-block aria-labelledby="more-title" className="border-t border-gold/20 pt-12 pb-20 md:pt-14 md:pb-28 grid gap-6 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                            <h2 id="more-title" data-rise className="font-display font-normal text-headline">{t.more.title}</h2>
                            <p data-rise className="mt-4 max-w-xs leading-[1.75] text-ivory-soft">{t.more.text}</p>
                        </div>
                        <NameList names={more.map((w) => w.title)} className="lg:col-span-8" />
                    </section>
                )}

                <section data-block aria-labelledby="clients-title" className="border-t border-gold/20 pt-12 pb-20 md:pt-14 md:pb-28 grid gap-6 lg:grid-cols-12">
                    <h2 id="clients-title" data-rise className="font-display font-normal text-headline lg:col-span-4">{t.clients}</h2>
                    <NameList names={partners.names} className="lg:col-span-8" />
                </section>

                <EnquirySection />
            </div>
        </div>
    );
};

export default WorkPage;
