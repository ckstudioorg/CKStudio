import React from 'react';
import EnquiryForm from './EnquiryForm';
import { contact, enquiry } from '../../content/contact';
import { PhoneIcon } from '../ui/SocialIcons';

/** The enquiry form on its lacquered panel with a fine inner gold frame. */
export const EnquiryCard: React.FC<{ need?: string }> = ({ need }) => (
    <div data-enquiry-card className="lux-panel relative p-6 sm:p-8 md:p-12">
        <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 md:inset-3 border border-gold/10" />
        <div className="relative">
            <EnquiryForm need={need} />
        </div>
    </div>
);

/**
 * "Get a quote" section near the end of a page: heading and phone number on the left, the form on the right.
 * `rule={false}` leaves out the gold line above it, where the page already ends with one.
 */
const EnquirySection: React.FC<{ need?: string; rule?: boolean }> = ({ need, rule = true }) => (
    <section id="enquiry" data-block aria-labelledby="enquiry-title" className={`scroll-mt-20 md:scroll-mt-24 ${rule ? 'border-t border-gold/20 ' : ''}pt-14 pb-20 md:pb-28 grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
            <h2 id="enquiry-title" data-rise className="font-display font-normal text-headline">
                {enquiry.quote.lead} <em className="lux-foil">{enquiry.quote.highlight}</em>
            </h2>
            <p data-rise className="mt-5 max-w-sm text-base md:text-lg leading-[1.8] text-ivory-soft">{enquiry.intro}</p>
            <p data-rise className="mt-7 text-ivory-soft">
                {enquiry.talk}
                <a href={`tel:${contact.phone.tel}`} className="mt-1.5 flex w-fit items-center gap-3 font-display text-2xl text-gold-light transition-colors duration-300 hover:text-ivory">
                    <PhoneIcon aria-hidden="true" className="h-5 w-5" />
                    {contact.phone.display}
                </a>
            </p>
        </div>
        <div data-rise className="lg:col-span-8">
            <EnquiryCard need={need} />
        </div>
    </section>
);

export default EnquirySection;
