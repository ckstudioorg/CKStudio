import React, { Suspense } from 'react';
import { describe, it, expect } from 'vitest';
import { act, render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import SEO from '../components/layout/SEO';
import BlogPost from '../pages/BlogPost';
import { articles } from '../content/blog';
import { getPageMeta } from '../lib/seo';
import WhyUs from '../sections/WhyUs';
import Portfolio from '../sections/Portfolio';
import Header from '../components/layout/Header';
import ContactBar from '../components/ui/ContactBar';
import VideoCard from '../components/ui/VideoCard';
import ContactPage from '../pages/ContactPage';
import ServicePage from '../pages/ServicePage';
import { contactPage } from '../content/mainPages';
import { servicePages } from '../content/servicePages';
import { watchable } from '../content/work';

function MetadataPage() {
  const navigate = useNavigate();
  return <><SEO />
    <button onClick={() => navigate('/faq')}>Change page</button></>;
}

describe('site migration safeguards', () => {
  it('hoists metadata and updates the canonical URL after navigation', async () => {
    render(<MemoryRouter initialEntries={['/blog']}><MetadataPage /></MemoryRouter>);
    await waitFor(() => expect(document.title).toMatch(/^Blog: .* \| CK Studio$/));
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://ckstudio.org/blog/');
    fireEvent.click(screen.getByRole('button', { name: 'Change page' }));
    await waitFor(() => expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://ckstudio.org/faq/'));
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
  });

  it('renders complementary red and gold chart arcs and the legend values', () => {
    render(<WhyUs />);
    const chart = screen.getByRole('img', { name: /Commitment: 80%/ });
    const arcs = chart.querySelectorAll('circle[data-arc]');
    expect(arcs).toHaveLength(2);
    expect(arcs[0]).toHaveAttribute('stroke-dasharray', '80 20');
    expect(arcs[0]).toHaveAttribute('stroke', 'url(#why-red)');
    expect(arcs[1]).toHaveAttribute('stroke-dasharray', '20 80');
    expect(arcs[1]).toHaveAttribute('stroke-dashoffset', '-80');
    expect(arcs[1]).toHaveAttribute('stroke', 'url(#why-gold)');
    expect(screen.getByText('80%')).toBeInTheDocument();
    expect(screen.getByText('20%')).toHaveClass('text-gold-light');
  });

  it('shows every video in its portfolio group, and lists projects without one by name', () => {
    render(<MemoryRouter><Portfolio /></MemoryRouter>);
    for (const name of ['Movies', 'Commercials', 'Events']) expect(screen.getByRole('heading', { name, level: 3 })).toBeInTheDocument();
    const links = screen.getAllByRole('link', { name: /Watch on YouTube/ });
    expect(links).toHaveLength(watchable.length);
    expect(links[0]).toHaveAttribute('href', 'https://www.youtube.com/watch?v=MIL0vVMcZ9k');
    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
    expect(screen.getByText('Jayaho NTR')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See all our work' })).toHaveAttribute('href', '/work/');
  });

  it('plays a video on the page when it is clicked, and only then loads the player', () => {
    const { container } = render(<VideoCard work={watchable[0]} />);
    expect(container.querySelector('iframe')).toBeNull();
    fireEvent.click(screen.getByRole('link', { name: `Play ${watchable[0].title}` }));
    expect(container.querySelector('iframe')).toHaveAttribute('src', expect.stringContaining(`youtube-nocookie.com/embed/${watchable[0].youtubeId}`));
  });

  it('leads Get a quote to the contact page', () => {
    render(<MemoryRouter><Header activeSection="home" /></MemoryRouter>);
    expect(screen.getByRole('link', { name: 'Get a quote' })).toHaveAttribute('href', '/contact/');
  });

  it('offers call, WhatsApp and a quote from every page, and WhatsApp names the page', () => {
    render(<MemoryRouter initialEntries={['/services/ai-ad-films/']}><div data-whatsapp="Hi! I need a quote for AI Ad Films." /><ContactBar /></MemoryRouter>);
    const bar = screen.getByRole('navigation', { name: 'Contact CK Studio' });
    expect(within(bar).getByRole('link', { name: 'Call' })).toHaveAttribute('href', 'tel:+919700970762');
    expect(within(bar).getByRole('link', { name: 'Get a quote' })).toHaveAttribute('href', '/contact/');
    const whatsapp = within(bar).getByRole('link', { name: 'WhatsApp' });
    whatsapp.addEventListener('click', (e) => e.preventDefault());
    fireEvent.click(whatsapp);
    expect(decodeURIComponent(whatsapp.getAttribute('href')!)).toContain('I need a quote for AI Ad Films.');
  });

  it('ticks the right service on the contact page when a guide leads there', async () => {
    render(<MemoryRouter initialEntries={[{ pathname: '/contact/', state: { need: 'Lyrical video' } }]}><ContactPage /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Get a quote from CK Studio');
    await waitFor(() => expect(screen.getByLabelText('Lyrical video')).toBeChecked());
    expect(screen.getByLabelText('Ad film')).not.toBeChecked();
    for (const question of contactPage.faqs) expect(screen.getByText(question)).toBeInTheDocument();
  });

  it('puts work, price factors and a form with the service ticked on every service page', () => {
    for (const page of servicePages) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[`/services/${page.slug}/`]}>
          <Routes><Route path="/services/:slug" element={<ServicePage />} /></Routes>
        </MemoryRouter>,
      );
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(`${page.headline.lead} ${page.headline.highlight}`);
      expect(screen.getByLabelText(page.need), page.slug).toBeChecked();
      expect(screen.queryAllByRole('link', { name: /^Play / }).length, page.slug).toBe(page.work?.length ?? 0);
      unmount();
    }
  });

  it('uses real links in the menu so search engines can find every page', () => {
    render(<MemoryRouter><Header activeSection="home" /></MemoryRouter>);
    const menu = screen.getByRole('navigation', { name: 'Main' });
    expect(within(menu).getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog/');
    expect(within(menu).getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/faq/');
    expect(within(menu).getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about/');
    expect(within(menu).getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services/');
    expect(within(menu).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work/');
    expect(within(menu).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact/');
  });

  it("shows an article and its search details once the article's own text file has loaded", async () => {
    const post = articles.find((a) => a.slug === 'ad-film-cost-in-india')!;
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
    // Awaited act: lets React finish waiting for the article's text (as it does on its own in the browser)
    await act(async () => {
      render(
        <MemoryRouter initialEntries={[`/blog/${post.slug}/`]}>
          <SEO />
          <Suspense fallback={<p>Loading page…</p>}>
            <Routes><Route path="/blog/:slug" element={<BlogPost />} /></Routes>
          </Suspense>
        </MemoryRouter>,
      );
    });
    expect(await screen.findByRole('heading', { level: 1, name: post.title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Quick answer' })).toBeInTheDocument();
    expect(within(screen.getByRole('navigation', { name: 'In this guide' })).getAllByRole('link').length).toBeGreaterThanOrEqual(3);
    expect(screen.getByText(`${post.minutes} min read`)).toBeInTheDocument();
    await waitFor(() => expect(document.head.querySelector('script[type="application/ld+json"]')?.textContent).toContain('"@type":"FAQPage"'));
    expect(document.title).toBe((await getPageMeta(`/blog/${post.slug}/`)).title);
  });
});
