import { useEffect, useRef, useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';

/**
 * Full-screen viewer for the enlargeable service photographs and illustrations.
 */
function ServiceImageLightbox({ items, index, onChange, onClose }) {
    const closeRef = useRef(null);
    const touchStart = useRef(null);
    const item = items[index];

    useEffect(() => {
        const lastFocus = document.activeElement;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        return () => {
            document.body.style.overflow = '';
            lastFocus?.focus?.();
        };
    }, []);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') {
                onClose();
            } else if (e.key === 'ArrowRight') {
                onChange(index + 1);
            } else if (e.key === 'ArrowLeft') {
                onChange(index - 1);
            }
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [index, onChange, onClose]);

    return (
        <div
            id="services-illustration-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged service illustration"
            onClick={(e) => e.target === e.currentTarget && onClose()}
            onTouchStart={(e) => {
                if (e.touches.length === 1) {
                    touchStart.current = e.touches[0].clientX;
                }
            }}
            onTouchEnd={(e) => {
                if (touchStart.current === null) {
                    return;
                }
                const dx = e.changedTouches[0].clientX - touchStart.current;
                if (Math.abs(dx) > 55) {
                    onChange(index + (dx > 0 ? -1 : 1));
                }
                touchStart.current = null;
            }}
        >
            <button ref={closeRef} className="si-close" aria-label="Close enlarged image" type="button" onClick={onClose}>
                ×
            </button>
            <button className="si-previous" aria-label="Previous illustration" type="button" onClick={() => onChange(index - 1)}>
                ‹
            </button>
            <img className="si-image" src={item.image} alt={item.image_alt} />
            <button className="si-next" aria-label="Next illustration" type="button" onClick={() => onChange(index + 1)}>
                ›
            </button>
            <p className="si-title">{item.name}</p>
            <p className="si-note">{item.enlarge_note || 'Illustrative design · Not a patient photograph'}</p>
        </div>
    );
}

function ServicePreview({ service, onEnlarge }) {
    const classes = `service-preview${service.preview_class ? ` ${service.preview_class}` : ''}`;
    if (!service.is_enlargeable) {
        return (
            <div className={classes}>
                <img alt={service.image_alt} decoding="async" loading="eager" src={service.image} />
                <span className="preview-badge">{service.badge}</span>
            </div>
        );
    }
    return (
        <div className={classes}>
            <button type="button" className="service-preview-button" aria-label={service.enlarge_label} onClick={onEnlarge}>
                <img loading="lazy" decoding="async" src={service.image} alt={service.image_alt} />
                <span className="service-enlarge">⤢ View larger</span>
            </button>
            <span className="preview-badge concept-badge">{service.badge}</span>
        </div>
    );
}

export default function ServicesSection() {
    const { services } = useSiteData();
    const [active, setActive] = useState(null);
    const enlargeable = services.filter((s) => s.is_enlargeable);
    const count = enlargeable.length;

    return (
        <section className="section" id="services">
            <div className="container">
                <div className="section-head">
                    <div>
                        <span className="eyebrow">OUR SERVICES</span>
                        <h2>
                            Comprehensive care.
                            <br />
                            Specialist expertise.
                        </h2>
                    </div>
                    <p>Clear service categories that make it easy for patients to discover the right treatment and see authentic clinical results.</p>
                </div>
                <div className="services-grid">
                    {services.map((service) => (
                        <div className="service-card" key={service.slug}>
                            <ServicePreview service={service} onEnlarge={() => setActive(enlargeable.findIndex((s) => s.slug === service.slug))} />
                            <div className="service-body">
                                {service.photo_description && <span className="service-photo-description">{service.photo_description}</span>}
                                <h3>
                                    <a className="sd-title-link" href={`/services/${service.slug}`}>
                                        {service.name} <span aria-hidden="true">↗</span>
                                    </a>
                                </h3>
                                <p>{service.summary}</p>
                                <a className="arrow-link sd-explore-link" href={`/services/${service.slug}`}>
                                    Explore treatments &amp; our approach →
                                </a>
                                {service.case_url && (
                                    <a className="sd-card-case" href={service.case_url}>
                                        {service.case_label}
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {active !== null && count > 0 && (
                <ServiceImageLightbox
                    items={enlargeable}
                    index={active}
                    onChange={(n) => setActive(((n % count) + count) % count)}
                    onClose={() => setActive(null)}
                />
            )}
        </section>
    );
}
