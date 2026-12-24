import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ScrollTrigger, scrollToSection } from '../../lib/smoothScroll';
import { enquirySource, pageWhatsappUrl } from '../../lib/enquirySource';
import { contact, enquiry, whatsappUrl } from '../../content/contact';
import { WhatsAppIcon } from '../ui/SocialIcons';

type Status = 'idle' | 'sending' | 'sent' | 'failed';
type Field = 'name' | 'phone' | 'email';

const inputClass =
    'mt-2 block w-full rounded-none border-0 border-b border-gold/25 bg-transparent px-0 py-3 text-base md:text-lg text-ivory placeholder:text-ivory-dim/60 transition-colors duration-300 hover:border-gold/45 focus:border-gold focus:outline-none focus:ring-0';
const selectClass = `${inputClass} cursor-pointer [&>option]:bg-noir-2 [&>option]:text-ivory`;
const labelClass = 'block text-[0.66rem] md:text-[0.7rem] font-medium uppercase tracking-[0.26em] text-ivory-soft';
/** Error text: a lighter red that stays readable on black */
const errorClass = 'text-[#f0727a]';

/** What the visitor has filled in, named as it appears in the enquiry email */
function readAnswers(form: HTMLFormElement): Record<string, string> {
    const fd = new FormData(form);
    const text = (field: string) => String(fd.get(field) ?? '').trim();
    return {
        Name: text('name'),
        Phone: text('phone'),
        Email: text('email'),
        Company: text('company'),
        Services: fd.getAll('services').join(', '),
        Budget: text('budget'),
        Timeline: text('timeline'),
        Message: text('message'),
    };
}

/** Turns the answers into one readable block, leaving out empty ones (used for WhatsApp and the email fallback). */
const summarise = (answers: Record<string, string>) =>
    Object.entries(answers).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');

/** Shown in place of the form once the enquiry is on its way */
const Thanks: React.FC<{ name: string; onAgain: () => void }> = ({ name, onAgain }) => {
    // This is much shorter than the form, so bring it back into view
    useEffect(() => {
        ScrollTrigger.refresh();
        scrollToSection('enquiry');
    }, []);
    return (
        <div role="status" className="py-14 md:py-20 text-center">
            <p className="lux-label">{enquiry.thanks.label}</p>
            <p className="mt-6 font-display font-normal text-headline text-ivory">
                {enquiry.thanks.title}, <em className="lux-foil">{name.split(' ')[0]}</em>.
            </p>
            <p className="mx-auto mt-5 max-w-xl text-base md:text-lg leading-[1.8] text-ivory-soft">{enquiry.thanks.text}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
                <a href={whatsappUrl(`${enquiry.thanks.whatsappIntro}\nName: ${name}`)} target="_blank" rel="noopener noreferrer" className="lux-btn px-7 py-4">
                    <WhatsAppIcon aria-hidden="true" className="h-4 w-4" />
                    {enquiry.thanks.whatsapp}
                </a>
                <button type="button" onClick={onAgain} className="lux-btn-ghost px-7 py-4">{enquiry.thanks.again}</button>
            </div>
        </div>
    );
};

/**
 * Project enquiry form. Sends the answers to Web3Forms, which emails them to CK Studio.
 * No server needed, so it works on GitHub Pages. Wording and choices live in content/contact.ts (`enquiry`).
 * Only a name and phone number are required; the less important questions wait behind "Add budget, deadline or email".
 * `need` ticks one of the services in advance (each service page passes its own).
 */
const EnquiryForm: React.FC<{ need?: string }> = ({ need }) => {
    const id = useId();
    const form = useRef<HTMLFormElement>(null);
    const more = useRef<HTMLDetailsElement>(null);
    const [status, setStatus] = useState<Status>('idle');
    const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
    const [sentName, setSentName] = useState('');

    const clearError = (field: Field) => setErrors((e) => (e[field] ? { ...e, [field]: undefined } : e));

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formEl = event.currentTarget;
        if (new FormData(formEl).get('botcheck')) return; // a bot filled the hidden field

        const answers = readAnswers(formEl);
        const found: Partial<Record<Field, string>> = {};
        if (!answers.Name) found.name = enquiry.errors.name;
        if (answers.Phone.replace(/\D/g, '').length < 10) found.phone = enquiry.errors.phone;
        if (answers.Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.Email)) found.email = enquiry.errors.email;
        setErrors(found);
        const first = Object.keys(found)[0];
        if (first) {
            // The email field sits in the closed part of the form: open it so the message can be seen
            if (found.email && more.current) more.current.open = true;
            formEl.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
            return;
        }

        const details = { ...answers, ...enquirySource() };

        // No access key yet: open the visitor's email app with everything filled in
        if (!enquiry.accessKey) {
            window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(enquiry.subject)}&body=${encodeURIComponent(summarise(details))}`;
            return;
        }

        setStatus('sending');
        try {
            const response = await fetch(enquiry.endpoint, {
                method: 'POST',
                // On a weak connection, stop waiting after 20 seconds and offer WhatsApp instead (older browsers can't: they wait)
                signal: AbortSignal.timeout?.(20_000),
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: enquiry.accessKey,
                    subject: `${enquiry.subject}: ${answers.Name}`,
                    from_name: 'CK Studio website',
                    ...(answers.Email ? { email: answers.Email, replyto: answers.Email } : {}),
                    ...details,
                }),
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || !result.success) throw new Error(result.message || 'Send failed');
            setSentName(answers.Name);
            setStatus('sent');
            formEl.reset();
        } catch {
            setStatus('failed');
        }
        requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    /** "Send on WhatsApp": the same answers as a WhatsApp message. Choices left as they were are not mentioned. */
    const fillWhatsapp = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (!form.current) return;
        const answers = readAnswers(form.current);
        if (answers.Budget === enquiry.budgets[0]) answers.Budget = '';
        if (answers.Timeline === enquiry.timelines[0]) answers.Timeline = '';
        const text = summarise(answers);
        e.currentTarget.href = text ? whatsappUrl(`${enquiry.whatsappIntro}\n${text}`) : pageWhatsappUrl();
    };

    const err = (field: Field) =>
        errors[field] ? <p id={`${id}-${field}-err`} className={`mt-2 text-sm ${errorClass}`}>{errors[field]}</p> : null;
    const described = (field: Field) => (errors[field] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${field}-err` } : {});

    return (
        <AnimatePresence mode="wait" initial={false}>
            {status === 'sent' ? (
                <motion.div
                    key="thanks"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <Thanks name={sentName} onAgain={() => { setStatus('idle'); requestAnimationFrame(() => ScrollTrigger.refresh()); }} />
                </motion.div>
            ) : (
                <motion.form
                    key="form"
                    ref={form}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    onSubmit={onSubmit}
                    noValidate
                    aria-label={enquiry.label}
                    className="lux-form"
                >
                    {/* Hidden from people; bots that fill it in are ignored */}
                    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                    <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
                        <div>
                            <label htmlFor={`${id}-name`} className={labelClass}>Your name <span className="text-gold">*</span></label>
                            <input id={`${id}-name`} name="name" autoComplete="name" required placeholder="Ravi Kumar" className={inputClass} onInput={() => clearError('name')} {...described('name')} />
                            {err('name')}
                        </div>
                        <div>
                            <label htmlFor={`${id}-phone`} className={labelClass}>Phone / WhatsApp <span className="text-gold">*</span></label>
                            <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required placeholder="+91 98765 43210" className={inputClass} onInput={() => clearError('phone')} {...described('phone')} />
                            {err('phone')}
                        </div>
                    </div>

                    <fieldset className="mt-9">
                        <legend className={labelClass}>What do you need?</legend>
                        <div className="mt-4 flex flex-wrap gap-2 md:gap-2.5">
                            {enquiry.services.map((service) => (
                                <label key={service} className="cursor-pointer">
                                    <input type="checkbox" name="services" value={service} defaultChecked={service === need} className="peer sr-only" />
                                    <span className="inline-flex border border-gold/25 px-4 py-2.5 text-sm font-medium text-ivory/85 transition-colors duration-300 hover:border-gold/60 hover:text-ivory peer-checked:border-gold peer-checked:bg-gold peer-checked:text-noir peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                                        {service}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <div className="mt-9">
                        <label htmlFor={`${id}-message`} className={labelClass}>Tell us more</label>
                        <textarea id={`${id}-message`} name="message" rows={3} placeholder="A 30-second ad for our new product launch…" className={`${inputClass} resize-y`} />
                    </div>

                    <details ref={more} onToggle={() => ScrollTrigger.refresh()} className="group mt-8">
                        <summary className="inline-flex cursor-pointer list-none items-center gap-3 py-1 text-sm font-medium text-gold-light [&::-webkit-details-marker]:hidden">
                            <span aria-hidden="true" className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/50">
                                <span className="absolute h-px w-2.5 bg-current" />
                                <span className="absolute h-2.5 w-px bg-current transition-transform duration-500 ease-cinema group-open:scale-y-0" />
                            </span>
                            {enquiry.more}
                        </summary>
                        <div className="mt-7 grid gap-x-10 gap-y-8 md:grid-cols-2">
                            <div>
                                <label htmlFor={`${id}-budget`} className={labelClass}>Budget</label>
                                <select id={`${id}-budget`} name="budget" className={selectClass}>
                                    {enquiry.budgets.map((b) => <option key={b}>{b}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor={`${id}-timeline`} className={labelClass}>When do you need it?</label>
                                <select id={`${id}-timeline`} name="timeline" className={selectClass}>
                                    {enquiry.timelines.map((t) => <option key={t}>{t}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor={`${id}-email`} className={labelClass}>Email</label>
                                <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="ravi@brand.com" className={inputClass} onInput={() => clearError('email')} {...described('email')} />
                                {err('email')}
                            </div>
                            <div>
                                <label htmlFor={`${id}-company`} className={labelClass}>Company / brand</label>
                                <input id={`${id}-company`} name="company" autoComplete="organization" className={inputClass} />
                            </div>
                        </div>
                    </details>

                    {status === 'failed' && <p role="alert" className={`mt-8 text-sm md:text-base ${errorClass}`}>{enquiry.errors.failed}</p>}

                    <div className="mt-9 flex flex-wrap gap-3">
                        <button type="submit" disabled={status === 'sending'} className="lux-btn flex-1 whitespace-nowrap px-4 py-[1.15rem] disabled:cursor-wait disabled:opacity-70 sm:flex-none sm:px-9">
                            {status === 'sending' ? enquiry.sending : enquiry.send}
                        </button>
                        <a href={whatsappUrl()} onClick={fillWhatsapp} target="_blank" rel="noopener noreferrer" className="lux-btn-ghost flex-1 whitespace-nowrap px-4 py-[1.15rem] sm:flex-none sm:px-7">
                            <WhatsAppIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
                            {enquiry.whatsapp}
                        </a>
                    </div>
                    <p className="mt-6 text-xs leading-relaxed text-ivory-dim">
                        {enquiry.privacy}{' '}
                        <Link to="/privacy/" className="text-gold-light underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold">Privacy Policy</Link>.
                    </p>
                </motion.form>
            )}
        </AnimatePresence>
    );
};

export default EnquiryForm;
