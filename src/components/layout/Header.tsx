import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../brand/Logo';
import { PhoneIcon } from '../ui/SocialIcons';
import { contact } from '../../content/contact';
import { isPlainClick } from '../../lib/enquirySource';
import { normalizePath, paths } from '../../lib/paths';
import { ScrollTrigger, scrollToSection, setScrollLocked } from '../../lib/smoothScroll';

interface HeaderProps {
    activeSection: string;
}

/** Every menu item is a page of its own */
const navLinks = [
    { id: 'home', name: 'Home', to: paths.home },
    { id: 'about', name: 'About', to: paths.about },
    { id: 'services', name: 'Services', to: paths.services },
    { id: 'work', name: 'Work', to: paths.work },
    { id: 'blog', name: 'Blog', to: paths.blog },
    { id: 'faq', name: 'FAQ', to: paths.faq },
    { id: 'contact', name: 'Contact', to: paths.contact },
];

/** Home page section on screen → menu item to light up */
const trackedSections: Record<string, string> = { home: 'home', about: 'about', services: 'services', portfolio: 'work', contact: 'contact' };
const quote = 'Get a quote';
const ease = [0.16, 1, 0.3, 1] as const;

const MotionLink = motion.create(Link);

/** Text that rolls up to a copy of itself on hover. */
const RollText: React.FC<{ children: string }> = ({ children }) => (
    <span className="relative inline-flex overflow-hidden align-top">
        <span className="block transition-transform duration-500 ease-cinema group-hover:-translate-y-full">{children}</span>
        <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-cinema group-hover:translate-y-0">
            {children}
        </span>
    </span>
);

const Arrow: React.FC<{ className?: string }> = ({ className = '' }) => (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={`h-3.5 w-3.5 ${className}`}>
        <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const progressRef = useRef<HTMLDivElement>(null);
    const location = useLocation();
    const isHomePage = location.pathname === '/';
    const [tracked, setTracked] = useState(activeSection);

    // On the home page, highlight the menu item for the section currently in the middle of the screen
    useEffect(() => {
        setTracked(activeSection);
        if (!isHomePage) return;
        const triggers = Object.entries(trackedSections).flatMap(([section, id]) => {
            const el = document.getElementById(section);
            if (!el) return [];
            return [ScrollTrigger.create({
                trigger: el,
                start: 'top 45%',
                end: 'bottom 45%',
                onToggle: (self) => setTracked((current) => (self.isActive ? id : current === id ? '' : current)),
            })];
        });
        return () => triggers.forEach((t) => t.kill());
    }, [isHomePage, activeSection]);

    // Solid background after scrolling, hide on scroll down / show on scroll up, reading progress line
    useEffect(() => {
        let lastY = window.scrollY;
        let frame = 0;
        const update = () => {
            frame = 0;
            const y = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            // On the home page the hero animation plays first: keep the header clear (no white strip)
            // and visible until it has finished
            const home = document.getElementById('home');
            const heroEnd = Math.max(home ? home.offsetTop + home.offsetHeight - window.innerHeight : 0, 0);
            setScrolled(y > heroEnd + 40);
            if (Math.abs(y - lastY) > 6) {
                setHidden(y > lastY && y > heroEnd + window.innerHeight * 0.6);
                lastY = y;
            }
            if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    useEffect(() => {
        setScrollLocked(isMenuOpen);
        return () => setScrollLocked(false);
    }, [isMenuOpen]);

    /** Following a menu link closes the menu. A link to the page already open goes back to its top. */
    const follow = (to: string, e: React.MouseEvent) => {
        if (!isPlainClick(e)) return;
        setIsMenuOpen(false);
        if (normalizePath(location.pathname) !== to) return;
        e.preventDefault();
        // If the menu is closing, wait a frame so scrolling is unlocked first
        requestAnimationFrame(() => scrollToSection('main'));
    };

    const solid = scrolled || isMenuOpen || !isHomePage;

    const skipToContent = (e: React.MouseEvent) => {
        e.preventDefault();
        const main = document.getElementById('main');
        if (!main) return;
        main.focus({ preventScroll: true });
        scrollToSection('main');
    };

    return (
        <>
            {/* Keyboard shortcut past the menu; only visible when focused with Tab */}
            <a
                href="#main"
                onClick={skipToContent}
                className="fixed left-4 top-4 z-[60] -translate-y-24 bg-gold px-5 py-3 text-sm font-medium text-noir transition-transform focus:translate-y-0"
            >
                Skip to content
            </a>
            <motion.header
                className="fixed inset-x-0 top-0 z-50"
                initial={false}
                animate={{ y: hidden && !isMenuOpen ? -100 : 0 }}
                transition={{ duration: 0.7, ease }}
            >
                <div
                    className={`transition-[background-color,backdrop-filter,border-color] duration-500 border-b ${
                        solid ? 'bg-noir/85 backdrop-blur-xl border-gold/15' : 'bg-transparent border-transparent'
                    }`}
                >
                    <div className="mx-auto flex h-16 md:h-20 max-w-[1600px] items-center justify-between px-5 md:px-10">
                        {/* The home-page hero fades this logo in as its big logo shrinks into it (--ck-header-logo) */}
                        <a href="/" aria-label="CK Studio home" data-header-logo className="block transition-opacity hover:opacity-80" style={{ opacity: 'var(--ck-header-logo, 1)' }}>
                            <Logo tone="lux" className="h-8 md:h-9" />
                        </a>

                        {/* Desktop navigation */}
                        <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
                            {navLinks.map((link) => {
                                const active = tracked === link.id;
                                return (
                                    <Link
                                        key={link.id}
                                        to={link.to}
                                        onClick={(e) => follow(link.to, e)}
                                        aria-current={active ? (isHomePage ? 'true' : 'page') : undefined}
                                        className={`group relative px-3.5 py-2 text-[0.68rem] font-medium uppercase tracking-[0.3em] transition-colors duration-300 ${
                                            active ? 'text-gold-light' : 'text-ivory/75 hover:text-gold-light'
                                        }`}
                                    >
                                        <RollText>{link.name}</RollText>
                                        {active && (
                                            <motion.span
                                                layoutId="nav-dot"
                                                className="absolute -bottom-0.5 left-1/2 h-[5px] w-[5px] -translate-x-1/2 rotate-45 bg-gold"
                                                transition={{ duration: 0.6, ease }}
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="flex items-center gap-2">
                            {/* Wide screens have room for the phone number; phones have it in the contact bar */}
                            <a href={`tel:${contact.phone.tel}`} className="mr-4 hidden items-center gap-2.5 whitespace-nowrap text-sm text-ivory/90 transition-colors duration-300 hover:text-gold-light xl:inline-flex">
                                <PhoneIcon aria-hidden="true" className="h-4 w-4 text-gold-light" />
                                {contact.phone.display}
                            </a>
                            <Link
                                to={paths.contact}
                                onClick={(e) => follow(paths.contact, e)}
                                className="group relative hidden md:inline-flex items-center gap-2.5 border border-gold/60 bg-noir/30 px-5 py-2.5 text-[0.66rem] font-medium uppercase tracking-[0.28em] text-gold-light transition-colors duration-500 ease-cinema hover:border-gold hover:bg-gold hover:text-noir"
                            >
                                <span className="relative"><RollText>{quote}</RollText></span>
                                <Arrow className="relative transition-transform duration-500 ease-cinema group-hover:rotate-45" />
                            </Link>

                            {/* Mobile / tablet menu toggle */}
                            <button
                                onClick={() => setIsMenuOpen((open) => !open)}
                                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                                aria-expanded={isMenuOpen}
                                className="lg:hidden inline-flex h-11 items-center gap-3 border border-gold/40 bg-noir/60 pl-4 pr-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-ivory"
                            >
                                {isMenuOpen ? 'Close' : 'Menu'}
                                <span className="relative block h-3 w-5">
                                    <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ease-cinema ${isMenuOpen ? 'top-1/2 rotate-45' : 'top-0.5'}`} />
                                    <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ease-cinema ${isMenuOpen ? 'top-1/2 -rotate-45' : 'bottom-0.5'}`} />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Reading progress */}
                <div ref={progressRef} aria-hidden="true" className="h-px origin-left scale-x-0 bg-gradient-to-r from-gold-deep via-gold-light to-gold" />
            </motion.header>

            {/* Mobile / tablet full-screen menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        key="menu"
                        initial={{ clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ clipPath: 'inset(0 0 0% 0)' }}
                        exit={{ clipPath: 'inset(0 0 100% 0)' }}
                        transition={{ duration: 0.8, ease }}
                        className="fixed inset-0 z-40 flex flex-col bg-noir px-5 pb-8 pt-24 md:px-10 lg:hidden"
                    >
                        {/* Deep red velvet light rising from the bottom of the menu */}
                        <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 90% 55% at 50% 110%, rgba(139,0,0,0.45), rgba(10,8,7,0) 70%)' }} />
                        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center">
                            {navLinks.map((link, index) => (
                                <div key={link.id} className="relative overflow-hidden border-b border-gold/15">
                                    <MotionLink
                                        to={link.to}
                                        onClick={(e: React.MouseEvent) => follow(link.to, e)}
                                        initial={{ y: '110%' }}
                                        animate={{ y: 0 }}
                                        exit={{ y: '110%' }}
                                        transition={{ duration: 0.8, ease, delay: 0.15 + index * 0.05 }}
                                        className={`flex w-full items-baseline gap-5 py-2.5 text-left font-display text-[clamp(2.4rem,9vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.01em] ${
                                            tracked === link.id ? 'italic text-gold-light' : 'text-ivory'
                                        }`}
                                    >
                                        <span className="font-body text-[0.66rem] font-medium not-italic tracking-[0.3em] text-gold/80">0{index + 1}</span>
                                        {link.name}
                                    </MotionLink>
                                </div>
                            ))}
                        </nav>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease, delay: 0.55 }}
                            className="relative flex flex-wrap items-center justify-between gap-4 pt-6"
                        >
                            <a href={`tel:${contact.phone.tel}`} className="text-sm tracking-[0.08em] text-ivory-soft">{contact.phone.international}</a>
                            <Link to={paths.contact} onClick={(e) => follow(paths.contact, e)} className="lux-btn px-6 py-3.5">
                                {quote} <Arrow />
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;
