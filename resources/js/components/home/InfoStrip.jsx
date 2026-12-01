import { useSiteData } from '../../context/SiteDataContext';

export default function InfoStrip() {
    const { settings, opening_hours: hours } = useSiteData();

    return (
        <div className="info-strip">
            <div className="container">
                <div className="info-grid">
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
                            📍 Open Google Maps {'  '} ↗
                        </a>
                    </div>
                    <div className="info-cell">
                        <div className="info-label">Speak with our team</div>
                        <strong>
                            <a href={settings.phone_href} style={{ color: 'inherit', textDecoration: 'none' }}>
                                {settings.phone}
                            </a>{' '}
                            <span className="inline-arrow">↗</span>
                        </strong>
                        <small>Direct call · WhatsApp · Email options below</small>
                    </div>
                </div>
            </div>
        </div>
    );
}
