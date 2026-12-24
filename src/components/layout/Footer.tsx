import React, { useRef } from 'react';
import { SplitText } from 'gsap/SplitText';
import { Link } from 'react-router-dom';
import { gsap } from '../../lib/smoothScroll';
import { useGsap } from '../../lib/motion';
import { contact, footer, whatsappUrl } from '../../content/contact';
import { paths } from '../../lib/paths';
import { FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon } from '../ui/SocialIcons';

const socialIcons: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
    Facebook: FacebookIcon,
    X: TwitterIcon,
    YouTube: YoutubeIcon,
    Instagram: InstagramIcon,
};

const linkClass = 'group inline-flex items-center gap-2 text-ivory/80 transition-colors duration-300 hover:text-gold-light';
const headingClass = 'lux-label';

const Footer: React.FC = () => {
    const root = useRef<HTMLElement>(null);

    useGsap(() => {
        const q = gsap.utils.selector(root);
        // Giant wordmark letters rise up as the footer comes into view. Each letter gets its own
        // red lacquer or gold so the colour stays visible while the letters move.
        SplitText.create(q('[data-wordmark]')[0], {
            type: 'chars',
            mask: 'chars',
            aria: 'none', // the wordmark is decorative (hidden from screen readers)
            autoSplit: true,
            onSplit: (self) => {
                self.chars.forEach((char) => char.classList.add(char.closest('[data-ck]') ? 'lux-lacquer-text' : 'lux-foil-v'));
                return gsap.from(self.chars, {
                    yPercent: 100,
                    ease: 'none',
                    stagger: 0.06,
                    scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'bottom bottom', scrub: 0.8 },
                });
            },
        });
        gsap.from(q('[data-col]'), {
            y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.08,
            scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
        });
    }, root);

    return (
        <footer ref={root} className="relative overflow-hidden border-t border-gold/20 bg-noir text-ivory">
            {/* Faint red glow under the wordmark */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 45% at 50% 100%, rgba(139,0,0,0.22), rgba(10,8,7,0) 70%)' }} />

            <div className="relative mx-auto max-w-[1600px] px-5 md:px-10 pt-20 md:pt-28">
                <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-12 lg:gap-x-10">
                    {/* Brand */}
                    <div data-col className="col-span-2 md:col-span-3 lg:col-span-4">
                        <p className="max-w-xs text-base leading-[1.8] text-ivory-soft">{footer.blurb}</p>
                        <p className="lux-label mt-6 inline-flex items-center gap-2 border border-gold/30 px-3.5 py-1.5">
                            <span aria-hidden="true" className="text-gold-light">✦</span> {footer.badge}
                        </p>
                    </div>

                    {footer.columns.map((col) => (
                        <nav key={col.title} data-col aria-label={col.title} className="lg:col-span-2 lg:[&:nth-of-type(2)]:col-span-3">
                            <h2 className={headingClass}>{col.title}</h2>
                            <ul className="mt-5 space-y-3 text-[0.95rem]">
                                {col.links.map((link) => (
                                    <li key={link.name}>
                                        <Link to={link.page} className={linkClass}>{link.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    {/* The studio's name, address and phone on every page, the same everywhere (Google compares them) */}
                    <div data-col className="col-span-2 md:col-span-1 lg:col-span-3">
                        <h2 className={headingClass}>{footer.contact.title}</h2>
                        <ul className="mt-5 space-y-3 text-[0.95rem]">
                            <li><Link to={paths.contact} className={linkClass}>{footer.contact.quote}</Link></li>
                            <li><a href={`tel:${contact.phone.tel}`} className={linkClass}>{contact.phone.international}</a></li>
                            <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>{footer.contact.whatsapp}</a></li>
                            <li><a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>{contact.email}</a></li>
                            <li>
                                <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                    <address className="not-italic leading-[1.6]">{contact.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
                                </a>
                            </li>
                            <li className="text-ivory-dim">{contact.hoursText}</li>
                        </ul>
                        <ul className="mt-6 flex flex-wrap gap-2">
                            {contact.socials.map(({ name, url }) => {
                                const Icon = socialIcons[name];
                                return (
                                    <li key={name}>
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`CK Studio on ${name}`}
                                            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold-light transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-noir"
                                        >
                                            {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                {/* Popular guides: links to the most useful articles from every page */}
                <nav data-col aria-labelledby="footer-guides" className="mt-14 md:mt-16 flex flex-col gap-4 border-t border-gold/15 pt-8 md:flex-row md:items-baseline md:gap-10">
                    <h2 id="footer-guides" className={`${headingClass} shrink-0`}>{footer.guides.title}</h2>
                    <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem]">
                        {footer.guides.links.map((g) => (
                            <li key={g.page} className="flex items-center gap-3">
                                <span aria-hidden="true" className="h-[5px] w-[5px] shrink-0 rotate-45 bg-gold/70" />
                                <Link to={g.page} className={linkClass}>{g.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Giant wordmark: CK in red lacquer, STUDIO in gold */}
            <div aria-hidden="true" className="relative mt-16 md:mt-24 select-none px-3 md:px-6">
                <p data-wordmark className="whitespace-nowrap text-center font-display font-normal leading-[0.85] tracking-[-0.02em] text-[21.5vw]">
                    <span data-ck className="text-wine-bright">CK</span> <span className="text-gold">STUDIO</span>
                </p>
            </div>

            {/* Bottom bar */}
            <div className="relative mx-auto max-w-[1600px] px-5 md:px-10">
                <div className="flex flex-col gap-3 border-t border-gold/15 pt-6 pb-[calc(1.5rem+var(--ck-bar))] text-xs text-ivory-dim md:flex-row md:items-center md:justify-between">
                    <p suppressHydrationWarning>&copy; {new Date().getFullYear()} {footer.copyright}</p>
                    {/* Room on the right for the round WhatsApp button */}
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 md:pr-16">
                        <a href={contact.website.url} className="transition-colors hover:text-gold-light">{contact.website.label}</a>
                        {footer.legal.filter((l) => l.ready).map((l) => (
                            <Link key={l.name} to={l.page} className="transition-colors hover:text-gold-light">{l.name}</Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
