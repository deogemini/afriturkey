import { useCallback, useEffect, useState } from 'react';
import { adminApi, toFormData } from '../api';
import Field from './Field';

/**
 * Generic list + edit screen for one admin resource.
 *
 * config: { title, intro, endpoint, canCreate, canDelete, columns: [{ key, label, render? }],
 *           fields: [field definitions], defaults: {}, fileFields: { inputName: 'modelColumn' }, itemLabel }
 */
export default function ResourcePage({ config }) {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);
    const [values, setValues] = useState({});
    const [files, setFiles] = useState({});
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);
    const [notice, setNotice] = useState(null);

    const load = useCallback(() => {
        setLoading(true);
        adminApi
            .get(config.endpoint)
            .then((res) => setRows(res.data))
            .finally(() => setLoading(false));
    }, [config.endpoint]);

    useEffect(load, [load]);

    const startEdit = (row) => {
        const initial = {};
        config.fields.forEach((f) => {
            if (f.type !== 'image' && f.type !== 'file') {
                const raw = row ? row[f.name] : (config.defaults?.[f.name] ?? (f.type === 'checkbox' ? false : ''));
                initial[f.name] = f.type === 'date' && raw ? String(raw).slice(0, 10) : raw;
            }
        });
        setValues(initial);
        setFiles({});
        setErrors({});
        setEditing(row ?? 'new');
    };

    const save = async (e) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});
        try {
            const form = toFormData(values, files);
            if (editing === 'new') {
                await adminApi.post(config.endpoint, form);
            } else {
                await adminApi.put(`${config.endpoint}/${editing.id}`, form);
            }
            setNotice(`${config.itemLabel ?? 'Item'} saved.`);
            setEditing(null);
            load();
        } catch (err) {
            setErrors(err.errors ?? {});
            if (!err.errors || !Object.keys(err.errors).length) {
                setNotice(err.message);
            }
        } finally {
            setSaving(false);
        }
    };

    const remove = async (row) => {
        if (!window.confirm(`Delete "${row[config.columns[0].key]}"? This cannot be undone.`)) {
            return;
        }
        await adminApi.del(`${config.endpoint}/${row.id}`);
        setNotice(`${config.itemLabel ?? 'Item'} deleted.`);
        load();
    };

    useEffect(() => {
        if (!notice) {
            return undefined;
        }
        const t = setTimeout(() => setNotice(null), 4000);
        return () => clearTimeout(t);
    }, [notice]);

    return (
        <div>
            <div className="adm-page-head">
                <div>
                    <h1>{config.title}</h1>
                    {config.intro && <p>{config.intro}</p>}
                </div>
                {config.canCreate && (
                    <button type="button" className="adm-btn" onClick={() => startEdit(null)}>
                        + Add {config.itemLabel?.toLowerCase() ?? 'item'}
                    </button>
                )}
            </div>
            {notice && (
                <div className="adm-notice" role="status">
                    {notice}
                </div>
            )}

            <div className="adm-card">
                {loading ? (
                    <p className="adm-muted">Loading…</p>
                ) : rows.length === 0 ? (
                    <p className="adm-muted">Nothing here yet.</p>
                ) : (
                    <div className="adm-table-wrap">
                        <table className="adm-table">
                            <thead>
                                <tr>
                                    {config.columns.map((c) => (
                                        <th key={c.key}>{c.label}</th>
                                    ))}
                                    <th aria-label="Actions"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row) => (
                                    <tr key={row.id}>
                                        {config.columns.map((c) => (
                                            <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>
                                        ))}
                                        <td className="adm-actions">
                                            <button type="button" className="adm-link" onClick={() => startEdit(row)}>
                                                Edit
                                            </button>
                                            {config.canDelete && (
                                                <button type="button" className="adm-link adm-danger" onClick={() => remove(row)}>
                                                    Delete
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {editing && (
                <div className="adm-drawer-backdrop" onClick={(e) => e.target === e.currentTarget && setEditing(null)}>
                    <form className="adm-drawer" onSubmit={save} noValidate>
                        <div className="adm-drawer-head">
                            <h2>{editing === 'new' ? `New ${config.itemLabel?.toLowerCase() ?? 'item'}` : `Edit ${config.itemLabel?.toLowerCase() ?? 'item'}`}</h2>
                            <button type="button" className="adm-close" aria-label="Close" onClick={() => setEditing(null)}>
                                ×
                            </button>
                        </div>
                        <div className="adm-form-grid">
                            {config.fields.map((field) => (
                                <Field
                                    key={field.name}
                                    field={{ ...field, disabled: field.readOnlyOnEdit && editing !== 'new' }}
                                    value={values[field.name]}
                                    error={errors[field.name]?.[0]}
                                    currentFile={editing !== 'new' && config.fileFields?.[field.name] ? editing[config.fileFields[field.name]] : null}
                                    onChange={(v) => setValues((s) => ({ ...s, [field.name]: v }))}
                                    onFile={(file) => setFiles((s) => ({ ...s, [field.name]: file }))}
                                />
                            ))}
                        </div>
                        <div className="adm-drawer-foot">
                            <button type="button" className="adm-btn adm-btn-ghost" onClick={() => setEditing(null)}>
                                Cancel
                            </button>
                            <button type="submit" className="adm-btn" disabled={saving}>
                                {saving ? 'Saving…' : 'Save'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
