import React, { useEffect, useRef, useState } from 'react';
import { portfolio, type WorkItem } from '../../content/work';
import { isPlainClick } from '../../lib/enquirySource';

/** A project's picture: its own `image`, or the YouTube still in the size the screen needs. */
export const stillFor = (work: WorkItem): { src: string; srcSet?: string } | null => {
    if (work.image) return { src: work.image };
    if (!work.youtubeId) return null;
    const base = `https://i.ytimg.com/vi_webp/${work.youtubeId}`;
    return { src: `${base}/hqdefault.webp`, srcSet: `${base}/mqdefault.webp 320w, ${base}/hqdefault.webp 480w, ${base}/maxresdefault.webp 1280w` };
};

/**
 * Classes for a set of video cards. Phones: one row to swipe, with the next video peeking in, so a page doesn't
 * grow by a screen per video. Larger screens: a grid. Use `list` on the parent (which sits inside px-5) and `item` on each card.
 * `relative` must stay: it keeps the cards' screen-reader-only words inside the row. Without it they make the whole page
 * several screens wide on phones, and the phone zooms out.
 */
export const videoRow = {
    list: 'relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overflow-y-hidden px-5 [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-x-6 md:gap-y-14 md:overflow-visible md:px-0 lg:grid-cols-3',
    item: 'w-[82vw] shrink-0 snap-start md:w-auto',
    sizes: '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 82vw',
};

const length = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/** Stops the video that is playing, so two never talk over each other */
let stopPlaying: (() => void) | null = null;

interface VideoCardProps {
    work: WorkItem;
    /** Heading level that fits the page around it */
    heading?: 'h3' | 'h4';
    /** How wide the picture is shown, so the browser fetches the right size */
    sizes?: string;
    large?: boolean;
    className?: string;
}

/**
 * One project: its picture, what it is and what CK Studio did. A click plays the video right here. The YouTube
 * player is fetched only then, so pages stay fast and visitors who don't press play never load it.
 */
const VideoCard: React.FC<VideoCardProps> = ({ work, heading: Heading = 'h3', sizes = '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw', large, className = '' }) => {
    const [playing, setPlaying] = useState(false);
    const player = useRef<HTMLIFrameElement>(null);
    const still = stillFor(work);

    useEffect(() => {
        if (!playing) return;
        const stop = () => setPlaying(false);
        stopPlaying?.();
        stopPlaying = stop;
        player.current?.focus();
        return () => { if (stopPlaying === stop) stopPlaying = null; };
    }, [playing]);

    // A plain click plays here; without the site's code, or with Ctrl-click, the link opens YouTube
    const play = (e: React.MouseEvent) => {
        if (!work.youtubeId || !isPlainClick(e)) return;
        e.preventDefault();
        setPlaying(true);
    };

    const picture = still && (
        <>
            <img
                {...still}
                sizes={sizes}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-[1.02] object-cover brightness-[0.88] transition-[scale,filter] duration-[1200ms] ease-cinema group-hover:scale-[1.06] group-hover:brightness-100"
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir/60 via-noir/0 to-noir/0" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/20 transition-[box-shadow] duration-700 group-hover:ring-gold/50" />
        </>
    );

    return (
        <article data-card className={`group ${className}`}>
            <div data-thumb className="relative aspect-video overflow-hidden bg-noir-3">
                {playing ? (
                    <iframe
                        ref={player}
                        src={`https://www.youtube-nocookie.com/embed/${work.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                        title={`${work.title}, ${work.category}`}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="absolute inset-0 h-full w-full border-0"
                    />
                ) : work.url ? (
                    <a href={work.url} onClick={play} target="_blank" rel="noopener noreferrer" aria-label={`${portfolio.play} ${work.title}`} className="block h-full">
                        {picture}
                        {work.youtubeId && (
                            <span aria-hidden="true" className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/70 bg-noir/60 text-gold-light backdrop-blur-sm transition-[scale,background-color] duration-700 ease-cinema group-hover:scale-110 group-hover:bg-wine ${large ? 'h-16 w-16 md:h-24 md:w-24' : 'h-14 w-14 md:h-16 md:w-16'}`}>
                                <svg viewBox="0 0 24 24" className="ml-[8%] h-[38%] w-[38%]"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
                            </span>
                        )}
                    </a>
                ) : picture}
            </div>
            <div className="mt-5">
                {/* The length stands here, not on the picture: many stills have a logo in their corner */}
                <p className="flex items-baseline justify-between gap-4">
                    <span className="lux-label">{work.category}</span>
                    {work.seconds && <span className="text-sm tabular-nums text-ivory-dim"><span className="sr-only">Length </span>{length(work.seconds)}</span>}
                </p>
                <Heading className={`mt-2 font-display font-normal leading-[1.15] text-ivory transition-colors duration-500 group-hover:text-gold-light ${large ? 'text-[1.7rem] md:text-[2.4rem]' : 'text-[1.5rem] md:text-[1.7rem]'}`}>{work.title}</Heading>
                {work.about && <p className={`mt-2 leading-[1.65] text-ivory-soft ${large ? 'max-w-2xl md:text-lg' : 'text-[0.95rem]'}`}>{work.about}</p>}
                {work.url && (
                    <a href={work.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1 text-sm text-gold-light underline decoration-gold/30 underline-offset-[6px] transition-colors duration-500 hover:decoration-gold">
                        {portfolio.watch}<span className="sr-only">: {work.title}</span>
                    </a>
                )}
            </div>
        </article>
    );
};

export default VideoCard;
