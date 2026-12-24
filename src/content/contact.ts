/**
 * The ONE place for CK Studio's contact details, plus Testimonials, Contact, CTA and Footer wording.
 * Change a phone number or link here and it updates everywhere on the site.
 */

export const contact = {
    phone: { display: '9700 970 762', international: '+91 9700 970 762', tel: '+919700970762' },
    email: 'ckstudio.org@gmail.com',
    emailSubject: 'Inquiry from CK Studio Website',
    address: {
        lines: ['CK STUDIO, 11-008 N/R, Gajularamaram,', 'IDA Jeedimetla, Hyderabad.'],
        // Structured version for search engines
        street: '11-008 N/R, Gajularamaram, IDA Jeedimetla',
        city: 'Hyderabad',
        region: 'Telangana',
        postalCode: '500055',
        country: 'IN',
    },
    hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    /** The same hours in words */
    hoursText: 'Monday to Saturday, 9 am to 6 pm',
    mapsUrl: 'https://maps.google.com/?q=CK+Studio+11-008+N%2FR+Gajularamaram+IDA+Jeedimetla+Hyderabad',
    whatsapp: { number: '919700970762', message: 'Hi CK Studio! I found your website and want to discuss a project.' },
    website: { label: 'www.ckstudio.org', url: 'https://ckstudio.org' },
    socials: [
        { name: 'Facebook', url: 'https://www.facebook.com/CKStudioFilms/' },
        { name: 'X', url: 'https://x.com/CKStudioFilms' },
        { name: 'YouTube', url: 'https://www.youtube.com/@CKStudioFilms' },
        { name: 'Instagram', url: 'https://www.instagram.com/ckstudiofilms/' },
    ],
};

export const whatsappUrl = (message = contact.whatsapp.message) =>
    `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;
export const mailtoUrl = () => `mailto:${contact.email}?subject=${encodeURIComponent(contact.emailSubject)}`;

export interface Testimonial {
    quote: string;
    name: string;
    role: string;
    company: string;
}

export const testimonials = {
    label: 'Testimonials',
    title: { lead: 'Client', highlight: 'Stories' },
    /**
     * Only add quotes the client has approved in writing. Drafts to send for approval: docs/TESTIMONIAL_DRAFTS.md
     * While this list is empty, the section shows a slider of real work instead.
     */
    approved: [] as Testimonial[],
    fallbackIntro: 'A few of the stories we have helped tell.',
};

export const getInTouch = {
    label: 'Get In Touch',
    title: { lead: 'Reach', highlight: 'Us At' },
    intro: "Let's create something extraordinary together with AI.",
    /** The WhatsApp row between Phone and Email */
    whatsapp: 'Message us',
    connect: { title: 'Connect With Us', text: 'Follow our AI filmmaking journey' },
};

/** The bar at the bottom of phone screens (and the round WhatsApp button on larger screens) */
export const contactBar = {
    en: { label: 'Contact CK Studio', call: 'Call', whatsapp: 'WhatsApp', quote: 'Get a quote', chat: 'Chat on WhatsApp' },
    te: { label: 'CK Studio ను సంప్రదించండి', call: 'కాల్', whatsapp: 'WhatsApp', quote: 'కోట్ అడగండి' },
};

/**
 * Project enquiry form (home page, Contact page and every service page). Enquiries are delivered by Web3Forms
 * (free, 250/month) to the email address the access key was created with.
 * Paste the access key from web3forms.com below. It is safe to keep it public; it only lets people send you enquiries.
 * While it is empty, pressing Send opens the visitor's email app with their details filled in instead.
 * Each email also says which page it was sent from and which website the visitor came from (lib/enquirySource.ts).
 */
export const enquiry = {
    accessKey: '9c8e3c30-9d5e-486e-bb6b-814566e3401e',
    endpoint: 'https://api.web3forms.com/submit',
    subject: 'New project enquiry from the CK Studio website',
    label: 'Project Enquiry',
    title: { lead: 'Tell us about your', highlight: 'project' },
    intro: 'Share a few details and we will call you back within one working day.',
    /** What the visitor needs. Each service page ticks its own one (`need` in content/servicePages.ts). */
    services: ['Ad film', 'AI ad film', 'Corporate film', 'Movie post-production', 'Lyrical video', 'VFX & CG', 'Design', 'Social media / website'],
    budgets: ['Not sure yet', 'Under ₹1 lakh', '₹1–5 lakh', '₹5–20 lakh', '₹20 lakh+'],
    timelines: ['Flexible', 'Within 2 weeks', 'Within a month', '1–3 months'],
    more: 'Add budget, deadline or email (optional)',
    /** Heading of the form on pages other than the home page */
    quote: { lead: 'Get a', highlight: 'quote' },
    /** Beside the form, for people who would rather speak to someone */
    talk: 'Prefer to talk?',
    send: 'Send enquiry',
    sending: 'Sending…',
    whatsapp: 'Send on WhatsApp',
    /** First line of that WhatsApp message; what the visitor typed follows it */
    whatsappIntro: 'Hi CK Studio! I would like a quote.',
    privacy: 'We use your details only to reply to your enquiry. See our',
    thanks: {
        label: 'Enquiry sent',
        title: 'Thank you',
        text: 'We have your project details and will get back to you within one working day.',
        whatsapp: 'Continue on WhatsApp',
        /** The WhatsApp message behind that button; the visitor's name follows, so you can match it with the enquiry */
        whatsappIntro: 'Hi CK Studio! I have just sent an enquiry on your website.',
        again: 'Send another enquiry',
    },
    errors: {
        name: 'Enter your name',
        phone: 'Enter a phone number we can call',
        email: 'Check your email address',
        failed: "Your enquiry couldn't be sent. Send the same details on WhatsApp, or try again.",
    },
};

export const cta = {
    badge: 'AI-Powered Production',
    title: { lead: 'Ready to Create Your', highlight: 'AI-Powered Ad Film?' },
    text: "Transform your brand's story with the power of artificial intelligence and cinematic excellence. Let's build something extraordinary together.",
    primary: 'Get a Quote',
    secondary: 'WhatsApp Us',
    trust: ['Free Consultation', 'No Hidden Charges', 'Fast Turnaround'],
};

export const footer = {
    blurb: 'A pre- and post-production studio in Hyderabad for ad films, movie works, design, social media and VFX — with AI built into every stage.',
    badge: 'Powered by AI',
    columns: [
        {
            title: 'Company',
            links: [
                { name: 'About Us', page: '/about/' },
                { name: 'Our Work', page: '/work/' },
                { name: 'Blog', page: '/blog/' },
                { name: 'FAQ', page: '/faq/' },
                { name: 'Glossary', page: '/glossary/' },
                { name: 'Free Tools', page: '/tools/' },
                { name: 'Careers', page: '/contact/' },
                { name: 'తెలుగు', page: '/te/' },
            ],
        },
        {
            title: 'Services',
            links: [
                { name: 'Ad Films & Commercials', page: '/services/ad-films-and-commercials/' },
                { name: 'AI Ad Films', page: '/services/ai-ad-films/' },
                { name: 'Corporate & Industrial Films', page: '/services/corporate-and-industrial-films/' },
                { name: 'Movie Post-Production', page: '/services/movie-post-production/' },
                { name: 'Lyrical & Music Videos', page: '/services/lyrical-videos/' },
                { name: 'VFX & CG Works', page: '/services/vfx-and-cg/' },
                { name: 'Design & Branding', page: '/services/design-and-branding/' },
                { name: 'Social Media & Web', page: '/services/social-media-and-web-design/' },
            ],
        },
    ] as { title: string; links: { name: string; page: string }[] }[],
    /** Third column: phone, WhatsApp, email, address and hours come from the contact details at the top of this file */
    contact: { title: 'Contact', quote: 'Get a Quote', whatsapp: 'WhatsApp' },
    /** The most useful guides, linked from every page (helps them rank) */
    guides: {
        title: 'Popular guides',
        links: [
            { name: 'What does an ad film cost?', page: '/blog/ad-film-cost-in-india/' },
            { name: 'Choosing an ad film company', page: '/blog/how-to-choose-an-ad-film-production-company-hyderabad/' },
            { name: 'AI ad films explained', page: '/blog/ai-ad-films-what-ai-can-and-cannot-do/' },
            { name: 'What is post-production?', page: '/blog/what-is-post-production/' },
        ],
    },
    /** Wording for these pages lives in content/legal.ts. `ready: false` hides a link. */
    legal: [
        { name: 'Privacy Policy', page: '/privacy/', ready: true },
        { name: 'Terms of Service', page: '/terms/', ready: true },
    ],
    copyright: 'CK Studio. All Rights Reserved.',
};
