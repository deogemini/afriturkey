import ClinicCarousel from './ClinicCarousel';
import { useSiteData } from '../../context/SiteDataContext';

export default function HeroSection() {
    const { gallery } = useSiteData();

    return (
        <section className="hero" id="home">
            <div className="container">
                <div className="hero-copy">
                    <span className="eyebrow">WELCOME TO AFRITURKIYE</span>
                    <h1>
                        Unmatched
                        <br />
                        <em>Excellence</em>
                        <br />
                        in Dental Care.
                    </h1>
                    <p>
                        Advanced specialist dentistry, precise digital technology, and compassionate care — thoughtfully brought together in the heart of Dar es
                        Salaam.
                    </p>
                    <div className="hero-actions">
                        <a className="btn" href="/#contact">
                            Request an Appointment {'  '} ↗
                        </a>
                        <a className="btn outline" href="/#services">
                            Explore Our Services {'  '} →
                        </a>
                    </div>
                    <div className="hero-stats">
                        <div>
                            <b>Specialist-Led</b>
                            <small>Comprehensive dental care</small>
                        </div>
                        <div>
                            <b>Digital Workflow</b>
                            <small>CBCT · Scanning · 3D printing</small>
                        </div>
                    </div>
                </div>
                <div className="hero-visual">
                    <ClinicCarousel slides={gallery} />
                </div>
            </div>
        </section>
    );
}
