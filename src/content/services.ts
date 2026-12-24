/** Services and Process content. Edit words here; layout and motion live in src/sections/. */

export const services = {
    label: 'What We Do',
    title: { lead: 'AI-Powered', highlight: 'Services' },
    intro: 'Ad films, movie post-production, design, social media and VFX — under one roof in Hyderabad, with AI built into every stage.',
    all: 'See all services',
    list: [
        {
            slug: 'ad-films-and-commercials',
            /** Services in this row that have a page of their own */
            also: [{ name: 'AI Ad Films', slug: 'ai-ad-films' }, { name: 'Corporate & Industrial Films', slug: 'corporate-and-industrial-films' }],
            title: 'Commercials',
            description: 'AI-assisted commercial production from scripting to final execution.',
            items: ['AI Ad Films — from scripting to final execution, entirely using AI software', 'TVC', 'Creative Designing', 'AI Photoshoot & Product Shoot', 'Corporate Films', 'Industrial Films', 'Brand Films', 'Investor Videos', 'Training Content', 'Corporate Documentaries'],
        },
        {
            slug: 'design-and-branding',
            title: 'Designing',
            description: 'Brand, publicity, pitch, and product design assets for campaigns and companies.',
            items: ['Publicity Designs', 'Event Branding Kit', 'Commercial Pitch Deck', 'Company Start Package (logo, letterhead, visiting cards, presentations, brochures, flyers)', 'Product Retouching', 'Product Catalogues / Brochures'],
        },
        {
            slug: 'movie-post-production',
            also: [{ name: 'Lyrical & Music Videos', slug: 'lyrical-videos' }],
            title: 'Movie Works',
            description: 'Complete movie publicity, pitch, edit, pre-look, and post-production support.',
            items: ['Movie Publicity Designs', 'Teaser & Trailer Works', 'Pre- and Post-Credit Design', 'Lyrical Videos', 'Professional Movie Pitch Deck (for producers, investors, exhibitors, and digital partners)', 'Movie Editing', 'AI Pre-Looks for Movies', 'AI Pre-Teaser for Movies', 'DI / Color Correction', 'DCP Outputs', 'Post-Production Supervision'],
        },
        {
            slug: 'social-media-and-web-design',
            title: 'Social Media Management',
            description: 'AI-integrated web and social media systems for ongoing digital presence.',
            items: ['AI Integrated Web Designing', 'Social Media Strategy', 'Social Media Maintenance', 'Digital Ad Campaign in Meta'],
        },
        {
            slug: 'vfx-and-cg',
            title: 'Visual Effects & CG Works',
            description: 'Product videos, AI compositing, CGI enhancements, and animated brand assets.',
            items: ['Product Videos', 'Lyrical Videos', 'AI Compositing', 'CGI Enhancements', 'Logo Animation'],
        },
    ] as { slug: string; also?: { name: string; slug: string }[]; title: string; description: string; items: string[] }[],
};

export const process = {
    label: 'Our Process',
    title: { lead: 'AI-Powered', highlight: 'Workflow' },
    intro: 'Our end-to-end AI production pipeline — from concept to delivery.',
    steps: [
        { title: 'AI Ideation', description: 'Concepts, mood boards and storyboards explored quickly with AI, then shaped by our creative team.', detail: 'More ideas to choose from, sooner' },
        { title: 'Pre-Production', description: 'Script, shot planning, schedules and look references, so everyone agrees before money is spent.', detail: 'Clear plan before the shoot' },
        { title: 'Production', description: 'AI-generated scenes, live-action shoots or a mix — whichever suits the idea and budget.', detail: 'The right method for each idea' },
        { title: 'Post-Production', description: 'Editing, colour grading, VFX, compositing and sound, with AI tools speeding up the work.', detail: 'Faster edits, grades and revisions' },
        { title: 'Delivery', description: 'Final files for every screen — TV, cinema (DCP), YouTube, Instagram and more.', detail: 'Ready for every platform' },
    ],
};
