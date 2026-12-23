import { useSiteData } from '../../context/SiteDataContext';

function BilateralCard({ item }) {
    return (
        <div className="case-card bilateral-card-v15">
            <a aria-label={`Explore the full ${item.title} patient journey`} className="bilateral-card-link-v15" href={item.url}>
                <div className="bilateral-card-image-v15">
                    <img alt={item.image_alt} loading="lazy" src={item.image} />
                    <span className="bilateral-card-tag-v15">{item.label}</span>
                </div>
                <div className="case-body bilateral-card-body-v15">
                    <div className="case-cat">{item.category}</div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <span className="bilateral-card-cta-v15">{item.cta_label}</span>
                </div>
            </a>
        </div>
    );
}

function EndodonticCard({ item }) {
    return (
        <article aria-label={`${item.title} clinical journey`} className="case-card case-card-active-v12">
            <a aria-label={`Read the full ${item.title} clinical journey`} className="endo-card-link-v12" href={item.url}>
                <div
                    aria-label={item.image_alt}
                    className="endo-case-image-v12"
                    role="img"
                    style={{
                        backgroundImage: `linear-gradient(0deg,rgba(6,34,53,.83),rgba(5,44,58,.01) 72%),url(${item.image})`,
                        backgroundPosition: 'center 39%',
                    }}
                >
                    <div className="endo-case-flag-v12">{item.label}</div>
                    <div className="endo-case-image-title-v12">
                        <span>ROOT CANAL THERAPY</span>
                        <strong>Before &amp; after. A natural tooth preserved.</strong>
                    </div>
                </div>
                <div className="case-body">
                    <div className="case-cat">{item.category}</div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <span className="arrow-link">{item.cta_label}</span>
                </div>
            </a>
        </article>
    );
}

function IllustrationCard({ item }) {
    return (
        <div className="case-card">
            <div className="case-photo">
                <div className="case-half">
                    <label>Before</label>
                    <svg viewBox="0 0 80 80">
                        <path d="M8 58h64M8 58V28q30-17 64 0v30" fill="none" stroke="#709995" strokeWidth="4"></path>
                        <path d="M39 22v34" stroke="#c4a08a" strokeWidth="6"></path>
                    </svg>
                </div>
                <div className="case-half">
                    <label>After</label>
                    <svg viewBox="0 0 80 80">
                        <path d="M8 58h64M8 58V22q30-18 64 0v36" fill="none" stroke="#709995" strokeWidth="4"></path>
                        <path d="M39 18v38" stroke="#3c8586" strokeWidth="6"></path>
                    </svg>
                </div>
            </div>
            <div className="case-body">
                <div className="case-cat">{item.category}</div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <a className="arrow-link" href={item.url}>
                    {item.cta_label}
                </a>
            </div>
        </div>
    );
}

function BriefPhotoCard({ item }) {
    return (
        <article aria-label={item.title} className="case-brief-v09 case-brief-active-v10">
            <a aria-label={`Explore the complete ${item.title} story`} className="case-brief-link-v10" href={item.url}>
                <div className="case-brief-visual-v09 case-preview-photo-v10">
                    <img alt={item.image_alt} src={item.image} loading="lazy" />
                    <span className="case-live-label-v10">{item.label}</span>
                </div>
                <div className="case-brief-info-v09">
                    <span className="case-brief-category-v09">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p className="case-preview-copy-v10">{item.summary}</p>
                    <span className="case-brief-cta-v10">
                        {item.cta_label} <span aria-hidden="true">↗</span>
                    </span>
                </div>
            </a>
        </article>
    );
}

function PairedPhotoCard({ item }) {
    return (
        <article className="case-pair-card-v30">
            <a aria-label={`Explore the complete ${item.title} journey`} className="case-pair-link-v30" href={item.url}>
                <div className="case-pair-photos-v30">
                    <figure className="case-pair-photo-v30">
                        <img alt={item.image_alt} loading="lazy" src={item.image} />
                        <span className="case-pair-tag-v30">BEFORE</span>
                    </figure>
                    <figure className="case-pair-photo-v30">
                        <img alt={item.secondary_image_alt} loading="lazy" src={item.secondary_image} />
                        <span className="case-pair-tag-v30">{item.secondary_image_label || 'AFTER'}</span>
                    </figure>
                </div>
                <div className="case-pair-info-v30">
                    <span className="case-pair-category-v30">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <span className="case-pair-cta-v30">
                        {item.cta_label} <span aria-hidden="true">↗</span>
                    </span>
                </div>
            </a>
        </article>
    );
}

function AnteriorCard({ item }) {
    return (
        <article aria-label={item.title} className="ant-card-v16">
            <a href={item.url} aria-label={`Explore ${item.title}`}>
                <div className="ant-card-image-v16">
                    <img src={item.image} alt={item.image_alt} loading="lazy" />
                    <span className="ant-card-tag-v16">{item.label}</span>
                </div>
                <div className="ant-card-info-v16">
                    <small>{item.category}</small>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <strong>{item.cta_label}</strong>
                </div>
            </a>
        </article>
    );
}

function PlaceholderCard({ item }) {
    return (
        <article aria-label={item.title} className="case-brief-v09">
            <div aria-hidden="true" className="case-brief-visual-v09">
                <span className="case-brief-circle-v09"></span>
                <span className="case-brief-index-v09">{item.label}</span>
            </div>
            <div className="case-brief-info-v09">
                <span className="case-brief-category-v09">{item.category}</span>
                <h3>{item.title}</h3>
                <span className="case-brief-notice-v09">{item.cta_label}</span>
            </div>
        </article>
    );
}

const layouts = {
    bilateral: BilateralCard,
    endodontic: EndodonticCard,
    illustration: IllustrationCard,
    'brief-photo': BriefPhotoCard,
    'paired-photo': PairedPhotoCard,
    anterior: AnteriorCard,
    placeholder: PlaceholderCard,
};

function CaseCard({ item }) {
    const Card = layouts[item.layout] ?? PlaceholderCard;
    return <Card item={item} />;
}

export default function CasesSection() {
    const { cases } = useSiteData();
    const featured = cases.filter((c) => c.section === 'featured');
    const more = cases.filter((c) => c.section === 'more');
    const documented = more.filter((c) => c.has_full_journey).length;

    return (
        <section className="section" id="cases" style={{ background: '#fbfcfa' }}>
            <div className="container">
                <div className="section-head">
                    <div>
                        <span className="eyebrow">CLINICAL CASES</span>
                        <h2>
                            Real clinical journeys.
                            <br />
                            Clearly documented.
                        </h2>
                    </div>
                    <p>A dedicated gallery separate from our publications, organized by specialty and using consented before-and-after clinical images.</p>
                </div>
                <div className="cases-grid">
                    {featured.map((item) => (
                        <CaseCard key={item.slug} item={item} />
                    ))}
                </div>
                {more.length > 0 && (
                    <>
                        <div className="case-new-header-v09">
                            <span className="eyebrow">MORE CLINICAL JOURNEYS</span>
                            <span className="case-new-caption-v09">{documented} documented journeys · more cases coming soon</span>
                        </div>
                        <div className="cases-additional-v09">
                            {more.map((item) => (
                                <CaseCard key={item.slug} item={item} />
                            ))}
                        </div>
                    </>
                )}
                <p style={{ fontSize: '11px', color: '#73838b', margin: '20px 0 0' }}>
                    Clinical cases show genuine clinical records published with patient authorization. Upcoming case tiles remain placeholders.
                </p>
            </div>
        </section>
    );
}
