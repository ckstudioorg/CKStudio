/**
 * One page per service (address: /services/<slug>/). Edit the words here; the layout lives in src/pages/ServicePage.tsx.
 * The Services page (/services/), the footer and the enquiry form list the same services.
 * `seoTitle` (under ~60 characters) and `seoDescription` (under ~155) are what Google shows.
 * Only write what is true: no invented clients, prices or timelines. Each service also has a Telugu page
 * (content/telugu.ts): change both together.
 */
import type { PageTitle } from './mainPages';

export interface ServicePage {
    slug: string;
    name: string;
    seoTitle: string;
    seoDescription: string;
    /** Main heading: use the words people search for, with the city */
    headline: PageTitle;
    /** One line for lists of services (the Services page) */
    summary: string;
    /** Opening paragraph. Its first sentence should say what we do and where: answer engines quote it. */
    intro: string;
    /** What the visitor can order. `page` links to the service that explains it in full. */
    offerings: { title: string; text: string; page?: string }[];
    goodFor: string[];
    /** Videos to show, by their title in content/work.ts. Without any, the page lists companies we have worked with. */
    work?: string[];
    /** When this route is right and when another is better (shown as two lists) */
    fit?: { yesTitle: string; yes: string[]; noTitle: string; no: string[] };
    /** How a job runs, in order */
    steps: { title: string; text: string }[];
    /** What makes this work cost more or less, and the guide that explains it. No amounts unless the owner confirms them. */
    price: { factors: string[]; guide: { label: string; page: string } };
    /** The choice already ticked in the enquiry form on this page (one of `enquiry.services` in content/contact.ts) */
    need: string;
    /**
     * Guides to show, best first: the first 3 as cards, the next 12 as a list.
     * Guides whose `service` is this page are added after these automatically (if there is room).
     */
    articles: string[];
    faqs: { question: string; answer: string }[];
}

export const servicePageText = {
    breadcrumbServices: 'Services',
    work: 'Recent work',
    allWork: 'See all our work',
    clients: 'Companies we have worked with',
    included: 'What’s included',
    goodFor: 'Good for',
    steps: 'How it works',
    price: 'What decides the price',
    priceText: 'Every job is quoted separately, in writing, before anything starts. These are the things that move the number:',
    faqs: 'Questions',
    articles: 'Read more',
    moreArticles: 'More guides',
    allArticles: 'All guides',
    others: 'Other services',
    seePage: 'More about this',
    quote: 'Get a quote',
    whatsapp: 'WhatsApp us',
    /** Followed by the phone number */
    call: 'or call',
    languages: 'Telugu, Hindi and English',
    notFound: { title: 'Service not found', text: 'This service page may have moved.', back: 'See all services' },
};

/** Confirmed by the owner. Shown under the heading of every service page. */
export const proof = [
    { value: '150+', label: 'projects delivered' },
    { value: '50+', label: 'brands served' },
    { value: '10+', label: 'years of experience' },
];

export const servicePages: ServicePage[] = [
    {
        slug: 'ad-films-and-commercials',
        name: 'Ad Films & Commercials',
        seoTitle: 'Ad Film Makers in Hyderabad | TVCs & Digital Ads | CK Studio',
        seoDescription:
            'CK Studio makes ad films in Hyderabad: TV commercials, YouTube and Instagram ads, brand films and product shoots, from script to final export.',
        headline: { lead: 'Ad film makers in', highlight: 'Hyderabad' },
        summary: 'TV commercials, digital ads, brand films and product shoots, from script to final export.',
        intro:
            'CK Studio writes, produces and finishes ad films in Hyderabad: TV commercials, YouTube and Instagram ads, brand films and product films. Some ideas need a live shoot, some are best made with AI, and many work as a mix. We recommend the right route for your brief and budget.',
        offerings: [
            { title: 'TV commercials', text: 'Commercials prepared for broadcast, with shorter cuts for YouTube, Instagram and other platforms.' },
            { title: 'Digital ads', text: 'Short ads for YouTube, Instagram and Facebook, planned in wide, vertical and square shapes from the start.' },
            { title: 'AI ad films', text: 'Ads made with AI from script to final cut, directed and finished by our editors.', page: 'ai-ad-films' },
            { title: 'Brand films', text: 'Story-led films about what your brand stands for, made to be shared.' },
            { title: 'Product shoots and AI photoshoots', text: 'Product and lifestyle images shot for real or created with AI, then retouched for ads, catalogues and online stores.' },
            { title: 'Campaign design', text: 'Key visuals, posters and social media artwork that carry the film’s look everywhere.', page: 'design-and-branding' },
            { title: 'Corporate and industrial films', text: 'Company profiles, factory films, investor and training videos.', page: 'corporate-and-industrial-films' },
        ],
        goodFor: ['Product launches', 'Festive and seasonal campaigns', 'Real estate and infrastructure', 'Agriculture and manufacturing brands', 'Start-ups'],
        work: ['Gangothri Boom Auxin', 'Annallaaraa', 'Raithula Gundello Maata'],
        steps: [
            { title: 'Tell us the idea', text: 'The product, who it is for, where the ad will run and your deadline. A WhatsApp message is enough to start.' },
            { title: 'Concept and script', text: 'We share concepts, a script and a storyboard or AI pre-look. You approve them before money goes into production.' },
            { title: 'Shoot, AI or both', text: 'We film it, generate it or combine the two, whichever suits the idea and the budget.' },
            { title: 'Edit and finish', text: 'Editing, colour, visual effects and sound, with your feedback on the edit.' },
            { title: 'Delivery', text: 'Final files for TV, YouTube, Instagram and cinema, in every length and shape you need.' },
        ],
        price: {
            factors: [
                'Shoot days, crew and locations. An AI ad film may need none of these.',
                'Cast and models, and where and how long the ad will run.',
                'Visual effects, animation and original music.',
                'How many lengths, shapes and languages you need.',
            ],
            guide: { label: 'What does an ad film cost in India?', page: '/blog/ad-film-cost-in-india/' },
        },
        need: 'Ad film',
        articles: [
            'ad-film-cost-in-india',
            'how-to-choose-an-ad-film-production-company-hyderabad',
            'ad-film-production-process-step-by-step',
            'how-to-write-an-ad-film-brief',
            'ad-film-script-writing',
            'how-to-make-a-storyboard',
            'tvc-vs-digital-video-ads',
            'casting-actors-and-models-for-ads',
            'voice-over-for-ads',
            'cinema-advertising-in-india',
            'shooting-locations-hyderabad',
            'agri-brand-ad-films-reaching-farmers',
            'telugu-ads-for-telugu-audiences',
            'food-and-beverage-ad-films',
            'jewellery-ad-films-and-photography',
        ],
        faqs: [
            {
                question: 'How much does an ad film cost in Hyderabad?',
                answer: 'It depends on the shoot days, cast, locations, effects and how many versions you need. An ad made with AI and no shoot often costs less than a filmed TV commercial. Tell us the idea and your budget range and we will suggest what fits it. The first consultation is free and there are no hidden charges.',
            },
            {
                question: 'How long does it take to make an ad film?',
                answer: 'A typical ad film takes one to three weeks from concept to final delivery with our AI-assisted workflow. Casting, outdoor locations and heavy visual effects add time.',
            },
            {
                question: 'What do you need from us to get started?',
                answer: 'A short brief: what you’re advertising, who it’s for, where the ad will run, the length you have in mind, your deadline and any brand guidelines or reference ads you like. If you don’t have all of it yet, call or WhatsApp us and we will work it out together.',
            },
            {
                question: 'Can you make versions for TV, YouTube and Instagram?',
                answer: 'Yes. We plan the different lengths and shapes (wide, vertical and square) from the start, so one campaign works on every screen.',
            },
            {
                question: 'Do you make ads in Telugu, Hindi and English?',
                answer: 'Yes. We work in all three languages and can prepare more than one language version of the same film.',
            },
        ],
    },
    {
        slug: 'ai-ad-films',
        name: 'AI Ad Films',
        seoTitle: 'AI Ad Film Makers in Hyderabad | AI Video Ads | CK Studio',
        seoDescription:
            'AI ad films and AI video ads made in Hyderabad. Script, visuals and motion made with AI, then directed, checked and finished by CK Studio’s editors.',
        headline: { lead: 'AI ad film makers in', highlight: 'Hyderabad' },
        summary: 'Ads made with AI from script to final cut, directed and finished by our editors.',
        intro:
            'CK Studio makes AI ad films in Hyderabad: ads whose scenes, products and motion are created with AI tools from an approved script, instead of a full shoot. People still direct them. Our editors, colourists and designers choose every shot, correct what AI gets wrong and finish the film.',
        offerings: [
            { title: 'Complete AI ad films', text: 'From script to final cut with AI software, with no shoot. Visuals, motion and finishing are directed by our editors.' },
            { title: 'AI and live action together', text: 'Your real product or people filmed in a short shoot, with AI building the world around them.' },
            { title: 'AI product ads and photoshoots', text: 'Product and lifestyle images created with AI, retouched for ads, catalogues and online stores.' },
            { title: 'Concepts and pre-looks', text: 'See the look, the colours and the key shots before you commit to a bigger production.' },
            { title: 'Versions for every screen', text: 'Wide, vertical and square cuts, shorter lengths and other languages from one master film.' },
        ],
        goodFor: ['Product ads for social media', 'Festival greetings and offers', 'Fantasy or impossible scenes', 'One product in many settings', 'Many versions of one campaign'],
        work: ['Annallaaraa'],
        fit: {
            yesTitle: 'AI is a good choice when',
            yes: [
                'The idea needs a world that would be costly or impossible to film.',
                'You want one product shown in many places, seasons or styles.',
                'You need an ad quickly for social media.',
                'You need many versions for different platforms and languages.',
            ],
            noTitle: 'A camera is better when',
            no: [
                'A founder, doctor or customer speaks to the viewer.',
                'Food, jewellery or fabric must look exactly right in close-up.',
                'A well-known face carries the ad.',
                'The same character must stay identical through a longer film.',
            ],
        },
        steps: [
            { title: 'Tell us the idea', text: 'The product, the audience, where the ad will run, and what must never change: logo, pack, colours and claims.' },
            { title: 'Script and storyboard', text: 'You approve the words and the key frames before we create any scenes.' },
            { title: 'Create and select', text: 'We generate each shot with AI, compare options and keep only what looks right.' },
            { title: 'Edit and finish', text: 'Editing, clean-up, compositing, colour and sound, by our own team.' },
            { title: 'Check and deliver', text: 'Product, text and small details are checked at full size, then you get files for every platform.' },
        ],
        price: {
            factors: [
                'The length of the film and the number of scenes.',
                'How exactly a product, face or place must match real life.',
                'Whether a short live shoot is needed as well.',
                'How many lengths, shapes and languages you need.',
            ],
            guide: { label: 'What AI can and cannot do in ad films', page: '/blog/ai-ad-films-what-ai-can-and-cannot-do/' },
        },
        need: 'AI ad film',
        articles: [
            'ai-ad-films-what-ai-can-and-cannot-do',
            'ai-video-generation-for-brands',
            'ai-in-ads-india-rules-labelling-consent',
            'product-video-live-shoot-cgi-or-ai',
            'ai-product-photography-vs-product-shoot',
            'ai-ad-variations-and-creative-testing',
            'writing-ad-scripts-with-ai',
            'ai-avatars-and-digital-presenters',
            'ai-dubbing-telugu-hindi-tamil-ads',
            'fooh-cgi-ads',
            'ad-film-cost-in-india',
            'how-to-find-the-big-idea-for-an-ad',
        ],
        faqs: [
            {
                question: 'Can an ad film be made entirely with AI?',
                answer: 'Yes, many ideas can be made from script to final cut with AI software. Some still work better with a live shoot or a mix of both, for example when real people, exact product details or real locations matter. We’ll tell you honestly which approach suits your idea.',
            },
            {
                question: 'Is an AI ad film cheaper than a normal shoot?',
                answer: 'Often, because there may be no location, set, travel or equipment to pay for. It is not automatic: creating, correcting and finishing AI shots takes skilled time, and the saving shrinks when a product or face must look exact in every frame.',
            },
            {
                question: 'How long does an AI ad film take?',
                answer: 'Typically one to three weeks from concept to final delivery, including script approval, creating the shots, editing, colour and sound. Tell us your date and we will say whether it is realistic before you commit.',
            },
            {
                question: 'Are AI-made ads allowed in India?',
                answer: 'Yes. The normal advertising rules still apply, so every claim must be true. Realistic AI-generated content may have to be labelled on platforms under the 2026 IT Rules, and a real person’s face or voice needs their written consent. Our guide to AI in ads explains the rules with sources.',
            },
            {
                question: 'Can you use our real product in an AI film?',
                answer: 'Yes. We work from clear photos or a short product shoot, so the pack, label and colours stay accurate while AI creates the setting around it.',
            },
        ],
    },
    {
        slug: 'corporate-and-industrial-films',
        name: 'Corporate & Industrial Films',
        seoTitle: 'Corporate & Industrial Film Makers, Hyderabad | CK Studio',
        seoDescription:
            'Corporate films, factory and industrial films, investor videos, training videos and documentaries, made by CK Studio in IDA Jeedimetla, Hyderabad.',
        headline: { lead: 'Corporate and industrial film makers in', highlight: 'Hyderabad' },
        summary: 'Company profiles, factory films, investor videos, training videos and documentaries.',
        intro:
            'CK Studio makes corporate and industrial films in Hyderabad: company profiles, factory films, investor videos, training videos and documentaries. Our studio is in IDA Jeedimetla, one of the city’s main industrial areas. We plan each film around the people who will watch it, whether that is a buyer, an investor or a new employee.',
        offerings: [
            { title: 'Corporate films', text: 'Company profiles that explain who you are, what you do and why customers and talent should choose you.' },
            { title: 'Industrial films', text: 'Plants, processes and capabilities shown clearly for buyers, partners, trade shows and certifications.' },
            { title: 'Investor videos', text: 'Short, clear films for pitches, fundraising and investor meetings.' },
            { title: 'Training content', text: 'Explainer and training videos for teams, dealers and customers.' },
            { title: 'Corporate documentaries', text: 'Longer films about milestones, founders and company journeys.' },
        ],
        goodFor: ['Manufacturers and exporters', 'Trade shows and dealer meets', 'Fundraising and investor meetings', 'Safety and skills training', 'Company anniversaries'],
        steps: [
            { title: 'Agree the message', text: 'Who will watch, where they will watch it, and the one thing they should remember.' },
            { title: 'Plan the visit', text: 'A list of the people, processes and places to film, planned around your shifts and safety rules, and the areas that must stay private.' },
            { title: 'Film', text: 'Interviews, machines, people at work and products. Graphics, 3D or AI visuals show what a camera can’t.' },
            { title: 'Edit and check', text: 'You check names, facts and process details before the final version.' },
            { title: 'Delivery', text: 'The full film, plus short cuts for your website, WhatsApp, LinkedIn and trade-show screens.' },
        ],
        price: {
            factors: [
                'The number of locations and shoot days.',
                'Interviews, presenters and voice-over languages.',
                'Aerial shots, animation or 3D to explain a process.',
                'The length of the film and how many versions you need.',
            ],
            guide: { label: 'How to make a corporate film people watch', page: '/blog/corporate-film-guide/' },
        },
        need: 'Corporate film',
        articles: [
            'corporate-film-guide',
            'industrial-film-guide-for-manufacturers',
            'investor-pitch-video-startups',
            'corporate-training-videos',
            'brand-film-vs-ad-film-vs-corporate-film',
            'customer-testimonial-videos',
            'linkedin-video-for-b2b',
            'animated-explainer-videos',
            'event-videography-guide',
            'csr-and-ngo-impact-films',
            'drone-shoot-rules-india',
            '3d-product-animation-guide',
        ],
        faqs: [
            {
                question: 'How much does a corporate film cost?',
                answer: 'It depends on the shoot days, the number of locations, interviews, graphics or 3D, and how many versions and languages you need. A film shot at one office or plant in a day costs much less than one that travels. Tell us what you want to show and your budget range, and we will put a price in writing.',
            },
            {
                question: 'How long should a corporate film be?',
                answer: 'About two to three minutes for a website or a meeting, with cuts of 30 to 60 seconds for social media. Documentaries and training films can be longer.',
            },
            {
                question: 'How long does it take to make one?',
                answer: 'Usually two to four weeks from brief to delivery: planning and scripting, one to three shoot days, then editing, graphics and versions.',
            },
            {
                question: 'Can you film without stopping production?',
                answer: 'Yes. Industrial shoots are planned around live production, with the crew following your safety rules. Restricted areas are agreed before the shoot and can be avoided, blurred or explained with simple animation.',
            },
            {
                question: 'Can the film be in Telugu, Hindi and English?',
                answer: 'Yes. Interviews can stay in the language people speak best, with subtitles, and the voice-over can be recorded in each language.',
            },
        ],
    },
    {
        slug: 'movie-post-production',
        name: 'Movie Post-Production',
        seoTitle: 'Movie Post-Production in Hyderabad | DI, DCP, Trailers',
        seoDescription:
            'Movie editing, DI and colour correction, DCP outputs, teasers, trailers, publicity designs, pitch decks and AI pre-looks by CK Studio, Hyderabad.',
        headline: { lead: 'Movie post-production in', highlight: 'Hyderabad' },
        summary: 'Editing, DI, DCP, teasers, trailers, publicity designs, pitch decks and AI pre-looks.',
        intro:
            'CK Studio is a movie post-production studio in Hyderabad. We support films from pitch to premiere: pitch decks and AI pre-looks to win backing, editing and DI to shape the film, teasers and trailers to build buzz, and DCP outputs for the cinema release. Take one service or hand us the whole post-production.',
        offerings: [
            { title: 'Movie editing', text: 'Editing that finds the rhythm of each scene and the shape of the whole film.' },
            { title: 'DI and colour correction', text: 'Correction and grading in the digital intermediate, prepared for cinema, TV and phones.' },
            { title: 'DCP outputs', text: 'Digital Cinema Packages ready for theatrical screening.' },
            { title: 'Teasers and trailers', text: 'Cutting, sound and finishing of teasers, trailers and promos.' },
            { title: 'Lyrical videos', text: 'Lyric videos that turn a song release into a campaign of its own.', page: 'lyrical-videos' },
            { title: 'Movie publicity designs', text: 'First looks, posters, title designs and social media creatives for the release campaign.' },
            { title: 'Opening titles and end credits', text: 'Title sequences and credits designed to match the film.' },
            { title: 'Movie pitch deck', text: 'Decks for producers, investors, exhibitors and digital partners that present the story, look and plan clearly.' },
            { title: 'AI pre-looks and pre-teasers', text: 'Concept frames and a short pitching video that answer “what will this film look like?” before the shoot.' },
            { title: 'Post-production supervision', text: 'One team keeping the edit, DI, VFX, sound and deliveries on schedule.' },
        ],
        goodFor: ['Feature films', 'Independent and debut filmmakers', 'Producers pitching a project', 'Web series', 'OTT and digital releases'],
        work: ['Baali Movie Teaser', 'Aajyam Lyrical Song', 'Odela 2'],
        steps: [
            { title: 'Tell us the stage', text: 'Still on paper, shooting, rough cut or locked edit. We can join at any point.' },
            { title: 'Plan the deliveries', text: 'The release date, certification, theatres, OTT and promos decide what has to be finished first.' },
            { title: 'Edit, DI, effects', text: 'We do the work you hand us and keep the rest of the post-production moving with it.' },
            { title: 'Review', text: 'You watch each stage and give notes before we move to the next.' },
            { title: 'Delivery', text: 'DCP for theatres, files for OTT and TV, and the teasers and trailers for the campaign.' },
        ],
        price: {
            factors: [
                'The running time of the film.',
                'One service, or the whole post-production.',
                'The number and difficulty of visual effects shots.',
                'Deliveries: theatres, OTT, TV, languages and subtitles.',
            ],
            guide: { label: 'What is post-production? Every stage explained', page: '/blog/what-is-post-production/' },
        },
        need: 'Movie post-production',
        articles: [
            'what-is-post-production',
            'di-and-colour-correction-explained',
            'what-is-a-dcp-cinema-delivery-guide',
            'cbfc-certification-guide',
            'teaser-vs-trailer-vs-promo',
            'movie-promotion-timeline',
            'ott-delivery-specs',
            'sound-design-and-mixing',
            'offline-online-editing-conform',
            'subtitles-and-captions-guide',
            'ai-pre-looks-and-pre-teasers-for-movies',
            'film-dubbing-for-pan-india-release',
            'script-registration-and-film-copyright-india',
            'film-festival-submission-guide',
            'ai-video-restoration-upscaling',
        ],
        faqs: [
            {
                question: 'Can you deliver a DCP for a cinema release?',
                answer: 'Yes. DCP outputs are part of our movie works, and we can prepare them together with the DI so the film looks right on the big screen.',
            },
            {
                question: 'Do you take on the whole post-production or single jobs?',
                answer: 'Either. We can supervise post-production from edit to delivery, or take on one piece of work such as the DI, a trailer, a lyrical video or the publicity designs.',
            },
            {
                question: 'How much does movie post-production cost?',
                answer: 'It depends on the running time, which jobs you hand over, the number of VFX shots and the deliveries you need. Tell us the length of the film, the stage it is at and the release plan, and we will give you a written quote for one service or for all of it.',
            },
            {
                question: 'What is an AI pre-look?',
                answer: 'A set of concept frames made with AI that shows how the film will feel (colour, lighting, locations and mood) so producers and investors can see the vision before the shoot.',
            },
        ],
    },
    {
        slug: 'lyrical-videos',
        name: 'Lyrical & Music Videos',
        seoTitle: 'Lyrical Video Makers in Hyderabad | Telugu Songs | CK Studio',
        seoDescription:
            'Telugu lyrical videos and music videos by CK Studio, Hyderabad: film songs, singles and brand songs, including Odela 2, Seetimaarr and Ugly Story.',
        headline: { lead: 'Lyrical video makers in', highlight: 'Hyderabad' },
        summary: 'Lyrical videos for film songs and singles, and music videos for artists and brands.',
        intro:
            'CK Studio makes lyrical videos in Hyderabad for film songs, independent singles and brand songs. The five film and web series songs shown here, including Odela 2, Seetimaarr and Ugly Story, have been watched more than 10 million times on YouTube.',
        offerings: [
            { title: 'Film lyrical videos', text: 'Lyrics timed to the singer and designed to match the film’s title and mood, released before the full video song.' },
            { title: 'Animated lyric videos', text: 'Motion graphics, illustration and effects, with no film footage needed.' },
            { title: 'Music videos for artists and brands', text: 'Full music videos edited, coloured and finished here, such as Annallaaraa for Gangothri Fertilizers.' },
            { title: 'Song posters and thumbnails', text: 'First-look posters, YouTube thumbnails and social posts in the same style as the video.' },
            { title: 'Vertical cuts', text: 'The catchiest lines of the song cut for Reels, Shorts and WhatsApp status.' },
        ],
        goodFor: ['Film song releases', 'Web series songs', 'Independent singles', 'Festival songs', 'Brand songs'],
        work: ['Odela 2', 'Seetimaarr Lyrical Song', 'Ugly Story Lyrical Songs', 'Babu Bullshit Guy Lyrical Songs', 'Aajyam Lyrical Song', 'Annallaaraa'],
        steps: [
            { title: 'Send the song', text: 'The final mix, the approved lyrics, the credits, and any stills, footage or posters you are happy to show.' },
            { title: 'Approve the look', text: 'You see the lettering, colours and mood before we animate the whole song.' },
            { title: 'Animate', text: 'Every line arrives with the singer’s voice, and the movement follows the rhythm.' },
            { title: 'Proofread', text: 'You check the lyrics on the finished video. A spelling mistake is what viewers notice first.' },
            { title: 'Delivery', text: 'The full video for YouTube and the vertical cuts for Reels and Shorts.' },
        ],
        price: {
            factors: [
                'The length of the song.',
                'Moving lyrics over stills, or full animation and illustration.',
                'Whether you supply artwork and footage, or we create it.',
                'How soon you need it, and how many versions.',
            ],
            guide: { label: 'Lyrical videos: turning a song into a campaign', page: '/blog/lyrical-videos-turning-a-song-into-a-campaign/' },
        },
        need: 'Lyrical video',
        articles: [
            'lyrical-videos-turning-a-song-into-a-campaign',
            'music-video-production-guide',
            'telugu-english-bilingual-design',
            'movie-promotion-timeline',
            'youtube-seo-for-brands',
            'movie-poster-design-guide',
            'title-sequence-end-credits-design',
            'music-for-ads-licensing-india',
            'background-score-for-films',
        ],
        faqs: [
            {
                question: 'What do you need to start a lyrical video?',
                answer: 'The final mixed song, the approved lyrics, the credits for singers, lyricist, composer and label, and any stills, footage or posters you want shown. If there is no footage, we can design the video with artwork and animation.',
            },
            {
                question: 'How long does a lyrical video take?',
                answer: 'It depends on the length of the song and the amount of animation. Simple designs are quick; fully animated videos take longer. Tell us the release date and we will say whether it is possible before you commit.',
            },
            {
                question: 'How much does a lyrical video cost?',
                answer: 'It depends on the length of the song, the style you choose and whether artwork has to be created. Send us the song and a video you like, and we will give you a price in writing.',
            },
            {
                question: 'Should the lyrics be in Telugu script or English letters?',
                answer: 'Many songs show both, or release separate versions. Telugu script suits the home audience; English letters help listeners who understand Telugu but do not read it. We can make either or both.',
            },
        ],
    },
    {
        slug: 'vfx-and-cg',
        name: 'VFX & CG Works',
        seoTitle: 'VFX, CGI & Product Videos in Hyderabad | CK Studio',
        seoDescription:
            'Product videos, AI compositing, CGI enhancements and logo animation: visual effects and CG work for films and ads by CK Studio in Hyderabad.',
        headline: { lead: 'VFX, CGI and product videos in', highlight: 'Hyderabad' },
        summary: 'Product videos, AI compositing, CGI added to your footage and logo animation.',
        intro:
            'CK Studio creates visual effects and CGI in Hyderabad for ads, films and brands. We make product videos and logo animations, add CGI to live footage, and use AI compositing to build shots that would be slow or expensive to film. Effects should serve the story, not distract from it.',
        offerings: [
            { title: 'Product videos', text: 'Clean, eye-catching product films for ads, websites and online stores.' },
            { title: 'AI compositing', text: 'Footage, AI-generated elements and graphics combined into one believable shot.' },
            { title: 'CGI enhancements', text: 'Adding or improving elements in footage you have already shot.' },
            { title: 'Logo animation', text: 'Animated logos for the start and end of your films, reels and presentations.' },
            { title: 'Lyrical videos', text: 'Animated lyric videos with motion graphics and effects.', page: 'lyrical-videos' },
        ],
        goodFor: ['Product launches', 'Shots too costly to film', 'Fixing or improving existing footage', 'Brand intros and outros', 'Movie songs and promotions'],
        work: ['Annallaaraa', 'Ugly Story Lyrical Songs', 'Odela 2'],
        steps: [
            { title: 'Show us the shot', text: 'Send the footage, a sketch or a reference video, and where it will be seen.' },
            { title: 'Choose the method', text: 'CGI, compositing, AI or a small shoot. We suggest the simplest one that will look real.' },
            { title: 'Build it', text: 'Modelling, animation, compositing and clean-up, as the shot needs.' },
            { title: 'Review', text: 'You see the shot in motion and give notes before the final render.' },
            { title: 'Delivery', text: 'Finished shots or a finished film, matched to the rest of your footage.' },
        ],
        price: {
            factors: [
                'The number and length of the shots.',
                'How real they must look, and how close the camera gets.',
                '3D models that have to be built from the start.',
                'The quality of the footage we receive.',
            ],
            guide: { label: 'How VFX shots are counted and quoted', page: '/blog/vfx-breakdown-and-quotes-for-films/' },
        },
        need: 'VFX & CG',
        articles: [
            'vfx-pipeline-explained',
            'green-screen-vs-virtual-production',
            'product-video-live-shoot-cgi-or-ai',
            'fooh-cgi-ads',
            'logo-animation-guide',
            '3d-product-animation-guide',
            'invisible-vfx-cleanup-sky-replacement',
            'title-sequence-end-credits-design',
            'real-estate-video-marketing-hyderabad',
            'ai-video-generation-for-brands',
            'ai-video-restoration-upscaling',
            'ai-pre-looks-and-pre-teasers-for-movies',
        ],
        faqs: [
            {
                question: 'Can you add effects to footage we have already shot?',
                answer: 'Yes. CGI enhancements and compositing are usually done on existing footage. Share a sample and we’ll tell you what’s possible.',
            },
            {
                question: 'Can you animate our logo?',
                answer: 'Yes. We create logo animations for the start and end of ad films, reels, YouTube videos and presentations.',
            },
            {
                question: 'What is AI compositing?',
                answer: 'It means combining real footage, AI-generated elements and graphics into a single shot that looks natural. It is useful for scenes that would be slow, risky or expensive to film.',
            },
            {
                question: 'How much do VFX shots cost?',
                answer: 'They are priced by the number, length and difficulty of the shots. Removing a wire is quick; building a realistic object from nothing is not. Send us the footage or a description of each shot and we will quote for it.',
            },
        ],
    },
    {
        slug: 'design-and-branding',
        name: 'Design & Branding',
        seoTitle: 'Design & Branding Studio in Hyderabad | CK Studio',
        seoDescription:
            'Logos, brochures, publicity designs, event branding kits, pitch decks, start-up brand packages and catalogues, designed by CK Studio in Hyderabad.',
        headline: { lead: 'Design and branding studio in', highlight: 'Hyderabad' },
        summary: 'Logos, brochures, pitch decks, event branding, publicity designs and catalogues.',
        intro:
            'CK Studio designs publicity material, pitch decks, event branding and complete start-up brand packages in Hyderabad. Good design makes a brand look as good as its work, so we give it the same eye for detail we bring to film.',
        offerings: [
            { title: 'Company start package', text: 'Everything a new business needs to look established: logo, letterhead, visiting cards, presentation template, brochures and flyers.' },
            { title: 'Publicity designs', text: 'Posters, banners, hoardings and social media creatives for launches, events and campaigns.' },
            { title: 'Product catalogues and brochures', text: 'Catalogues and brochures that present your range clearly, for print and for sharing on WhatsApp and email.' },
            { title: 'Commercial pitch deck', text: 'Clear, persuasive presentations for clients, partners and investors.' },
            { title: 'Event branding kit', text: 'A matching set of stage backdrops, standees, badges, invitations and social posts for your event.' },
            { title: 'Product retouching', text: 'Clean, consistent product images for catalogues, packaging and online stores.' },
        ],
        goodFor: ['New businesses and start-ups', 'Product launches', 'Events and conferences', 'Investor and client meetings', 'Dealers and distributors'],
        steps: [
            { title: 'Tell us what you need', text: 'What it is for, who will see it, and any logo, colours or designs you already use.' },
            { title: 'Pick a direction', text: 'We show you the look first, before designing every item.' },
            { title: 'Design', text: 'All the pieces are designed together so they look like one brand.' },
            { title: 'Check', text: 'You check names, numbers and spellings before anything goes to print.' },
            { title: 'Delivery', text: 'Print-ready files, and versions for social media, presentations and WhatsApp.' },
        ],
        price: {
            factors: [
                'How many items you need.',
                'A new identity, or designs that follow an existing one.',
                'Photography, illustration or product images to be made.',
                'The number of pages in a catalogue, brochure or deck.',
            ],
            guide: { label: 'Brand essentials for a new company', page: '/blog/company-start-package-brand-essentials/' },
        },
        need: 'Design',
        articles: [
            'logo-design-guide',
            'company-start-package-brand-essentials',
            'business-pitch-deck-guide',
            'event-branding-kit-checklist',
            'product-catalogue-brochure-design',
            'movie-poster-design-guide',
            'how-to-build-a-movie-pitch-deck',
            'logo-animation-guide',
            'small-business-website-checklist',
            'social-media-content-calendar',
        ],
        faqs: [
            {
                question: 'What is included in the Company Start Package?',
                answer: 'A logo and a matching set of business essentials: letterhead, visiting cards, a presentation template, brochures and flyers, all designed to look like one brand.',
            },
            {
                question: 'Can you design for both print and screens?',
                answer: 'Yes. We prepare print-ready files for brochures, flyers, cards and banners, and screen versions for social media, presentations and WhatsApp sharing.',
            },
            {
                question: 'Can design and video be done together?',
                answer: 'Yes. Because we also make ad films, your posters, decks and videos can share one look, which makes a campaign feel bigger and more professional.',
            },
            {
                question: 'How is design work priced?',
                answer: 'By the number of items and how much has to be created from the start. Send us a list of what you need and any existing logo or designs, and we will give you one written price for the set.',
            },
        ],
    },
    {
        slug: 'social-media-and-web-design',
        name: 'Social Media & Web Design',
        seoTitle: 'Social Media & Web Design in Hyderabad | CK Studio',
        seoDescription:
            'Social media strategy and upkeep, Facebook and Instagram ad campaigns and AI-integrated website design for brands, by CK Studio, Hyderabad.',
        headline: { lead: 'Social media and web design in', highlight: 'Hyderabad' },
        summary: 'Social media plans and posts, Facebook and Instagram ad campaigns, and websites.',
        intro:
            'CK Studio plans and runs social media for brands in Hyderabad, and designs websites that turn visitors into enquiries. We create the posts and videos, run ad campaigns on Facebook and Instagram, and keep everything looking like one brand.',
        offerings: [
            { title: 'Social media strategy', text: 'What to post, where and how often, planned around your goals and audience.' },
            { title: 'Social media maintenance', text: 'Regular posts, reels and stories created and published for you.' },
            { title: 'Ad campaigns on Facebook and Instagram', text: 'Campaigns planned, run and improved over time.' },
            { title: 'Websites with AI features', text: 'Fast, modern websites with enquiry forms and smart features built in.' },
        ],
        goodFor: ['Local businesses', 'Brands launching online', 'Movie and song promotions', 'Real estate projects', 'Events'],
        steps: [
            { title: 'See where you stand', text: 'We look at your current pages, website and competitors, and agree what you want: calls, visits or sales.' },
            { title: 'Plan', text: 'A calendar of posts and reels, or a page plan for the website. You approve it first.' },
            { title: 'Create', text: 'The same team that makes our ad films makes your posts, reels and pages.' },
            { title: 'Publish', text: 'Posts go out on schedule, and campaigns and websites go live.' },
            { title: 'Improve', text: 'We look at what brought results and adjust the next round.' },
        ],
        price: {
            factors: [
                'How many posts, reels and stories you need each month.',
                'Which platforms, and whether you want paid ads.',
                'The size of the website and the features it needs.',
                'Your ad budget is paid to Facebook and Instagram separately.',
            ],
            guide: { label: 'Social media agency or in-house team?', page: '/blog/social-media-agency-vs-in-house/' },
        },
        need: 'Social media / website',
        articles: [
            'video-ads-for-local-businesses-instagram-facebook',
            'instagram-reels-for-brands',
            'small-business-website-checklist',
            'social-media-content-calendar',
            'google-business-profile-guide-hyderabad',
            'youtube-seo-for-brands',
            'youtube-ads-for-small-businesses-india',
            'influencer-marketing-india-guide',
            'video-ad-metrics',
            'linkedin-video-for-b2b',
            'video-ad-sizes-aspect-ratios-cheat-sheet',
            'restaurant-food-video-marketing-hyderabad',
            'festival-marketing-calendar-telangana-andhra',
            'whatsapp-business-video-marketing',
            'get-recommended-by-ai-search',
        ],
        faqs: [
            {
                question: 'Do you run paid ads on Facebook and Instagram?',
                answer: 'Yes. We plan and run ad campaigns on Meta (Facebook and Instagram) and adjust them as results come in.',
            },
            {
                question: 'Do you also create the posts and videos?',
                answer: 'Yes. The same team that makes our ad films and designs creates your social media content, so everything looks consistent.',
            },
            {
                question: 'Can you build a website for my business?',
                answer: 'Yes. We design websites with enquiry forms and modern, AI-integrated features, and can link them with your social media and ad campaigns.',
            },
            {
                question: 'How is social media management priced?',
                answer: 'By the number of posts and reels each month, the platforms and whether we run paid ads for you. The money spent on ads goes to Facebook and Instagram separately. Tell us what you post today and what you want more of, and we will suggest a plan with a written price.',
            },
        ],
    },
];

export const getServicePage = (slug?: string) => servicePages.find((p) => p.slug === slug);
