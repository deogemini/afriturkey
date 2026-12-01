import { useMagazine } from '../../context/MagazineContext';

const pad = (n, size = 2) => String(n).padStart(size, '0');

function ArticleRow({ article, onOpen }) {
    return (
        <button className="magv18-index-row" type="button" onClick={() => onOpen(article.page)}>
            <span className="magv18-page-tag">{pad(article.page, 3)}</span>
            <span className="magv18-index-text">
                <b>{article.title}</b>
                <small>{article.category}</small>
            </span>
            <span aria-hidden="true">↗</span>
        </button>
    );
}

const pageRange = (items) => (items.length ? `${Math.min(...items.map((a) => a.page))}–${Math.max(...items.map((a) => a.page))}` : '');

export default function PublicationsSection() {
    const { openMagazine, publication } = useMagazine();

    if (!publication) {
        return null;
    }

    const research = publication.articles.filter((a) => a.section === 'research');
    const cases = publication.articles.filter((a) => a.section === 'case');
    const featuredChapters = publication.chapters.filter((c) => c.is_featured);
    const year = publication.published_on.slice(0, 4);
    const month = publication.published_label.split(' ')[0];

    return (
        <section className="section publications magv18" id="publications">
            <div className="container">
                <div className="section-head magv18-section-header">
                    <div>
                        <span className="eyebrow">AFRITURKIYE · THE KNOWLEDGE LIBRARY</span>
                        <h2>
                            Clinical Magazine
                            <br />
                            &amp; Publications.
                        </h2>
                    </div>
                    <p>Research, carefully documented clinical experiences and practical patient education — discover our first issue in an interactive reader.</p>
                </div>
                <div className="magv18-spotlight">
                    <button
                        type="button"
                        className="magv18-cover-button"
                        aria-label={`Read ${publication.title}, ${publication.published_label} issue`}
                        onClick={() => openMagazine(1)}
                    >
                        <img src={publication.cover_image} alt={`Cover of ${publication.title} — Volume ${pad(publication.volume)}, Issue ${pad(publication.issue)}`} />
                        <span className="magv18-cover-peek">
                            OPEN THE ISSUE <span aria-hidden="true">↗</span>
                        </span>
                    </button>
                    <div className="magv18-spotlight-copy">
                        <div className="magv18-brow">{publication.headline}</div>
                        <h3>
                            Clinical knowledge.
                            <br />
                            <em>Better outcomes.</em>
                        </h3>
                        <p className="magv18-editorial">{publication.description}</p>
                        <div className="magv18-stats">
                            <span>
                                <b>
                                    {pad(publication.volume)} / {pad(publication.issue)}
                                </b>{' '}
                                Vol / Issue
                            </span>
                            <span>
                                <b>{publication.page_count}</b> Pages
                            </span>
                            <span>
                                <b>{year}</b> {month}
                            </span>
                        </div>
                        <div className="magv18-actions">
                            <button className="magv18-primary" type="button" onClick={() => openMagazine(1)}>
                                Read the interactive issue <span aria-hidden="true">↗</span>
                            </button>
                            {publication.pdf_url && (
                                <a className="magv18-outline" href={publication.pdf_url} download>
                                    Download original PDF ↓
                                </a>
                            )}
                        </div>
                        <p className="magv18-editor-note">
                            Read page by page, browse the contents, explore highlighted articles and zoom in for detail. Original magazine pages are preserved, not
                            rewritten.
                        </p>
                    </div>
                </div>
                <div className="magv18-chapter-row" aria-label="Explore magazine sections">
                    {featuredChapters.map((chapter, i) => (
                        <button key={chapter.page} className="magv18-feature-card" type="button" onClick={() => openMagazine(chapter.page)}>
                            <span>
                                CHAPTER {pad(i + 1)} <b>Pg {pad(chapter.page, 3)}</b>
                            </span>
                            <h4>{chapter.title.replace('Technology & ', '')}</h4>
                            <p>{chapter.description}</p>
                            <i aria-hidden="true">↗</i>
                        </button>
                    ))}
                </div>
                <div className="magv18-library-grid">
                    <div className="magv18-library-pane">
                        <div className="magv18-pane-label">FROM THE MAGAZINE · PAGES {pageRange(research)}</div>
                        <h3>
                            Scientific research,
                            <br />
                            across specialties.
                        </h3>
                        <p className="magv18-pane-lede">
                            Explore the six studies featured in this issue. Three address root-canal obturation and three examine orthodontic attachment bonding and
                            enamel pretreatment.
                        </p>
                        <div className="magv18-article-list">
                            {research.map((article) => (
                                <ArticleRow key={article.page} article={article} onOpen={openMagazine} />
                            ))}
                        </div>
                        <p className="magv18-citation-note">
                            Featured in the AfriTurkiye Clinical Magazine; inclusion in this issue is not a claim of external peer-reviewed journal publication.
                        </p>
                    </div>
                    <div className="magv18-library-pane magv18-cases-pane">
                        <div className="magv18-pane-label">REAL CLINICAL WORK · PAGES {pageRange(cases)}</div>
                        <h3>
                            Clinical stories,
                            <br />
                            documented in depth.
                        </h3>
                        <p className="magv18-pane-lede">
                            {cases.length} case reports explore surgical, implant, orthodontic and restorative decisions with original clinical documentation.
                        </p>
                        <div className="magv18-article-list">
                            {cases.map((article) => (
                                <ArticleRow key={article.page} article={article} onOpen={openMagazine} />
                            ))}
                        </div>
                    </div>
                </div>
                <div className="magv18-edition-footer">
                    <div>
                        <span>ISSUE ARCHIVE</span>
                        <strong>
                            Volume {pad(publication.volume)} · Issue {pad(publication.issue)}
                        </strong>
                        <p>Additional editions can be added to the library as they are released.</p>
                    </div>
                    <button type="button" className="magv18-outline" onClick={() => openMagazine(2)}>
                        Browse complete contents →
                    </button>
                </div>
            </div>
        </section>
    );
}
