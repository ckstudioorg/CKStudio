/**
 * Words for the main pages that stand on their own: About (/about/), Services (/services/), Work (/work/)
 * and Contact (/contact/). The home page has its own words in hero.ts, about.ts, services.ts and work.ts.
 * Only write what is true: no invented clients, prices, timelines or numbers.
 */

export interface PageTitle {
    lead: string;
    highlight: string;
    /** Never break the highlighted words over two lines, e.g. the studio's name */
    together?: boolean;
}

export const contactPage = {
    crumb: 'Contact',
    title: { lead: 'Get a quote from', highlight: 'CK Studio', together: true } as PageTitle,
    intro: 'Tell us what you want to make. We call you back within one working day, and the first consultation is free.',
    direct: {
        title: 'Or reach us directly',
        whatsapp: 'WhatsApp',
        call: 'Call',
        email: 'Email',
        studio: 'Studio',
        directions: 'Get directions',
        hours: 'Open',
    },
    next: {
        title: 'What happens next',
        steps: [
            { title: 'We call you', text: 'Within one working day, to understand the idea, the deadline and the budget.' },
            { title: 'We suggest a route', text: 'AI, a live shoot or a mix of both, whichever suits what you want to make.' },
            { title: 'You get it in writing', text: 'The scope, price and timeline, with no hidden charges. Nothing starts until you agree.' },
        ],
    },
    faqTitle: 'Asked before most projects',
    /** Which questions from content/faq.ts to repeat here (exact wording of the question) */
    faqs: ['How much does an ad film cost?', 'What is the typical timeline for an AI-powered ad film?', 'Do you work with clients outside Hyderabad?', 'Which languages do you work in?'],
};

export const workPage = {
    crumb: 'Work',
    title: { lead: 'Films, ads and songs', highlight: 'we have worked on' } as PageTitle,
    intro: 'Press play to watch here. Every video is on YouTube, on our own channel or the music label’s.',
    /** Sections of playable videos: `categories` are the categories used in content/work.ts */
    sections: [
        {
            title: 'Ad films and brand songs',
            text: 'Made for Gangothri Fertilizers, in Telugu, for farmers in Telangana and Andhra Pradesh.',
            categories: ['Ad Film', 'Brand Song'],
        },
        {
            title: 'Lyrical videos',
            text: 'Songs released by Aditya Music, Saregama Telugu and Janatha Talkies. Together these five have been watched more than 10 million times on YouTube.',
            categories: ['Lyrical Video'],
        },
        {
            title: 'Movie teasers',
            text: 'Post-production for the Telugu film Baali.',
            categories: ['Movie Teaser'],
        },
    ],
    more: { title: 'More projects', text: 'Movies, commercials and events we have also worked on.' },
    clients: 'Companies we have worked with',
};

export const servicesPage = {
    crumb: 'Services',
    title: { lead: 'Film, ad and design services in', highlight: 'Hyderabad' } as PageTitle,
    intro: 'Take one service or hand us the whole job. Every page below explains what you get, how the work runs and what decides the price.',
};

export const aboutPage = {
    crumb: 'About',
    title: { lead: 'About', highlight: 'CK Studio', together: true } as PageTitle,
    /** The studio in one glance, laid out like a film's end credits. Helps visitors, Google and AI assistants. */
    creditsTitle: 'The studio at a glance',
    credits: [
        { role: 'Studio', names: ['CK Studio', 'Chenna Keshav Studio'] },
        { role: 'Makes', names: ['Ad films and AI ad films', 'Corporate and industrial films', 'Movie post-production, DI and DCP', 'Lyrical and music videos', 'VFX, CGI and product videos', 'Design, social media and websites'] },
        { role: 'Languages', names: ['Telugu, Hindi and English'] },
        { role: 'Experience', names: ['10+ years in film and advertising'] },
        { role: 'Delivered', names: ['150+ projects for 50+ brands'] },
        { role: 'You may have seen', names: ['Lyrical videos for Odela 2, Seetimaarr and Ugly Story', 'Post-production for Baali', 'The Gangothri Boom Auxin ad'] },
        { role: 'Works with', names: ['Clients in Hyderabad, Telangana, Andhra Pradesh, the rest of India and abroad'] },
    ],
    /** Added to the credits from the contact details in content/contact.ts */
    place: 'Studio address',
    hours: 'Open',
    ai: {
        title: 'How we use AI',
        points: [
            'AI is part of every stage: concepts and storyboards, scenes and product shots, clean-up, editing, colour and sound.',
            'People make the decisions. Every frame is directed, checked and finished by our editors, colourists and designers.',
            'We tell you when a live shoot would serve you better. Real faces and exact product details often need a camera.',
        ],
    },
    clients: 'Companies we have worked with',
};
