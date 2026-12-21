const instagramUrl = 'https://www.instagram.com/afriturkiye/';

export default function NewsEventsSection() {
    return (
        <section aria-labelledby="news-events-title" className="section afri-updates" id="news-events">
            <div className="container">
                <div className="section-head">
                    <div>
                        <span className="eyebrow">AFRITURKIYE · STAY CONNECTED</span>
                        <h2 id="news-events-title">
                            News <span className="afri-heading-accent">&amp;</span> Events.
                        </h2>
                    </div>
                    <p>A home for clinic announcements, professional gatherings, community activities and important updates from AfriTurkiye.</p>
                </div>

                <div className="afri-news-layout">
                    <div className="afri-news-empty" role="status">
                        <div aria-hidden="true" className="afri-news-mark">✦</div>
                        <h3>
                            Stories worth sharing.
                            <br />
                            Coming here soon.
                        </h3>
                        <p>There are no published announcements or events at the moment. New updates will appear here as they are announced.</p>
                    </div>
                    <aside aria-label="AfriTurkiye social updates" className="afri-social-callout">
                        <div>
                            <span>STAY INFORMED</span>
                            <h3>
                                Follow the journey
                                <br />
                                of AfriTurkiye.
                            </h3>
                            <p>Clinical highlights, special announcements and educational activities, shared when there is something new to tell.</p>
                        </div>
                        <a href={instagramUrl} rel="noopener noreferrer" target="_blank">
                            Follow on Instagram <span aria-hidden="true">↗</span>
                        </a>
                    </aside>
                </div>
            </div>
        </section>
    );
}
