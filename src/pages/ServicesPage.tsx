import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePageMotion } from '../lib/motion';
import { paths } from '../lib/paths';
import { servicesPage as t } from '../content/mainPages';
import { servicePages } from '../content/servicePages';
import EnquirySection from '../components/contact/EnquiryPanel';
import { Arrow, Breadcrumbs, PageGlow, PageHeading } from '../components/ui/PageHead';

/** /services/: all services on one page, each leading to its own. Words: content/mainPages.ts and content/servicePages.ts. */
const ServicesPage: React.FC = () => {
    const root = useRef<HTMLDivElement>(null);
    usePageMotion(root);

    return (
        <div ref={root} className="relative bg-noir text-ivory">
            <PageGlow />
            <header className="relative mx-auto max-w-[1600px] px-5 md:px-10 pt-10 md:pt-16 pb-12 md:pb-16">
                <Breadcrumbs trail={[{ name: t.crumb }]} />
                <PageHeading title={t.title} className="mt-8 md:mt-12 max-w-[17ch]" />
                <p data-intro className="mt-7 max-w-2xl text-[1.0625rem] leading-[1.75] text-ivory/90 md:text-[1.2rem]">{t.intro}</p>
            </header>

            <div className="relative mx-auto max-w-[1600px] px-5 md:px-10 pb-16 md:pb-24">
                <ul className="border-t border-gold/30">
                    {servicePages.map((s) => (
                        <li key={s.slug} data-block className="border-b border-gold/15">
                            <Link to={paths.service(s.slug)} className="group grid gap-x-10 gap-y-3 py-8 md:py-10 lg:grid-cols-12">
                                <h2 data-rise className="font-display text-[clamp(1.8rem,1rem+2.2vw,3.2rem)] font-normal leading-[1.1] text-ivory transition-colors duration-500 group-hover:text-gold-light lg:col-span-5">{s.name}</h2>
                                <div data-rise className="lg:col-span-6">
                                    <p className="text-[1.0625rem] leading-[1.7] text-ivory/90">{s.summary}</p>
                                    <p className="mt-2 text-[0.95rem] leading-[1.7] text-ivory-dim">{s.offerings.map((o) => o.title).join(', ')}</p>
                                </div>
                                <Arrow className="mt-2 hidden h-6 w-6 justify-self-end text-gold transition-transform duration-500 ease-cinema group-hover:rotate-45 lg:block" />
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="mt-10 md:mt-14"><EnquirySection rule={false} /></div>
            </div>
        </div>
    );
};

export default ServicesPage;
