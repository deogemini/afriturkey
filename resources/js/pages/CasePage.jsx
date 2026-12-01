import { useEffect, useRef } from 'react';
import useDocumentTitle from '../hooks/useDocumentTitle';

/**
 * Hosts a generated clinical-journey page and wires its image viewer once it is in the DOM.
 *
 * @param {{ component: Function, title: string, initLightbox?: (root: HTMLElement) => () => void }} props
 */
export default function CasePage({ component: Content, title, initLightbox }) {
    const rootRef = useRef(null);
    useDocumentTitle(title);

    useEffect(() => {
        if (!initLightbox || !rootRef.current) {
            return undefined;
        }
        return initLightbox(rootRef.current);
    }, [initLightbox]);

    return (
        <div ref={rootRef} className="page-shell">
            <Content />
        </div>
    );
}
