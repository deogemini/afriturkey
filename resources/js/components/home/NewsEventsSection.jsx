const instagramUrl = 'https://www.instagram.com/afriturkiye/';

export default function NewsEventsSection() {
    return (
        <section className="section afri-updates" id="news-events">
            <div className="container">
                <div className="section-head">
                    <div>
                        <span className="eyebrow">AFRITURKIYE · STAY CONNECTED</span>
                        <h2>News &amp; Events.</h2>
                    </div>
                    <p>A home for clinic announcements, professional gatherings, community activities and important updates from AfriTurkiye.</p>
                </div>

                <div className="afri-news-empty" role="status">
                    <div aria-hidden="true" className="afri-news-mark">✦</div>
                    <div>
                        <span className="afri-news-kicker">ANNOUNCEMENTS · EVENTS</span>
                        <h3>
                            Stories worth sharing.
                            <br />
                            <em>Coming here soon.</em>
                        </h3>
                        <p>There are no published announcements or events at the moment. New updates will appear here as they are announced.</p>
                    </div>
                </div>

                <div className="afri-social-callout">
                    <div>
                        <span>STAY INFORMED</span>
                        <h3>Follow the journey of AfriTurkiye.</h3>
                        <p>Clinical highlights, special announcements and educational activities, shared when there is something new to tell.</p>
                    </div>
                    <a className="btn outline" href={instagramUrl} rel="noopener noreferrer" target="_blank">
                        Follow on Instagram <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
