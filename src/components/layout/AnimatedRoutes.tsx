import React, { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import PageTransition from './PageTransition';
import Header from './Header';
import Hero from '../../sections/Hero';
import About from '../../sections/About';
import VisionMission from '../../sections/VisionMission';
import Philosophy from '../../sections/Philosophy';
import Services from '../../sections/Services';
import Process from '../../sections/Process';
import WhyUs from '../../sections/WhyUs';
import Portfolio from '../../sections/Portfolio';
import Testimonials from '../../sections/Testimonials';
import Partners from '../../sections/Partners';
import Contact from '../../sections/Contact';
import Footer from './Footer';
const NotFound = lazy(() => import('../../pages/NotFound'));
const Blog = lazy(() => import('../../pages/Blog'));
const BlogPost = lazy(() => import('../../pages/BlogPost'));
const FAQ = lazy(() => import('../../pages/FAQ'));
const AboutPage = lazy(() => import('../../pages/AboutPage'));
const ServicesPage = lazy(() => import('../../pages/ServicesPage'));
const ServicePage = lazy(() => import('../../pages/ServicePage'));
const WorkPage = lazy(() => import('../../pages/WorkPage'));
const ContactPage = lazy(() => import('../../pages/ContactPage'));
const LegalPage = lazy(() => import('../../pages/LegalPage'));
const Glossary = lazy(() => import('../../pages/Glossary'));
const GlossaryTerm = lazy(() => import('../../pages/GlossaryTerm'));
const Tools = lazy(() => import('../../pages/Tools'));
const Telugu = lazy(() => import('../../pages/Telugu'));

/** Header + page + footer, shared by every page except the home page and 404 */
const SubPage: React.FC<{ active: string; children: React.ReactNode }> = ({ active, children }) => (
    <PageTransition>
        <div className="bg-noir text-ivory">
            <Header activeSection={active} />
            <main id="main" tabIndex={-1} className="pt-16 md:pt-20 outline-none">
                {children}
            </main>
            <Footer />
        </div>
    </PageTransition>
);


const AnimatedRoutes: React.FC = () => {
    const location = useLocation();

    return (
        <Suspense fallback={<div role="status" className="min-h-screen bg-noir text-ivory-soft p-12">Loading page…</div>}>
        {/* initial={false}: the first page shows straight away (it may already be on screen, ready-made) */}
        <AnimatePresence mode="wait" initial={false}>
            <Routes location={location}>
                <Route path="/" element={
                    <PageTransition>
                        <>
                            <div className="bg-noir text-ivory">
                                <Header activeSection="home" />
                                <main id="main" tabIndex={-1} className="outline-none">
                                    <div id="home"><Hero /></div>
                                    <div id="about"><About /></div>
                                    <Philosophy />
                                    <VisionMission />
                                    <div id="services"><Services /></div>
                                    <Process />
                                    <Partners />
                                    <div id="portfolio"><Portfolio /></div>
                                    <div id="why-us"><WhyUs /></div>
                                    <Testimonials />
                                    <div id="contact"><Contact /></div>
                                </main>
                                <Footer />
                            </div>
                        </>
                    </PageTransition>
                } />
                <Route path="/blog" element={<SubPage active="blog"><Blog /></SubPage>} />
                <Route path="/blog/:slug" element={<SubPage active="blog"><BlogPost /></SubPage>} />
                <Route path="/faq" element={<SubPage active="faq"><FAQ /></SubPage>} />
                <Route path="/about" element={<SubPage active="about"><AboutPage /></SubPage>} />
                <Route path="/services" element={<SubPage active="services"><ServicesPage /></SubPage>} />
                <Route path="/services/:slug" element={<SubPage active="services"><ServicePage /></SubPage>} />
                <Route path="/work" element={<SubPage active="work"><WorkPage /></SubPage>} />
                <Route path="/contact" element={<SubPage active="contact"><ContactPage /></SubPage>} />
                <Route path="/privacy" element={<SubPage active=""><LegalPage slug="privacy" /></SubPage>} />
                <Route path="/terms" element={<SubPage active=""><LegalPage slug="terms" /></SubPage>} />
                <Route path="/glossary" element={<SubPage active=""><Glossary /></SubPage>} />
                <Route path="/glossary/:slug" element={<SubPage active=""><GlossaryTerm /></SubPage>} />
                <Route path="/tools" element={<SubPage active=""><Tools /></SubPage>} />
                <Route path="/tools/video-size-checker" element={<SubPage active=""><Tools slug="video-size-checker" /></SubPage>} />
                <Route path="/tools/ad-brief-builder" element={<SubPage active=""><Tools slug="ad-brief-builder" /></SubPage>} />
                <Route path="/te" element={<SubPage active=""><Telugu /></SubPage>} />
                <Route path="/te/services/:slug" element={<SubPage active="services"><Telugu /></SubPage>} />
                <Route path="*" element={
                    <PageTransition>
                        <NotFound />
                    </PageTransition>
                } />
            </Routes>
        </AnimatePresence>
        </Suspense>
    );
};

export default AnimatedRoutes;
