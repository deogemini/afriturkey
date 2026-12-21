import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useSiteData } from '../context/SiteDataContext';

/**
 * Scrolls to the hash target (waiting for async content) or to the top on page change.
 */
function useScrollManager() {
    const location = useLocation();
    const previousPath = useRef(location.pathname);

    useEffect(() => {
        const pageChanged = previousPath.current !== location.pathname;
        previousPath.current = location.pathname;
        const behavior = pageChanged ? 'instant' : 'smooth';

        if (!location.hash) {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            return undefined;
        }
        const id = decodeURIComponent(location.hash.slice(1));
        let attempts = 0;
        let timer = null;
        const tryScroll = () => {
            const target = document.getElementById(id);
            if (target) {
                target.scrollIntoView({ block: 'start', behavior });
                return;
            }
            if (attempts++ < 40) {
                timer = setTimeout(tryScroll, 50);
            }
        };
        requestAnimationFrame(tryScroll);
        return () => clearTimeout(timer);
    }, [location.pathname, location.hash, location.key]);
}

function SocialMediaDock() {
    return (
        <aside aria-label="AfriTurkiye official social media links" className="smv23-dock">
            <p className="smv23-head">
                <span><i aria-hidden="true" className="smv23-live" />Follow our clinical updates</span>
                <span aria-hidden="true">↗ Explore more</span>
            </p>
            <nav aria-label="Follow AfriTurkiye online" className="smv23-links">
                <a
                    aria-label="Open AfriTurkiye official Instagram account at @afriturkiye (new tab)"
                    className="smv23-link smv23-instagram"
                    href="https://www.instagram.com/afriturkiye/"
                    rel="noopener noreferrer"
                    target="_blank"
                >
                    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 24 24">
                        <rect height="18.8" rx="5.3" width="18.8" x="2.6" y="2.6" />
                        <circle cx="12" cy="12" r="4.3" />
                        <circle cx="17.8" cy="6.4" r=".8" fill="currentColor" stroke="none" />
                    </svg>
                    <span>
                        Instagram
                        <small>@afriturkiye</small>
                    </span>
                </a>
                <a
                    aria-label="Find AfriTurkiye Dental and Implant Centre Facebook page (search results, new tab)"
                    className="smv23-link smv23-facebook"
                    href="https://www.facebook.com/search/pages/?q=AfriTurkiye%20Dental%20and%20Implant%20Centre"
                    rel="noopener noreferrer"
                    target="_blank"
                >
                    <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22 12a10 10 0 1 0-11.56 9.87v-6.99H7.9V12h2.54V9.8c0-2.51 1.5-3.9 3.79-3.9 1.1 0 2.25.2 2.25.2v2.47h-1.27c-1.25 0-1.64.78-1.64 1.58V12h2.8l-.45 2.88h-2.35v6.99A10 10 0 0 0 22 12" />
                    </svg>
                    <span>
                        Facebook
                        <small>Find our page ↗</small>
                    </span>
                </a>
            </nav>
            <span className="smv23-footnote">Clinical news · Dental technology · Oral health tips</span>
        </aside>
    );
}

export default function Layout() {
    const navigate = useNavigate();
    const location = useLocation();
    const { settings } = useSiteData();
    useScrollManager();

    /** Route internal <a href="/..."> and "#anchor" links (including generated content) through React Router. */
    const handleClick = (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }
        const anchor = event.target.closest('a[href]');
        if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) {
            return;
        }
        const href = anchor.getAttribute('href');
        if (href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/images/')) {
            event.preventDefault();
            navigate(href);
        } else if (href.startsWith('#') && href.length > 1) {
            event.preventDefault();
            navigate(`${location.pathname}${href}`);
        }
    };

    return (
        <div className="public-layout" onClick={handleClick}>
            <div className="topbar">
                <div className="container">
                    <span>✦ {settings.tagline ?? 'Specialized Dentistry · Dar es Salaam, Tanzania'}</span>
                    <span className="less">
                        ✉ {settings.email ?? 'info@afriturkiye.com'} {'   '} • {'   '} ☎ {settings.phone ?? '+255 679 505 500'}
                    </span>
                </div>
            </div>
            <Navbar />
            <SocialMediaDock />
            <Outlet />
            <Footer />
        </div>
    );
}
