import HeroSection from '../components/home/HeroSection';
import InfoStrip from '../components/home/InfoStrip';
import VisitSection from '../components/home/VisitSection';
import ServicesSection from '../components/home/ServicesSection';
import TeamSection from '../components/home/TeamSection';
import CasesSection from '../components/home/CasesSection';
import PublicationsSection from '../components/home/PublicationsSection';
import NewsEventsSection from '../components/home/NewsEventsSection';
import TrainingCenterSection from '../components/home/TrainingCenterSection';
import ContactSection from '../components/home/ContactSection';
import HomeAbout from '../generated/HomeAbout';
import HomeTechnology from '../generated/HomeTechnology';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { useSiteData } from '../context/SiteDataContext';

export default function HomePage() {
    const { status } = useSiteData();
    useDocumentTitle('AfriTurkiye | Dental & Implant Centre · Dar es Salaam');

    return (
        <main id="website-main">
            {status === 'error' && (
                <div className="demo-banner" role="alert">
                    Some clinic information could not be loaded. Please refresh the page or call +255 679 505 500.
                </div>
            )}
            <HeroSection />
            <InfoStrip />
            <ServicesSection />
            <HomeAbout />
            <HomeTechnology />
            <TeamSection />
            <CasesSection />
            <PublicationsSection />
            <NewsEventsSection />
            <TrainingCenterSection />
            <VisitSection />
            <ContactSection />
        </main>
    );
}
