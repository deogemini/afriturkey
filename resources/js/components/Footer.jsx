import { useSiteData } from '../context/SiteDataContext';

export default function Footer() {
    const { settings } = useSiteData();
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <div aria-label="AfriTurkiye Dental & Implant Centre official logo" className="logo">
                            <img
                                alt="AfriTurkiye Dental & Implant Centre — original clinic logo"
                                className="brand-logo-image"
                                decoding="async"
                                height="1271"
                                loading="lazy"
                                src={settings.logo ?? '/images/site/ac20fe5d3fec.png'}
                                width="1270"
                            />
                        </div>
                        <p style={{ marginTop: '21px' }}>{settings.footer_text}</p>
                    </div>
                    <div>
                        <h4>Explore</h4>
                        <a href="/about">About Us</a>
                        <a href="/#services">Services</a>
                        <a href="/#team">Our Team</a>
                        <a href="/#cases">Clinical Cases</a>
                        <a href="/#publications">Publications</a>
                        <a href="/#news-events">News &amp; Events</a>
                        <a href="/#training-center">Training Center</a>
                        <a className="footer-privacy-link" href="/privacy-policy">
                            Privacy Policy ↗
                        </a>
                    </div>
                    <div>
                        <h4>Visit &amp; Contact</h4>
                        <p>
                            Mwanga Tower, 7th Floor
                            <br />
                            New Bagamoyo Road
                            <br />
                            Dar es Salaam, Tanzania
                        </p>
                        <a href={settings.phone_href}>{settings.phone}</a>
                        <a href={`mailto:${settings.email ?? ''}`}>{settings.email}</a>
                    </div>
                </div>
                <div className="copyright">
                    <span>
                        © {year} AfriTurkiye Dental &amp; Implant Center ·{' '}
                        <a className="footer-privacy-link" href="/privacy-policy">
                            Privacy Policy
                        </a>
                        .
                    </span>
                    <span>
                        Specialist-led dentistry · Mwanga Tower, Dar es Salaam ·{' '}
                        <a className="footer-privacy-link" href="/admin/login" rel="nofollow">
                            Staff login
                        </a>
                    </span>
                </div>
            </div>
        </footer>
    );
}
