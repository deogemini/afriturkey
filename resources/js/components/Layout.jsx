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
        <div onClick={handleClick}>
            <div className="topbar">
                <div className="container">
                    <span>✦ {settings.tagline ?? 'Specialized Dentistry · Dar es Salaam, Tanzania'}</span>
                    <span className="less">
                        ✉ {settings.email ?? 'info@afriturkiye.com'} {'   '} • {'   '} ☎ {settings.phone ?? '+255 679 505 500'}
                    </span>
                </div>
            </div>
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
}
