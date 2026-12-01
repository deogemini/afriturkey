import { useRef } from 'react';
import { useParams } from 'react-router-dom';
import { serviceArticles } from '../generated/services';
import { useSiteData } from '../context/SiteDataContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import NotFoundPage from './NotFoundPage';

const tabs = [
    ['endodontics', 'Endodontics'],
    ['implants', 'Dental Implants'],
    ['orthodontics', 'Orthodontics'],
    ['restorative', 'Restorative & Aesthetic Dentistry'],
    ['prosthodontics', 'Prosthodontics'],
    ['prevention', 'Prevention & Family Care'],
];

export default function ServiceDetailPage() {
    const { slug } = useParams();
    const { services } = useSiteData();
    const dialogRef = useRef(null);
    const Article = serviceArticles[slug];
    const service = services.find((s) => s.slug === slug);
    const tabName = tabs.find(([key]) => key === slug)?.[1];

    useDocumentTitle(tabName ? `${tabName} | AfriTurkiye Dental & Implant Centre` : null);

    if (!Article) {
        return <NotFoundPage />;
    }

    const photo = service ? { src: service.image, alt: service.image_alt } : null;
    const openPhoto = () => {
        if (photo?.src && dialogRef.current && !dialogRef.current.open) {
            dialogRef.current.showModal();
        }
    };

    return (
        <>
            <main id="service-detail-main" className="sd-root" aria-label="AfriTurkiye specialist dental services">
                <div className="sd-nav-backdrop">
                    <div className="container">
                        <a className="sd-back" href="/#services">
                            ← Back to Our Services
                        </a>
                        <div className="sd-tabs" aria-label="Explore six clinical services">
                            {tabs.map(([key, label]) => (
                                <a key={key} className="sd-tab" href={`/services/${key}`} aria-current={key === slug ? 'page' : undefined}>
                                    {label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="container sd-container">
                    <Article photo={photo} onPhotoClick={openPhoto} />
                </div>
            </main>
            <dialog
                ref={dialogRef}
                className="sd-image-dialog"
                id="sd-image-dialog"
                aria-label="Full size service photograph"
                onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
            >
                <button className="sd-dialog-close" type="button" aria-label="Close full-size image" onClick={() => dialogRef.current?.close()}>
                    ×
                </button>
                <div className="sd-image-content">
                    {photo && <img src={photo.src} alt={photo.alt} />}
                    <p>{service?.name ?? 'AfriTurkiye service photograph'}</p>
                </div>
            </dialog>
        </>
    );
}
