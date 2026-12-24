/** Partners, Portfolio and Why Choose Us content. Edit words here; layout and motion live in src/sections/. */

export const partners = {
    label: 'Our Partners',
    title: { lead: 'Trusted by', highlight: 'Industry Leaders' },
    intro: 'We are proud to have collaborated with a diverse range of creative partners and leading brands.',
    names: [
        'Gangothri Nutrients & Fertilizers', 'Vande Media', 'Pride of Bharat', 'Plasil Organics', 'Gangothri InfraEdge',
        'Palik Studios', 'Sampathnandhi Teamworks', 'Kuviyam Mediaworks', 'Aswini Media', 'AIROC',
        'Harivillu Developers', 'CM Productions', 'Hindu Law Firm', 'LN Associates', "Shree Radha's VS Group",
    ],
    more: 'And many more…',
    quote: { lead: "The best marketing doesn't feel like marketing — it feels like", highlight: 'cinema' },
};

export type WorkGroup = 'Movies' | 'Commercials' | 'Events';

export interface WorkItem {
    title: string;
    category: string;
    group: WorkGroup;
    url?: string;
    youtubeId?: string;
    /** Custom thumbnail, e.g. '/images/portfolio/works/gangothri-ad.webp' (1280x720). Falls back to the YouTube still. */
    image?: string;
    /** One line under the title: what it is and what CK Studio did (taken from the credits on YouTube where there are any). */
    about?: string;
    /** From YouTube, for the video details search engines read: who published it, when, and its length in seconds. */
    channel?: string;
    uploaded?: string;
    seconds?: number;
    /** Internal note for the team (not shown on the site). */
    note?: string;
}

/** Projects without a picture or video yet: listed by name. Add `youtubeId` and `url` (or `image`) and they become a card. */
const pending = (titles: string[], group: WorkGroup, category: string, note = 'Project image and video link pending'): WorkItem[] =>
    titles.map((title) => ({ title, group, category, note }));

const youtube = (id: string) => ({ youtubeId: id, url: `https://www.youtube.com/watch?v=${id}` });

export const portfolio = {
    label: 'Our Portfolio',
    title: { lead: 'Our', highlight: 'Work' },
    intro: 'Explore our work across movies, commercials, and events.',
    groups: ['Movies', 'Commercials', 'Events'] as WorkGroup[],
    more: 'And many more…',
    /** Heading above the names of projects that have no picture or video yet */
    also: 'Also worked on',
    watch: 'Watch on YouTube',
    play: 'Play',
    all: 'See all our work',
    works: [
        { title: 'Baali Movie Teaser', group: 'Movies', category: 'Movie Teaser', ...youtube('MIL0vVMcZ9k'), about: 'Telugu rural drama from Palik Studios. Post-production by CK Studio.', channel: 'Palik Studios', uploaded: '2025-10-01T22:59:58-07:00', seconds: 75 },
        { title: 'Odela 2', group: 'Movies', category: 'Lyrical Video', ...youtube('C8l8U5PxQgk'), about: '“Yemulada Rajanna”, released by Aditya Music.', channel: 'Aditya Music', uploaded: '2025-04-14T08:35:21-07:00', seconds: 235 },
        { title: 'Seetimaarr Lyrical Song', group: 'Movies', category: 'Lyrical Video', ...youtube('6Anj4GBzS28'), about: '“Pepsi Aunty”, released by Aditya Music.', channel: 'Aditya Music', uploaded: '2021-03-20T22:49:33-07:00', seconds: 274 },
        { title: 'Ugly Story Lyrical Songs', group: 'Movies', category: 'Lyrical Video', ...youtube('wFJbGtddTv0'), about: '“Ee Rangula Lokam”, released by Saregama Telugu.', channel: 'Saregama Telugu', uploaded: '2025-06-20T05:58:07-07:00', seconds: 188 },
        { title: 'Babu Bullshit Guy Lyrical Songs', group: 'Movies', category: 'Lyrical Video', ...youtube('LKDJZ_yBDlA'), about: '“Kanne Adhirindhe”, released by Aditya Music.', channel: 'Aditya Music', uploaded: '2024-02-16T01:31:44-08:00', seconds: 283 },
        { title: 'Aajyam Lyrical Song', group: 'Movies', category: 'Lyrical Video', ...youtube('9Gl7CNrfgSo'), about: '“Rangula Pusthakame”, from the Telugu web series. Colour grading (DI) by CK Studio.', channel: 'Janatha Talkies', uploaded: '2025-03-05T09:13:04-08:00', seconds: 300 },
        ...pending(['Beach Road Chethan', 'Bhima', 'Beauty'], 'Movies', 'Movie'),
        // From our own YouTube channel (@CKStudioFilms); credits as written in each video's description
        { title: 'Gangothri Boom Auxin', group: 'Commercials', category: 'Ad Film', ...youtube('RYd3im_5XbU'), about: '30-second Telugu ad for Gangothri Fertilizers. Ad film and visuals by CK Studio.', channel: 'CK Studio', uploaded: '2026-02-11T03:00:52-08:00', seconds: 31 },
        { title: 'Annallaaraa', group: 'Commercials', category: 'Brand Song', ...youtube('Jem9wFEHHHg'), about: 'Farmer song for Gangothri Fertilizers. Creative direction, editing, colour, motion graphics and AI-assisted visuals by CK Studio.', channel: 'CK Studio', uploaded: '2026-07-26T13:47:36-07:00', seconds: 247 },
        { title: 'Raithula Gundello Maata', group: 'Commercials', category: 'Brand Song', ...youtube('OPAkI2_x-Sk'), about: 'A tribute to farmers, presented by Gangothri Fertilizers. Produced by CK Studio.', channel: 'CK Studio', uploaded: '2026-01-24T03:51:49-08:00', seconds: 232 },
        ...pending(['Plasil Organics', 'Vande Media', 'Pride of Bharat'], 'Commercials', 'Commercial'),
        ...pending(['AIROC', 'OBR', 'Jayaho NTR', 'CMMA'], 'Events', 'Event'),
    ] as WorkItem[],
};

/** Projects a visitor can watch here */
export const watchable = portfolio.works.filter((w) => w.youtubeId);

export const whyUs = {
    label: 'Why Choose Us',
    title: { lead: 'Why', highlight: 'CK Studio?' },
    intro: 'Your vision deserves more than just technical execution — it deserves artistry, AI intelligence, and precision that creates cinematic masterpieces.',
    strengths: [
        'AI-First Production Pipeline', 'End-to-End Expertise', 'Cutting-Edge AI Technology', 'Proven Track Record (150+ Projects)',
        'Skilled & Creative Team', 'Human-AI Collaborative Approach', 'Customized AI Solutions', 'Competitive Pricing',
        'Fast AI-Accelerated Turnaround', 'Global Delivery & Standards',
    ],
    commitment: {
        total: '100%',
        label: 'Commitment',
        team: { value: 80, label: 'Dedicated Creative & AI Team' },
        magic: { value: 20, label: "CK's Magic at Work" },
    },
    stats: [
        { value: 150, suffix: '+', label: 'Projects Delivered' },
        { value: 50, suffix: '+', label: 'Brands Served' },
        { value: 10, suffix: '+', label: 'Years Experience' },
        { value: 98, suffix: '%', label: 'Client Satisfaction' },
    ],
};
