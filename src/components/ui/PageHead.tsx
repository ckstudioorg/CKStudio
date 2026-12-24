import React from 'react';
import { Link } from 'react-router-dom';
import type { PageTitle } from '../../content/mainPages';

/** Where the visitor is, e.g. Home / Services / AI Ad Films. The last name is the page itself. */
export const Breadcrumbs: React.FC<{ trail: { name: string; to?: string }[] }> = ({ trail }) => (
    <nav aria-label="Breadcrumb" data-intro className="text-sm text-ivory-dim">
        <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {[{ name: 'Home', to: '/' }, ...trail].map((crumb, i) => (
                <li key={crumb.name} aria-current={crumb.to ? undefined : 'page'} className="flex items-center gap-2.5">
                    {i > 0 && <span aria-hidden="true" className="h-[5px] w-[5px] rotate-45 bg-gold/50" />}
                    {crumb.to ? <Link to={crumb.to} className="transition-colors hover:text-gold-light">{crumb.name}</Link> : <span className="text-ivory-soft">{crumb.name}</span>}
                </li>
            ))}
        </ol>
    </nav>
);

/** The page's main heading, with its last words in gold italics. `together` keeps those words on one line (a name). */
export const PageHeading: React.FC<{ title: PageTitle; className?: string }> = ({ title, className = '' }) => (
    <h1 data-title className={`font-display font-normal text-[clamp(2.6rem,1rem+4.9vw,6.5rem)] leading-[1] tracking-[-0.02em] ${className}`}>
        {title.lead} <em className={title.together ? 'lux-foil whitespace-nowrap' : 'lux-foil'}>{title.highlight}</em>
    </h1>
);

/** Deep red velvet light high on the right, behind the heading */
export const PageGlow: React.FC = () => (
    <div aria-hidden="true" className="lux-glow-top pointer-events-none absolute inset-x-0 top-0 h-[50rem]" style={{ background: 'radial-gradient(ellipse 45% 45% at 85% 14%, rgba(139,0,0,0.24), rgba(10,8,7,0) 72%)' }} />
);

/** Small arrow used on links that lead further */
export const Arrow: React.FC<{ className?: string }> = ({ className = '' }) => (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={`h-4 w-4 ${className}`}>
        <path d="M6 18 18 6m0 0H8m10 0v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
