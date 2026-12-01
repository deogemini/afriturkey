import { useRef, useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';

/**
 * Clinic location. The third-party Google Maps embed only loads when the visitor asks for it.
 */
export default function VisitSection() {
    const { settings } = useSiteData();
    const [showMap, setShowMap] = useState(false);
    const openRef = useRef(null);
    const closeRef = useRef(null);
    const mapsUrl = settings.maps_search_url;

    const open = () => {
        setShowMap(true);
        requestAnimationFrame(() => closeRef.current?.focus());
    };
    const close = () => {
        setShowMap(false);
        requestAnimationFrame(() => openRef.current?.focus());
    };

    return (
        <section aria-labelledby="visit-title" className="visit-section" id="visit">
            <div className="container">
                <div className="visit-shell">
                    <div className="visit-copy">
                        <span className="eyebrow">FIND US WITH EASE</span>
                        <h2 id="visit-title">
                            Visit our <em>clinic.</em>
                        </h2>
                        <p className="visit-intro">
                            A convenient location for exceptional dental care in Dar es Salaam. Tap below to open our listed Google Maps location or get turn-by-turn
                            directions.
                        </p>
                        <div className="visit-address">
                            <span aria-hidden="true" className="pin-icon">
                                ⌖
                            </span>
                            <div>
                                <strong>{settings.clinic_name}</strong>
                                <span>{settings.address_line_1}</span>
                                <span>{settings.address_line_2}</span>
                            </div>
                        </div>
                        <div className="visit-buttons">
                            <a className="btn map-directions" href={settings.maps_directions_url} rel="noopener noreferrer" target="_blank">
                                Get Directions <span aria-hidden="true">↗</span>
                            </a>
                            <a className="btn outline map-open-link" href={mapsUrl} rel="noopener noreferrer" target="_blank">
                                Open Google Maps <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                        <div className="visit-trust">
                            <span className="trust-dot"></span> Linked to AfriTurkiye's Google Maps business listing
                        </div>
                    </div>
                    <div aria-label="Google Maps for AfriTurkiye" className="map-container">
                        <div className={`map-visual${showMap ? ' is-hidden' : ''}`} id="map-preview">
                            <a aria-label="Open AfriTurkiye location in Google Maps" className="map-hit-area" href={mapsUrl} rel="noopener noreferrer" target="_blank"></a>
                            <div aria-hidden="true" className="map-grid">
                                <span className="route route-1"></span>
                                <span className="route route-2"></span>
                                <span className="route route-3"></span>
                                <span className="route route-4"></span>
                                <span className="park park-1"></span>
                                <span className="park park-2"></span>
                            </div>
                            <div aria-hidden="true" className="map-pin">
                                <span>✚</span>
                            </div>
                            <div className="map-identity">
                                <small>GOOGLE MAPS · CLINIC LOCATION</small>
                                <strong>
                                    AfriTurkiye Dental &amp;
                                    <br />
                                    Implant Centre
                                </strong>
                                <span>{settings.area}</span>
                            </div>
                            <div className="map-bottom-actions">
                                <a className="map-card-link" href={mapsUrl} rel="noopener noreferrer" target="_blank">
                                    Open in Google Maps <span aria-hidden="true">↗</span>
                                </a>
                                <button ref={openRef} className="map-embed-button" type="button" onClick={open}>
                                    Show interactive map here
                                </button>
                            </div>
                        </div>
                        <div className={`map-embed-wrap${showMap ? '' : ' is-hidden'}`} id="map-embed-wrap">
                            {showMap && (
                                <iframe
                                    allowFullScreen
                                    src={settings.maps_embed_url}
                                    id="clinic-google-map"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Interactive Google Maps preview of AfriTurkiye Dental and Implant Centre"
                                ></iframe>
                            )}
                            <div className="map-overlay-actions">
                                <a className="map-overlay-link" href={mapsUrl} rel="noopener noreferrer" target="_blank">
                                    Open Google Maps ↗
                                </a>
                                <button ref={closeRef} type="button" onClick={close}>
                                    Close preview ×
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
