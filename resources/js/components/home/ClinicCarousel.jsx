import { useCallback, useEffect, useRef, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

/**
 * Auto-advancing clinic photo gallery; pauses on hover, focus, when off-screen or for reduced motion.
 */
export default function ClinicCarousel({ slides }) {
    const ref = useRef(null);
    const touchX = useRef(null);
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [hovering, setHovering] = useState(false);
    const [focused, setFocused] = useState(false);
    const [visible, setVisible] = useState(true);
    const [restartKey, setRestartKey] = useState(0);
    const count = slides.length;

    const go = useCallback((n) => setIndex(((n % count) + count) % count), [count]);
    const manual = (n) => {
        go(n);
        setRestartKey((k) => k + 1);
    };

    useEffect(() => {
        if (!ref.current || !('IntersectionObserver' in window)) {
            return undefined;
        }
        const observer = new IntersectionObserver((entries) => setVisible(entries[0]?.isIntersecting ?? true), { threshold: 0.1 });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (count < 2 || paused || hovering || focused || !visible || reduced) {
            return undefined;
        }
        const id = setInterval(() => {
            if (!document.hidden) {
                setIndex((i) => (i + 1) % count);
            }
        }, 5500);
        return () => clearInterval(id);
    }, [count, paused, hovering, focused, visible, restartKey]);

    if (!count) {
        return <div className="clinic-carousel" />;
    }

    return (
        <div
            ref={ref}
            aria-label="AfriTurkiye clinic photo gallery"
            aria-roledescription="carousel"
            className="clinic-carousel"
            id="clinic-carousel"
            role="region"
            tabIndex={0}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onFocus={() => setFocused(true)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
            onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    manual(index + 1);
                }
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    manual(index - 1);
                }
            }}
            onTouchStart={(e) => {
                touchX.current = e.changedTouches[0].screenX;
            }}
            onTouchEnd={(e) => {
                if (touchX.current === null) {
                    return;
                }
                const distance = e.changedTouches[0].screenX - touchX.current;
                if (Math.abs(distance) > 48) {
                    manual(index + (distance < 0 ? 1 : -1));
                }
                touchX.current = null;
            }}
        >
            <div aria-live="off" className="slides">
                {slides.map((slide, i) => (
                    <figure
                        key={slide.image}
                        aria-label={`Photo ${i + 1} of ${count}: ${slide.aria_label}`}
                        aria-hidden={i !== index}
                        className={`clinic-slide${i === index ? ' is-active' : ''}`}
                        data-index={i}
                    >
                        <img
                            alt={slide.image_alt}
                            className="clinic-photo"
                            decoding="async"
                            fetchPriority={i === 0 ? 'high' : undefined}
                            loading="eager"
                            src={slide.image}
                        />
                    </figure>
                ))}
            </div>
            <div className="carousel-topline">
                <span className="gallery-spark">✦</span> INSIDE AFRITURKIYE
            </div>
            <div className="carousel-bottom">
                <div className="carousel-caption">
                    <b>{slides[index].title}</b>
                    <small>
                        {pad(index + 1)} / {pad(count)} · Facilities &amp; technology
                    </small>
                </div>
                <div className="carousel-navigation">
                    <button aria-label="Previous photograph" className="slide-arrow" type="button" onClick={() => manual(index - 1)}>
                        ‹
                    </button>
                    <div aria-label="Choose a clinic photograph" className="slide-dots">
                        {slides.map((slide, i) => (
                            <button
                                key={slide.image}
                                aria-current={i === index}
                                aria-label={slide.dot_label}
                                className={`slide-dot${i === index ? ' is-active' : ''}`}
                                type="button"
                                onClick={() => manual(i)}
                            />
                        ))}
                    </div>
                    <button aria-label="Next photograph" className="slide-arrow" type="button" onClick={() => manual(index + 1)}>
                        ›
                    </button>
                    <button
                        aria-label={paused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
                        aria-pressed={paused}
                        className="slide-pause"
                        type="button"
                        onClick={() => setPaused((v) => !v)}
                    >
                        {paused ? '▶' : 'Ⅱ'}
                    </button>
                </div>
            </div>
        </div>
    );
}
