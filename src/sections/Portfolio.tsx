import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, scrollToSection } from '../lib/smoothScroll';
import { revealLines, riseIn, useGsap } from '../lib/motion';
import { paths } from '../lib/paths';
import { portfolio } from '../content/work';
import SectionLabel from '../components/ui/SectionLabel';
import VideoCard, { stillFor, videoRow } from '../components/ui/VideoCard';

const pad = (n: number) => String(n).padStart(2, '0');
const groupId = (group: string) => `work-${group.toLowerCase()}`;

const Portfolio: React.FC = () => {
    const root = useRef<HTMLElement>(null);

    useGsap(() => {
        const q = gsap.utils.selector(root);
        revealLines(q('[data-title]')[0]);
        riseIn(q('[data-intro]'), q('[data-intro]')[0]);
        q('[data-group]').forEach((group: Element) => {
            revealLines(group.querySelector('[data-group-title]')!);
            const cards = gsap.utils.toArray<HTMLElement>(group.querySelectorAll('[data-card]'));
            if (cards.length) riseIn(cards, group.querySelector('[data-grid]')!, { stagger: 0.1, start: 'top 85%' });
            // Thumbnails open like a curtain as they arrive
            cards.forEach((card) => {
                gsap.fromTo(card.querySelector('[data-thumb]'), { clipPath: 'inset(0% 0% 100% 0%)' }, {
                    clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut',
                    scrollTrigger: { trigger: card, start: 'top 90%', once: true },
                });
            });
        });
    }, root);

    return (
        <section ref={root} aria-labelledby="portfolio-title" className="relative bg-noir text-ivory py-28 md:py-44">
            {/* Fine gold line where the gallery begins */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            <div className="relative mx-auto max-w-[1600px] px-5 md:px-10">
                <div className="grid gap-8 md:grid-cols-12 md:items-end">
                    <div className="md:col-span-7">
                        <SectionLabel index="07">{portfolio.label}</SectionLabel>
                        <h2 id="portfolio-title" data-title className="mt-8 font-display font-normal text-[clamp(3.75rem,1rem+11vw,13rem)] leading-[0.92] tracking-[-0.025em]">
                            {portfolio.title.lead} <em className="lux-foil">{portfolio.title.highlight}</em>
                        </h2>
                    </div>
                    <div data-intro className="md:col-span-5 flex flex-col gap-7 md:items-end">
                        <p className="max-w-sm text-base md:text-lg leading-[1.8] text-ivory-soft md:text-right">{portfolio.intro}</p>
                        {/* Jump to a group */}
                        <nav aria-label="Portfolio categories" className="flex flex-wrap gap-2.5 md:justify-end">
                            {portfolio.groups.map((group) => (
                                <button
                                    key={group}
                                    type="button"
                                    onClick={() => scrollToSection(groupId(group))}
                                    className="inline-flex items-center gap-2.5 border border-gold/30 px-4 py-2.5 text-[0.66rem] font-medium uppercase tracking-[0.24em] text-ivory transition-colors duration-500 hover:border-gold hover:text-gold-light"
                                >
                                    {group}
                                    <span className="font-display text-sm normal-case italic tracking-normal lining-nums text-gold/80">{pad(portfolio.works.filter((w) => w.group === group).length)}</span>
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>

                <div className="mt-20 md:mt-28 space-y-28 md:space-y-36">
                    {portfolio.groups.map((group) => {
                        const items = portfolio.works.filter((w) => w.group === group);
                        const shown = items.filter(stillFor);
                        const named = items.filter((w) => !stillFor(w));
                        return (
                            <section key={group} id={groupId(group)} data-group aria-labelledby={`${groupId(group)}-title`} className="scroll-mt-28">
                                <div className="flex items-end justify-between gap-6 border-b border-gold/25 pb-5">
                                    <h3 id={`${groupId(group)}-title`} data-group-title className="font-display font-normal text-headline">{group}</h3>
                                    <span aria-hidden="true" className="pb-1 font-display text-lg md:text-2xl italic lining-nums text-gold-light/80">({pad(items.length)})</span>
                                </div>
                                {shown.length > 0 && (
                                    <div data-grid className={`mt-10 ${videoRow.list}`}>
                                        {shown.map((work) => <VideoCard key={work.title} work={work} heading="h4" sizes={videoRow.sizes} className={videoRow.item} />)}
                                    </div>
                                )}
                                {/* Projects without a picture or video yet: by name, no empty boxes */}
                                <div className="mt-12 flex flex-col gap-x-10 gap-y-2 md:flex-row md:items-baseline">
                                    {shown.length > 0 && named.length > 0 && <h4 className="shrink-0 text-ivory-dim">{portfolio.also}</h4>}
                                    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 font-display leading-[1.35] text-ivory ${shown.length > 0 ? 'text-[1.35rem] md:text-[1.6rem]' : 'text-[1.7rem] md:text-[2.4rem]'}`}>
                                        {named.map((work) => (
                                            <li key={work.title} className="flex items-center gap-4">
                                                {work.title}
                                                <span aria-hidden="true" className="h-[5px] w-[5px] shrink-0 rotate-45 bg-gold/70" />
                                            </li>
                                        ))}
                                        <li className="italic text-ivory-soft">{portfolio.more}</li>
                                    </ul>
                                </div>
                            </section>
                        );
                    })}
                </div>

                <Link to={paths.work} className="lux-btn-ghost mt-20 px-8 py-4 md:mt-28">{portfolio.all}</Link>
            </div>
        </section>
    );
};

export default Portfolio;
