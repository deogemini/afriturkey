/**
 * Image viewers for the clinical-journey pages. Each initializer wires the dialog markup that lives
 * inside the generated page component and returns a cleanup function (listeners are bound to an
 * AbortController so React can tear them down on unmount).
 */

function addSwipe(element, onSwipe, signal, { threshold = 55, ratio = 1.3 } = {}) {
    let startX = null;
    let startY = null;
    element.addEventListener(
        'touchstart',
        (e) => {
            if (e.touches.length !== 1) {
                return;
            }
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        },
        { passive: true, signal },
    );
    element.addEventListener(
        'touchend',
        (e) => {
            if (startX === null || !e.changedTouches.length) {
                return;
            }
            const dx = e.changedTouches[0].clientX - startX;
            const dy = e.changedTouches[0].clientY - startY;
            if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy) * ratio) {
                onSwipe(dx < 0 ? 1 : -1);
            }
            startX = null;
            startY = null;
        },
        { passive: true, signal },
    );
}

function arrowKeys(dialog, move, signal) {
    dialog.addEventListener(
        'keydown',
        (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                move(1);
            }
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                move(-1);
            }
        },
        { signal },
    );
}

function closeOnBackdrop(dialog, signal) {
    dialog.addEventListener('click', (e) => e.target === dialog && dialog.close(), { signal });
}

/** All-on-4 (v10) and All-on-5 (v11) chapter photo viewers. */
export function initChapterLightbox(root, suffix) {
    const controller = new AbortController();
    const { signal } = controller;
    const dialog = root.querySelector(`#case-lightbox-${suffix}`);
    const buttons = [...root.querySelectorAll('.case-photo-btn-v10')];
    if (!dialog || !buttons.length) {
        return () => controller.abort();
    }
    const image = dialog.querySelector(`#case-lightbox-image-${suffix}`);
    const caption = dialog.querySelector(`#case-lightbox-caption-${suffix}`);
    let active = 0;
    const show = (i) => {
        active = (i + buttons.length) % buttons.length;
        const button = buttons[active];
        const img = button.querySelector('img');
        image.src = img.src;
        image.alt = img.alt;
        caption.textContent = button.closest('figure')?.querySelector('figcaption')?.firstChild?.textContent?.trim() ?? img.alt;
        if (!dialog.open) {
            dialog.showModal();
        }
    };
    buttons.forEach((b, i) => b.addEventListener('click', () => show(i), { signal }));
    dialog.querySelector('.case-lightbox-close-v10')?.addEventListener('click', () => dialog.close(), { signal });
    dialog.querySelector(`#case-lightbox-prev-${suffix}`)?.addEventListener('click', () => show(active - 1), { signal });
    dialog.querySelector(`#case-lightbox-next-${suffix}`)?.addEventListener('click', () => show(active + 1), { signal });
    closeOnBackdrop(dialog, signal);
    arrowKeys(dialog, (d) => show(active + d), signal);
    return () => {
        controller.abort();
        if (dialog.open) {
            dialog.close();
        }
    };
}

/** Tooth 11 endodontic journey: every clinical photo becomes zoomable. */
export function initEndodonticLightbox(root) {
    const controller = new AbortController();
    const { signal } = controller;
    const dialog = root.querySelector('#endo-lightbox-v14');
    const photos = [...root.querySelectorAll('.endo-hero-visual-v12 img, .endo-step-photo-v13, .endo-real-photo-v13 img')];
    if (!dialog || !photos.length) {
        return () => controller.abort();
    }
    const photo = dialog.querySelector('#endo-lightbox-image-v14');
    const caption = dialog.querySelector('#endo-lightbox-caption-v14');
    const counter = dialog.querySelector('#endo-lightbox-counter-v14');
    let active = 0;
    let opener = null;
    const captionFor = (img) => {
        const stage = img.closest('.endo-step-v12');
        const sub = stage?.querySelector('.endo-step-caption-v13')?.textContent?.trim();
        const compare = img.closest('.endo-compare-v12');
        return sub || compare?.querySelector('h3')?.textContent?.trim() || img.alt || 'Original clinical photograph';
    };
    const show = (n) => {
        active = (n + photos.length) % photos.length;
        const source = photos[active];
        photo.src = source.currentSrc || source.src;
        photo.alt = source.alt;
        caption.textContent = captionFor(source);
        counter.textContent = `Photo ${active + 1} of ${photos.length} · Tap × to return`;
    };
    const open = (n) => {
        opener = photos[n];
        show(n);
        if (!dialog.open) {
            dialog.showModal();
        }
        dialog.querySelector('#endo-lightbox-close-v14')?.focus();
    };
    photos.forEach((img, n) => {
        img.classList.add('endo-zoomable-v14');
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-haspopup', 'dialog');
        img.setAttribute('aria-label', `Enlarge photograph: ${img.alt || `Photo ${n + 1}`}`);
        img.setAttribute('title', 'Click or tap to view full photo');
        img.addEventListener('click', () => open(n), { signal });
        img.addEventListener(
            'keydown',
            (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open(n);
                }
            },
            { signal },
        );
    });
    let hint = null;
    const firstLabel = root.querySelector('.endo-photo-label-v12');
    if (firstLabel && !firstLabel.querySelector('.endo-enlarge-hint-v14')) {
        hint = document.createElement('span');
        hint.className = 'endo-enlarge-hint-v14';
        hint.textContent = '⤢ Tap any clinical photo to see the full image';
        firstLabel.appendChild(hint);
    }
    dialog.querySelector('#endo-lightbox-close-v14')?.addEventListener('click', () => dialog.close(), { signal });
    dialog.querySelector('#endo-lightbox-prev-v14')?.addEventListener('click', () => show(active - 1), { signal });
    dialog.querySelector('#endo-lightbox-next-v14')?.addEventListener('click', () => show(active + 1), { signal });
    closeOnBackdrop(dialog, signal);
    arrowKeys(dialog, (d) => show(active + d), signal);
    dialog.addEventListener(
        'close',
        () => {
            photo.removeAttribute('src');
            if (opener?.isConnected) {
                opener.focus({ preventScroll: true });
            }
        },
        { signal },
    );
    addSwipe(dialog.querySelector('#endo-lightbox-viewport-v14'), (d) => show(active + d), signal);
    return () => {
        controller.abort();
        hint?.remove();
        if (dialog.open) {
            dialog.close();
        }
    };
}

/**
 * Shared viewer for galleries whose triggers carry a numeric data attribute (bilateral and anterior cases).
 */
function initIndexedGallery(root, config) {
    const controller = new AbortController();
    const { signal } = controller;
    const dialog = root.querySelector(config.dialog);
    if (!dialog) {
        return () => controller.abort();
    }
    const slides = config.slides();
    const triggers = [...root.querySelectorAll(`[${config.indexAttr}]`)];
    const img = dialog.querySelector(config.image);
    const caption = dialog.querySelector(config.caption);
    const counter = dialog.querySelector(config.counter);
    const closeButton = dialog.querySelector(config.close);
    let index = 0;
    let lastFocus = null;
    const update = (i) => {
        index = (i + slides.length) % slides.length;
        img.src = slides[index].src || '';
        img.alt = slides[index].caption;
        caption.textContent = slides[index].caption;
        counter.textContent = `${config.counterLabel} ${index + 1} of ${slides.length}`;
    };
    triggers.forEach((trigger) =>
        trigger.addEventListener(
            'click',
            () => {
                lastFocus = trigger;
                update(Number(trigger.getAttribute(config.indexAttr)));
                if (!dialog.open) {
                    dialog.showModal();
                }
                closeButton?.focus();
            },
            { signal },
        ),
    );
    closeButton?.addEventListener('click', () => dialog.close(), { signal });
    dialog.querySelector(config.prev)?.addEventListener('click', () => update(index - 1), { signal });
    dialog.querySelector(config.next)?.addEventListener('click', () => update(index + 1), { signal });
    closeOnBackdrop(dialog, signal);
    arrowKeys(dialog, (d) => update(index + d), signal);
    dialog.addEventListener(
        'close',
        () => {
            img.removeAttribute('src');
            if (lastFocus?.isConnected) {
                lastFocus.focus({ preventScroll: true });
            }
        },
        { signal },
    );
    addSwipe(dialog.querySelector(config.viewport), (d) => update(index + d), signal, { threshold: config.swipe ?? 55, ratio: 1.25 });
    return () => {
        controller.abort();
        if (dialog.open) {
            dialog.close();
        }
    };
}

/** Bilateral posterior implant case. The comparison photo is the case card image from the database. */
export function initBilateralLightbox(root, comparisonImage) {
    const captions = [
        'Before & after: true clinical comparison',
        'Pre-treatment occlusal view · Missing teeth 36 and 46',
        'CBCT planning · Bilateral mandibular sites',
        'Healing abutments in positions 36 and 46',
        'Digital scan and laboratory record',
        'Final screw-retained zirconia crowns',
        'Panoramic radiograph of the two implants',
    ];
    return initIndexedGallery(root, {
        dialog: '#bila-lightbox-v15',
        indexAttr: 'data-bila-index',
        image: '#bila-lightbox-image-v15',
        caption: '#bila-lightbox-caption-v15',
        counter: '#bila-lightbox-counter-v15',
        close: '#bila-lightbox-close-v15',
        prev: '#bila-lightbox-prev-v15',
        next: '#bila-lightbox-next-v15',
        viewport: '#bila-lightbox-viewport-v15',
        counterLabel: 'Photo',
        slides: () =>
            captions.map((caption, i) => ({
                caption,
                src: i === 0 ? comparisonImage || root.querySelector('[data-bila-index="0"] img')?.src : root.querySelector(`[data-bila-image="${i}"]`)?.src,
            })),
    });
}

/** Same-day anterior implant case. */
export function initAnteriorLightbox(root) {
    const captions = [
        'Before and four-month follow-up — provisional restoration only',
        'Original pre-treatment photograph: fractured tooth 11',
        'Radiographic image supplied in the clinical report (Figure 2)',
        'Original case radiograph: immediate implant placement',
        'Original E.max crown modified into a screw-retained temporary',
        'Same-day screw-retained provisional: immediate postoperative photograph',
        'More-than-four-month soft-tissue review — still a provisional crown',
    ];
    return initIndexedGallery(root, {
        dialog: '#ant-modal-v16',
        indexAttr: 'data-ant-index',
        image: '#ant-modal-img-v16',
        caption: '#ant-modal-caption-v16',
        counter: '#ant-modal-counter-v16',
        close: '#ant-modal-close-v16',
        prev: '#ant-modal-prev-v16',
        next: '#ant-modal-next-v16',
        viewport: '#ant-modal-viewport-v16',
        counterLabel: 'Image',
        swipe: 50,
        slides: () => {
            const sources = Array.from({ length: captions.length }, () => null);
            root.querySelectorAll('[data-ant-index]').forEach((node) => {
                const i = Number(node.getAttribute('data-ant-index'));
                const src = node.querySelector('img')?.src;
                if (src && !sources[i]) {
                    sources[i] = src;
                }
            });
            return captions.map((caption, i) => ({ caption, src: sources[i] }));
        },
    });
}
