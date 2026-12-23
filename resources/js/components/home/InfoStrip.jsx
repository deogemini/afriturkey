import { useSiteData } from '../../context/SiteDataContext';

export default function InfoStrip() {
    const { settings, opening_hours: hours } = useSiteData();

    return (
        <section aria-labelledby="visit-info-title" className="info-strip info-strip-bottom-v24" id="visit-information">
            <div className="container">
                <div className="info-strip-heading-v24">
                    <div>
                        <span className="eyebrow">PLAN YOUR VISIT</span>
                        <h2 id="visit-info-title">
                            Everything you need, <em>in one place.</em>
                        </h2>
                    </div>
                    <p>Opening times, directions and a direct way to reach the AfriTurkiye reception team.</p>
                </div>
                <div aria-label="Opening hours, directions and reception contact" className="info-grid">
                    <div className="info-cell">
                        <div className="info-label">Opening hours</div>
                        <div className="hours-lines">
                            {hours.map((row) => (
                                <div key={row.label} className={row.is_closed ? 'hours-closed' : undefined}>
                                    <span>{row.label}</span>
                                    <strong>{row.hours}</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="info-cell">
                        <div className="info-label">Visit our clinic</div>
                        <strong>{settings.building}</strong>
                        <small>{settings.address_line_2}</small>
                        <a className="inline-map-link" href={settings.maps_search_url} rel="noopener noreferrer" target="_blank">
                            <span aria-hidden="true">&#128205;</span> Open Google Maps <span aria-hidden="true">&#8599;</span>
                        </a>
                    </div>
                    <div className="info-cell">
                        <div className="info-label">Speak with our team</div>
                        <strong><a href={settings.phone_href}>{settings.phone}</a></strong>
                        <small>We're here to help you plan your visit.</small>
                        <div className="info-actions-v24">
                            <a aria-label="Call AfriTurkiye reception" href={settings.phone_href}>Call reception &#8599;</a>
                            <a aria-label="Message AfriTurkiye on WhatsApp" href={settings.whatsapp_url} rel="noopener noreferrer" target="_blank">
                                WhatsApp &#8599;
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
