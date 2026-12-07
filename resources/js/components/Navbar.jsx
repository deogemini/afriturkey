import { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';

const links = [
    ['/', 'Home'],
    ['/about', 'About Us'],
    ['/#services', 'Our Services'],
    ['/#team', 'Our Team'],
    ['/#cases', 'Clinical Cases'],
    ['/#publications', 'Publications'],
    ['/#news-events', 'News & Events'],
    ['/#training-center', 'Training Center'],
    ['/#contact', 'Contact'],
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const { settings } = useSiteData();

    return (
        <header className="navbar">
            <div className="container">
                <a aria-label="AfriTurkiye home" className="logo" href="/" title="AfriTurkiye Dental & Implant Centre">
                    <img
                        alt="AfriTurkiye Dental & Implant Centre — original clinic logo"
                        className="brand-logo-image"
                        decoding="async"
                        height="1271"
                        loading="eager"
                        src={settings.logo ?? '/images/site/ac20fe5d3fec.png'}
                        width="1270"
                    />
                </a>
                <nav className={`menu${open ? ' open' : ''}`} id="menu">
                    {links.map(([href, label]) => (
                        <a key={href} href={href} onClick={() => setOpen(false)}>
                            {label}
                        </a>
                    ))}
                </nav>
                <a className="btn nav-cta" href="/#contact">
                    Book Appointment <span>↗</span>
                </a>
                <button aria-label="Toggle navigation" aria-expanded={open} className="hamburger" id="hamburger" type="button" onClick={() => setOpen((v) => !v)}>
                    ☰
                </button>
            </div>
        </header>
    );
}
