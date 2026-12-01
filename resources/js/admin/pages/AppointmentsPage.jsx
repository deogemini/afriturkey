import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminApi } from '../api';
import StatusPill, { STATUS_LABELS } from '../components/StatusPill';

const formatDate = (iso) => (iso ? new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—');

function RequestDrawer({ request, onClose, onSaved, onDeleted }) {
    const [status, setStatus] = useState(request.status);
    const [notes, setNotes] = useState(request.admin_notes ?? '');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const save = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await adminApi.put(`appointment-requests/${request.id}`, { status, admin_notes: notes });
            onSaved();
        } catch (err) {
            setError(err.errors?.status?.[0] ?? err.message);
        } finally {
            setSaving(false);
        }
    };

    const remove = async () => {
        if (window.confirm(`Delete the request from ${request.name}? This cannot be undone.`)) {
            await adminApi.del(`appointment-requests/${request.id}`);
            onDeleted();
        }
    };

    return (
        <div className="adm-drawer-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <form className="adm-drawer" onSubmit={save}>
                <div className="adm-drawer-head">
                    <h2>{request.name}</h2>
                    <button type="button" className="adm-close" aria-label="Close" onClick={onClose}>
                        ×
                    </button>
                </div>
                <dl className="adm-detail">
                    <dt>Received</dt>
                    <dd>{formatDate(request.created_at)}</dd>
                    <dt>Phone</dt>
                    <dd>
                        <a href={`tel:${request.phone}`}>{request.phone}</a> ·{' '}
                        <a href={`https://wa.me/${request.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer">
                            WhatsApp ↗
                        </a>
                    </dd>
                    <dt>Email</dt>
                    <dd>
                        <a href={`mailto:${request.email}`}>{request.email}</a>
                    </dd>
                    <dt>Patient notes</dt>
                    <dd className="adm-pre">{request.notes || <span className="adm-muted">None</span>}</dd>
                    <dt>First handled</dt>
                    <dd>{formatDate(request.contacted_at)}</dd>
                </dl>
                <div className="adm-form-grid">
                    <div className="adm-field adm-wide">
                        <label htmlFor="req-status">Status</label>
                        <select id="req-status" value={status} onChange={(e) => setStatus(e.target.value)}>
                            {Object.entries(STATUS_LABELS).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="adm-field adm-wide">
                        <label htmlFor="req-notes">Internal notes</label>
                        <textarea id="req-notes" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Call outcome, booked date, follow-up…" />
                        <small className="adm-help">Only visible to staff.</small>
                    </div>
                </div>
                {error && <p className="adm-error">{error}</p>}
                <div className="adm-drawer-foot">
                    <button type="button" className="adm-btn adm-btn-danger-ghost" onClick={remove}>
                        Delete
                    </button>
                    <button type="submit" className="adm-btn" disabled={saving}>
                        {saving ? 'Saving…' : 'Save'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default function AppointmentsPage() {
    const [params, setParams] = useSearchParams();
    const status = params.get('status') ?? '';
    const page = Number(params.get('page') ?? 1);
    const [search, setSearch] = useState(params.get('search') ?? '');
    const [result, setResult] = useState(null);
    const [selected, setSelected] = useState(null);

    const load = useCallback(() => {
        const query = new URLSearchParams({ page: String(page) });
        if (status) {
            query.set('status', status);
        }
        if (params.get('search')) {
            query.set('search', params.get('search'));
        }
        adminApi.get(`appointment-requests?${query}`).then(setResult);
    }, [page, status, params]);

    useEffect(load, [load]);

    const setFilter = (next) => {
        const merged = new URLSearchParams(params);
        Object.entries(next).forEach(([k, v]) => (v ? merged.set(k, v) : merged.delete(k)));
        if (!('page' in next)) {
            merged.delete('page');
        }
        setParams(merged);
    };

    return (
        <div>
            <div className="adm-page-head">
                <div>
                    <h1>Appointment requests</h1>
                    <p>Requests sent from the website’s “Request an Appointment” form.</p>
                </div>
            </div>
            <div className="adm-toolbar">
                <div className="adm-tabs">
                    {[['', 'All'], ...Object.entries(STATUS_LABELS)].map(([value, label]) => (
                        <button key={value} type="button" className={status === value ? 'is-active' : ''} onClick={() => setFilter({ status: value })}>
                            {label}
                        </button>
                    ))}
                </div>
                <form
                    className="adm-search"
                    onSubmit={(e) => {
                        e.preventDefault();
                        setFilter({ search });
                    }}
                >
                    <input type="search" placeholder="Search name, email or phone" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search requests" />
                    <button type="submit" className="adm-btn adm-btn-ghost">
                        Search
                    </button>
                </form>
            </div>
            <div className="adm-card">
                {!result ? (
                    <p className="adm-muted">Loading…</p>
                ) : result.data.length === 0 ? (
                    <p className="adm-muted">No requests match this view.</p>
                ) : (
                    <div className="adm-table-wrap">
                        <table className="adm-table adm-table-click">
                            <thead>
                                <tr>
                                    <th>Received</th>
                                    <th>Name</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Notes</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {result.data.map((r) => (
                                    <tr key={r.id} onClick={() => setSelected(r)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setSelected(r)}>
                                        <td>{formatDate(r.created_at)}</td>
                                        <td>{r.name}</td>
                                        <td>{r.phone}</td>
                                        <td>{r.email}</td>
                                        <td className="adm-truncate">{r.notes}</td>
                                        <td>
                                            <StatusPill status={r.status} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {result && result.last_page > 1 && (
                    <div className="adm-pager">
                        <button type="button" className="adm-btn adm-btn-ghost" disabled={page <= 1} onClick={() => setFilter({ page: String(page - 1) })}>
                            ← Previous
                        </button>
                        <span>
                            Page {result.current_page} of {result.last_page} · {result.total} requests
                        </span>
                        <button type="button" className="adm-btn adm-btn-ghost" disabled={page >= result.last_page} onClick={() => setFilter({ page: String(page + 1) })}>
                            Next →
                        </button>
                    </div>
                )}
            </div>
            {selected && (
                <RequestDrawer
                    key={selected.id}
                    request={selected}
                    onClose={() => setSelected(null)}
                    onSaved={() => {
                        setSelected(null);
                        load();
                    }}
                    onDeleted={() => {
                        setSelected(null);
                        load();
                    }}
                />
            )}
        </div>
    );
}
