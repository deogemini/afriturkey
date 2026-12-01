import { useCallback, useEffect, useRef, useState } from 'react';

const pad = (n, size = 2) => String(n).padStart(size, '0');

function IndexRow({ page, title, category, current, onSelect }) {
    return (
        <button
            className="magv18-index-row"
            type="button"
            aria-current={current ? 'page' : undefined}
            onClick={() => onSelect(page)}
        >
            <span className="magv18-page-tag">{pad(page, 3)}</span>
            <span className="magv18-index-text">
                <b>{title}</b>
                {category && <small>{category}</small>}
            </span>
            <span aria-hidden="true">↗</span>
        </button>
    );
}

/**
 * Interactive page-by-page reader for a magazine issue (ported from the concept's magv18 reader).
 */
export default function MagazineReader({ publication, request, onClose }) {
    const dialogRef = useRef(null);
    const scrollRef = useRef(null);
    const touch = useRef({ x: null, y: null });
    const pages = publication.pages;
    const total = pages.length;
    const [page, setPage] = useState(1);
    const [zoom, setZoom] = useState(false);
    const [tocOpen, setTocOpen] = useState(false);
    const [pageInput, setPageInput] = useState('1');

    const chapterTitle = useCallback(
        (n) => {
            let title = 'Cover';
            const byPage = [...publication.chapters].sort((a, b) => a.page - b.page);
            for (const chapter of byPage) {
                if (n >= chapter.page) {
                    title = chapter.title;
                } else {
                    break;
                }
            }
            return title;
        },
        [publication.chapters],
    );

    const showPage = useCallback(
        (n) => {
            let next = parseInt(n, 10);
            if (!Number.isFinite(next)) {
                next = page;
            }
            next = Math.max(1, Math.min(total, next));
            setPage(next);
            setPageInput(String(next));
            setZoom(false);
            if (scrollRef.current) {
                scrollRef.current.scrollTop = 0;
                scrollRef.current.scrollLeft = 0;
            }
        },
        [page, total],
    );

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) {
            return;
        }
        if (request) {
            setTocOpen(false);
            showPage(request.page);
            if (!dialog.open) {
                dialog.showModal();
            }
            document.body.dataset.magV18Open = 'true';
        } else if (dialog.open) {
            dialog.close();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [request]);

    useEffect(() => {
        if (!request) {
            return undefined;
        }
        const onKey = (e) => {
            if (!dialogRef.current?.open) {
                return;
            }
            if (e.key === 'Escape') {
                onClose();
                return;
            }
            if (document.activeElement?.id === 'magv18-page-input' && e.key !== 'Enter') {
                return;
            }
            const moves = { ArrowRight: page + 1, ArrowLeft: page - 1, Home: 1, End: total };
            if (e.key in moves) {
                e.preventDefault();
                e.stopImmediatePropagation();
                showPage(moves[e.key]);
            }
        };
        document.addEventListener('keydown', onKey, true);
        return () => document.removeEventListener('keydown', onKey, true);
    }, [request, page, total, showPage, onClose]);

    const handleClose = () => {
        delete document.body.dataset.magV18Open;
        setTocOpen(false);
        onClose();
    };

    const research = publication.articles.filter((a) => a.section === 'research');
    const cases = publication.articles.filter((a) => a.section === 'case');
    const selectFromToc = (n) => {
        setTocOpen(false);
        showPage(n);
    };

    return (
        <dialog
            id="magv18-reader"
            ref={dialogRef}
            aria-label="AfriTurkiye Clinical Magazine interactive reader"
            className="magv18-reader"
            onClose={handleClose}
            onClick={(e) => e.target === dialogRef.current && handleClose()}
        >
            <div className="magv18-dialog-shell">
                <header className="magv18-dialog-header">
                    <div className="magv18-dialog-title">
                        <span>AFRITURKIYE · CLINICAL MAGAZINE</span>
                        <strong>
                            Volume {pad(publication.volume)} / Issue {pad(publication.issue)} <em>·</em> {publication.published_label}
                        </strong>
                    </div>
                    <div className="magv18-top-actions">
                        {publication.pdf_url && (
                            <a className="magv18-pdf-btn" href={publication.pdf_url} download aria-label="Download original magazine PDF">
                                ↓ <span>PDF</span>
                            </a>
                        )}
                        <button type="button" aria-label="Close magazine reader" className="magv18-close-btn" onClick={handleClose}>
                            ✕
                        </button>
                    </div>
                </header>
                <div className="magv18-reader-main">
                    <aside className={`magv18-toc${tocOpen ? ' magv18-toc-open' : ''}`} id="magv18-toc">
                        <div className="magv18-toc-title">
                            <span>ISSUE NAVIGATOR</span>
                            <button type="button" aria-label="Hide issue navigator" onClick={() => setTocOpen(false)}>
                                ✕
                            </button>
                        </div>
                        <div className="magv18-toc-section-title">Chapters</div>
                        {publication.chapters.map((c) => (
                            <IndexRow key={`c-${c.page}`} page={c.page} title={c.title} current={c.page === page} onSelect={selectFromToc} />
                        ))}
                        <div className="magv18-toc-section-title">Research highlights</div>
                        {research.map((a) => (
                            <IndexRow key={`r-${a.page}`} {...a} current={a.page === page} onSelect={selectFromToc} />
                        ))}
                        <div className="magv18-toc-section-title">Featured cases</div>
                        {cases.map((a) => (
                            <IndexRow key={`k-${a.page}`} {...a} current={a.page === page} onSelect={selectFromToc} />
                        ))}
                    </aside>
                    <div className="magv18-reader-content">
                        <div className="magv18-reader-toolbar">
                            <button type="button" className="magv18-toolbar-btn" onClick={() => setTocOpen((v) => !v)}>
                                ☰ Contents
                            </button>
                            <span className="magv18-chapter-label" aria-live="polite">
                                {chapterTitle(page)}
                            </span>
                            <div className="magv18-page-picker">
                                <label htmlFor="magv18-page-input">Page</label>
                                <input
                                    id="magv18-page-input"
                                    type="number"
                                    min="1"
                                    max={total}
                                    inputMode="numeric"
                                    value={pageInput}
                                    onChange={(e) => setPageInput(e.target.value)}
                                    onBlur={() => showPage(pageInput)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            showPage(pageInput);
                                            e.currentTarget.blur();
                                        }
                                    }}
                                />
                                <span>/ {total}</span>
                            </div>
                            <button
                                type="button"
                                className="magv18-toolbar-btn"
                                aria-label={zoom ? 'Fit whole magazine page' : 'Enlarge magazine page'}
                                onClick={() => setZoom((v) => !v)}
                            >
                                {zoom ? '⌕ Fit page' : '⌕ Zoom'}
                            </button>
                        </div>
                        <div className="magv18-page-stage">
                            <button type="button" className="magv18-step-arrow" aria-label="Previous magazine page" disabled={page === 1} onClick={() => showPage(page - 1)}>
                                ‹
                            </button>
                            <div
                                className="magv18-page-scroll"
                                id="magv18-page-scroll"
                                ref={scrollRef}
                                onTouchStart={(e) => {
                                    if (e.touches.length === 1) {
                                        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                                    }
                                }}
                                onTouchEnd={(e) => {
                                    const { x, y } = touch.current;
                                    touch.current = { x: null, y: null };
                                    if (x === null || e.changedTouches.length !== 1) {
                                        return;
                                    }
                                    const dx = e.changedTouches[0].clientX - x;
                                    const dy = e.changedTouches[0].clientY - y;
                                    if (!zoom && Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                                        showPage(page + (dx < 0 ? 1 : -1));
                                    }
                                }}
                            >
                                {request && (
                                    <img
                                        src={pages[page - 1]}
                                        className={zoom ? 'magv18-zoomed' : undefined}
                                        alt={`AfriTurkiye Clinical Magazine original page ${page} of ${total}: ${chapterTitle(page)}`}
                                        width="1102"
                                        height="1558"
                                        onClick={() => setZoom((v) => !v)}
                                    />
                                )}
                            </div>
                            <button type="button" className="magv18-step-arrow" aria-label="Next magazine page" disabled={page === total} onClick={() => showPage(page + 1)}>
                                ›
                            </button>
                        </div>
                        <div className="magv18-reader-footer">
                            <span>
                                {pad(page)} / {total}
                            </span>
                            <input type="range" min="1" max={total} value={page} aria-label="Select magazine page" onChange={(e) => showPage(e.target.value)} />
                            <span className="magv18-swipe-tip">Tap page to zoom · Swipe / ← → to turn pages</span>
                        </div>
                    </div>
                </div>
            </div>
        </dialog>
    );
}
