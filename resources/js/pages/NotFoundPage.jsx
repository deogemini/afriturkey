import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
    useDocumentTitle('Page not found | AfriTurkiye Dental & Implant Centre');

    return (
        <main className="section">
            <div className="container" style={{ textAlign: 'center', padding: '80px 0' }}>
                <span className="eyebrow">404 · PAGE NOT FOUND</span>
                <h2>We couldn’t find that page.</h2>
                <p>The page may have moved. Explore our services or get in touch with our reception team.</p>
                <div className="hero-actions" style={{ justifyContent: 'center' }}>
                    <a className="btn" href="/">
                        Back to home ↗
                    </a>
                    <a className="btn outline" href="/#contact">
                        Contact us →
                    </a>
                </div>
            </div>
        </main>
    );
}
