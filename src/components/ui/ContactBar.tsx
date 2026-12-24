import React from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { contact, contactBar, whatsappUrl } from '../../content/contact';
import { isPlainClick, pageWhatsappUrl } from '../../lib/enquirySource';
import { paths } from '../../lib/paths';
import { scrollToSection } from '../../lib/smoothScroll';
import { PhoneIcon, WhatsAppIcon } from './SocialIcons';

const item = 'flex h-[3.75rem] items-center justify-center gap-2 text-[0.82rem] font-medium text-ivory';

/** The link is right even before the site's code runs; a tap then adds the page the visitor is looking at. */
const whatsappLink = {
    href: whatsappUrl(),
    target: '_blank',
    rel: 'noopener noreferrer',
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.href = pageWhatsappUrl(); },
};

/**
 * The way to reach the studio from every page: a bar with Call, WhatsApp and Get a quote on phones, a round
 * WhatsApp button on larger screens (which have the phone number and Get a quote in the header).
 * The bar steps aside while someone is typing in the enquiry form, so it doesn't sit on top of the keyboard
 * (see `data-contact-bar` in foundation.css).
 */
const ContactBar: React.FC = () => {
    const { pathname } = useLocation();
    const telugu = /^\/te(\/|$)/.test(pathname);
    const t = telugu ? contactBar.te : contactBar.en;

    // Pages with their own form scroll to it. The home page's form is a long way down, so it uses the Contact page.
    const toForm = (e: React.MouseEvent) => {
        if (pathname === paths.home || !isPlainClick(e) || !document.getElementById('enquiry')) return;
        e.preventDefault();
        scrollToSection('enquiry');
    };

    return (
        <>
            <nav
                data-contact-bar
                aria-label={t.label}
                lang={telugu ? 'te' : undefined}
                className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_1fr_1.25fr] border-t border-gold/30 bg-noir/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-[translate,visibility] duration-500 ease-cinema md:hidden"
            >
                <a href={`tel:${contact.phone.tel}`} className={item}>
                    <PhoneIcon aria-hidden="true" className="h-[1.15rem] w-[1.15rem] text-gold-light" />
                    {t.call}
                </a>
                <a {...whatsappLink} className={`${item} border-l border-gold/20`}>
                    <WhatsAppIcon aria-hidden="true" className="h-[1.15rem] w-[1.15rem] text-gold-light" />
                    {t.whatsapp}
                </a>
                <Link to={paths.contact} onClick={toForm} className={`${item} bg-[linear-gradient(180deg,#a3121b_0%,#8b0000_48%,#5c0303_100%)]`}>
                    {t.quote}
                </Link>
            </nav>

            <motion.a
                {...whatsappLink}
                aria-label="Chat with CK Studio on WhatsApp"
                className="group fixed bottom-8 right-8 z-[999] hidden h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-noir/90 text-gold-light shadow-[0_12px_32px_-12px_rgba(0,0,0,0.9)] backdrop-blur-md transition-[border-color,color] duration-500 hover:border-gold-light hover:text-ivory md:flex"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <span aria-hidden="true" className="pointer-events-none absolute right-full mr-4 whitespace-nowrap border border-gold/40 bg-noir/95 px-4 py-2 text-sm text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {contactBar.en.chat}
                </span>
                <WhatsAppIcon aria-hidden="true" className="h-[1.6rem] w-[1.6rem]" />
            </motion.a>
        </>
    );
};

export default ContactBar;
