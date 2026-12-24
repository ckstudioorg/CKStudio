/** FAQ page content. Edit questions and answers here. The Contact page repeats a few of them (`contactPage.faqs`). */
import { contact } from './contact';

export const faqPage = {
    label: 'Help Center',
    title: { lead: 'Frequently Asked', highlight: 'Questions' },
    intro: 'Everything you need to know about our AI-powered production services, process, and pricing.',
    searchPlaceholder: 'Search for answers…',
    empty: 'No questions found matching your search.',
};

export const faqs = [
    {
        question: 'What services does CK Studio offer?',
        answer: 'We offer commercials, designing, movie works, social media management, and visual effects & CG works. This includes AI ad films, TVCs, creative designing, corporate films, industrial films, brand films, pitch decks, publicity designs, lyrical videos, DI/color correction, DCP outputs, AI compositing, CGI enhancements, product videos, AI-integrated web designing, and Meta ad campaigns.',
        category: 'General',
    },
    {
        question: 'How do I start a project with CK Studio?',
        answer: `Call or WhatsApp ${contact.phone.display}, or send the short form on our Contact page with your name, phone number and a line about what you need. We call you back within one working day to talk through the idea, the deadline and the budget, then send you the scope, price and timeline in writing. The first consultation is free.`,
        category: 'General',
    },
    {
        question: 'How much does an ad film cost?',
        answer: 'It depends on the idea: whether it needs a shoot or can be made with AI, how many shoot days, the cast and locations, the visual effects, and how many lengths and languages you need. Every project is quoted separately and in writing, with no hidden charges. Our guide “How Much Does an Ad Film Cost in India?” explains what moves the price up and down.',
        category: 'Pricing',
    },
    {
        question: 'Which languages do you work in?',
        answer: 'Telugu, Hindi and English. Scripts, voice-overs and on-screen text can be prepared in any of the three, and one film can have more than one language version.',
        category: 'General',
    },
    {
        question: 'How does AI enhance your film production process?',
        answer: 'AI is part of every stage of our work: concepts, storyboards and pre-looks in pre-production; AI-generated scenes or AI-assisted shoots in production; and faster editing, colour grading, compositing and VFX in post-production. The result is quicker turnaround, more creative options to choose from, and more budget left for what matters on screen.',
        category: 'AI Technology',
    },
    {
        question: 'Do you work with clients outside Hyderabad?',
        answer: 'Yes! While we are based in Hyderabad, we work with clients across India and globally. We handle logistics for out-of-station shoots to ensure seamless production. Our AI-powered workflow also enables efficient remote collaboration.',
        category: 'General',
    },
    {
        question: 'What is the typical timeline for an AI-powered ad film?',
        answer: 'With our AI-accelerated workflow, a typical ad film takes 1-3 weeks from concept to final delivery — significantly faster than traditional production. This includes AI-assisted pre-production (scripting, storyboarding), production (shooting), and AI-powered post-production (editing, color grading, VFX, sound design).',
        category: 'Production',
    },
    {
        question: 'Can you help with scriptwriting and concept development?',
        answer: "Absolutely. We use a combination of our creative team's expertise and AI-powered tools for concept development, scriptwriting, and storyboarding. AI helps us generate multiple creative directions quickly, while our experienced team curates and refines the best ideas.",
        category: 'Pre-Production',
    },
    {
        question: 'What makes CK Studio different from other production houses?',
        answer: "We combine 10+ years of film and advertising experience with AI built into every stage of the work, and we handle pre-production, production and post-production under one roof in Hyderabad. That means cinema-quality results at competitive prices, with faster turnaround and fewer hand-offs between vendors.",
        category: 'General',
    },
    {
        question: 'What AI technologies do you use in production?',
        answer: 'We use generative AI for concepts, storyboards, pre-looks and AI ad films, and AI-assisted tools for compositing, clean-up, editing, colour and sound. The tools change quickly, so we pick what suits each project — and every output is finished and checked by our editors, colourists and designers.',
        category: 'AI Technology',
    },
    {
        question: 'How do you ensure quality with AI-assisted production?',
        answer: 'AI is a tool that enhances our creative process, not replaces it. Every AI-generated output goes through rigorous human quality review by our experienced creative team. We use AI to accelerate the process while maintaining the highest standards of cinematic quality.',
        category: 'Quality',
    },
];

export const notFound = {
    code: '404',
    title: 'Scene Not Found',
    text: "This scene didn't make the final cut. Let's get you back to the main production.",
    action: 'Back to Home',
};
