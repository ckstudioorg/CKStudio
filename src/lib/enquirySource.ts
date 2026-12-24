import type { MouseEvent } from 'react';
import { whatsappUrl } from '../content/contact';

/**
 * Where an enquiry came from. Added to every enquiry email, so the studio can see which pages and which websites
 * bring customers. It is read from the page at the moment the form is sent: no cookies, nothing is stored.
 */

/**
 * The page the visitor opened first (this file loads together with the site), including any tag in the link.
 * Share links with a tag to tell them apart, e.g. ckstudio.org/?from=google-profile or ckstudio.org/work/?from=instagram
 */
const firstPage = typeof window === 'undefined' ? '' : window.location.pathname + window.location.search.slice(0, 200);

/** The website that sent the visitor, e.g. "google.com". Typed addresses, WhatsApp and most apps don't say. */
function cameFrom(): string {
    try {
        const { hostname } = new URL(document.referrer);
        if (hostname !== window.location.hostname) return hostname.replace(/^www\./, '');
    } catch { /* no referring website */ }
    return 'Not known (typed address, WhatsApp or an app)';
}

export const enquirySource = (): Record<string, string> => ({
    'Sent from page': window.location.pathname,
    'First page opened': firstPage,
    'Came from': cameFrom(),
});

/** WhatsApp link that mentions the page on screen. A page suggests its own message with data-whatsapp="…". */
export const pageWhatsappUrl = () => whatsappUrl(document.querySelector<HTMLElement>('[data-whatsapp]')?.dataset.whatsapp);

/** Ctrl/Cmd/Shift-click or middle-click: let the browser open the link normally (e.g. in a new tab). */
export const isPlainClick = (e: MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
