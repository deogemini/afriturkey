import { useEffect, useState } from 'react';
import { adminApi } from '../api';
import ResourcePage from '../components/ResourcePage';

const pageField = (max) => ({ name: 'page', label: 'Magazine page', type: 'number', help: `The page the reader opens at (1–${max}).` });
const order = { name: 'sort_order', label: 'Display order', type: 'number', help: 'Lower numbers appear first.' };
const pad = (n) => String(n).padStart(3, '0');

function chaptersConfig(publication) {
    return {
        title: 'Chapters',
        intro: 'The issue navigator in the reader. Featured chapters also appear as the four chapter cards on the home page.',
        endpoint: `publications/${publication.id}/chapters`,
        itemLabel: 'Chapter',
        canCreate: true,
        canDelete: true,
        defaults: { page: 1, sort_order: 50, is_featured: false },
        columns: [
            { key: 'title', label: 'Title' },
            { key: 'page', label: 'Page', render: (r) => pad(r.page) },
            { key: 'description', label: 'Card text', render: (r) => r.description || <span className="adm-muted">—</span> },
            { key: 'is_featured', label: 'Home card', render: (r) => (r.is_featured ? <span className="adm-pill adm-pill-ok">Featured</span> : <span className="adm-muted">—</span>) },
        ],
        fields: [
            { name: 'title', label: 'Chapter title', wide: true },
            pageField(publication.page_count),
            order,
            { name: 'description', label: 'Short description', wide: true, help: 'Shown on the home page chapter card when featured.' },
            { name: 'is_featured', label: 'Feature on the home page', type: 'checkbox' },
        ],
    };
}

function articlesConfig(publication) {
    return {
        title: 'Articles',
        intro: 'Research papers and clinical case reports listed on the home page and in the reader’s navigator.',
        endpoint: `publications/${publication.id}/articles`,
        itemLabel: 'Article',
        canCreate: true,
        canDelete: true,
        defaults: { section: 'research', page: 1, sort_order: 50 },
        columns: [
            { key: 'title', label: 'Title' },
            { key: 'section', label: 'List', render: (r) => (r.section === 'research' ? 'Research' : 'Clinical case') },
            { key: 'category', label: 'Specialty' },
            { key: 'page', label: 'Page', render: (r) => pad(r.page) },
        ],
        fields: [
            { name: 'title', label: 'Article title', wide: true },
            {
                name: 'section',
                label: 'List',
                type: 'select',
                options: [
                    ['research', 'Scientific research'],
                    ['case', 'Clinical case report'],
                ],
            },
            { name: 'category', label: 'Specialty', help: 'e.g. Endodontics, Implantology' },
            pageField(publication.page_count),
            order,
        ],
    };
}

export default function MagazineContentPage() {
    const [publications, setPublications] = useState(null);
    const [selectedId, setSelectedId] = useState(null);
    const [tab, setTab] = useState('chapters');

    useEffect(() => {
        adminApi.get('publications').then((res) => {
            setPublications(res.data);
            setSelectedId(res.data[0]?.id ?? null);
        });
    }, []);

    if (!publications) {
        return <p className="adm-muted">Loading…</p>;
    }
    const publication = publications.find((p) => p.id === selectedId);
    if (!publication) {
        return <p className="adm-muted">There is no magazine issue yet.</p>;
    }

    return (
        <div>
            <div className="adm-toolbar">
                <div className="adm-tabs">
                    <button type="button" className={tab === 'chapters' ? 'is-active' : ''} onClick={() => setTab('chapters')}>
                        Chapters
                    </button>
                    <button type="button" className={tab === 'articles' ? 'is-active' : ''} onClick={() => setTab('articles')}>
                        Articles
                    </button>
                </div>
                {publications.length > 1 && (
                    <select aria-label="Magazine issue" value={selectedId} onChange={(e) => setSelectedId(Number(e.target.value))} style={{ maxWidth: 320 }}>
                        {publications.map((p) => (
                            <option key={p.id} value={p.id}>
                                {p.title} · Vol {p.volume} / Issue {p.issue}
                            </option>
                        ))}
                    </select>
                )}
            </div>
            {tab === 'chapters' ? (
                <ResourcePage key={`c-${publication.id}`} config={chaptersConfig(publication)} />
            ) : (
                <ResourcePage key={`a-${publication.id}`} config={articlesConfig(publication)} />
            )}
        </div>
    );
}
