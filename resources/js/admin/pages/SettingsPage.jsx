import { useEffect, useState } from 'react';
import { adminApi, toFormData } from '../api';
import Field from '../components/Field';

const groups = [
    [
        'Clinic',
        [
            { name: 'clinic_name', label: 'Clinic name', wide: true },
            { name: 'tagline', label: 'Top bar tagline', wide: true },
            { name: 'footer_text', label: 'Footer text', type: 'textarea', wide: true },
            { name: 'logo_file', label: 'Logo', type: 'image', wide: true, help: 'Leave empty to keep the current logo.' },
        ],
    ],
    [
        'Contact',
        [
            { name: 'phone', label: 'Phone (displayed)' },
            { name: 'phone_href', label: 'Phone link', help: 'e.g. tel:+255679505500' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'whatsapp_url', label: 'WhatsApp link', help: 'e.g. https://wa.me/255679505500' },
        ],
    ],
    [
        'Location',
        [
            { name: 'building', label: 'Building' },
            { name: 'area', label: 'Area' },
            { name: 'address_line_1', label: 'Address line 1', wide: true },
            { name: 'address_line_2', label: 'Address line 2', wide: true },
            { name: 'maps_search_url', label: 'Google Maps link', wide: true },
            { name: 'maps_directions_url', label: 'Google Maps directions link', wide: true },
            { name: 'maps_embed_url', label: 'Google Maps embed URL', wide: true },
        ],
    ],
];

export default function SettingsPage() {
    const [values, setValues] = useState(null);
    const [logo, setLogo] = useState(null);
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);
    const [notice, setNotice] = useState('');

    useEffect(() => {
        adminApi.get('settings').then((res) => setValues(res.data));
    }, []);

    if (!values) {
        return <p className="adm-muted">Loading…</p>;
    }

    const save = async (e) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});
        setNotice('');
        try {
            const editable = { ...values };
            delete editable.logo;
            const res = await adminApi.put('settings', toFormData(editable, { logo_file: logo }));
            setValues(res.data);
            setLogo(null);
            setNotice('Settings saved. Refresh the website to see the changes.');
        } catch (err) {
            setErrors(err.errors ?? {});
            setNotice(err.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={save} noValidate>
            <div className="adm-page-head">
                <div>
                    <h1>Site settings</h1>
                    <p>Contact details, address and branding used across the website.</p>
                </div>
                <button type="submit" className="adm-btn" disabled={saving}>
                    {saving ? 'Saving…' : 'Save settings'}
                </button>
            </div>
            {notice && (
                <div className="adm-notice" role="status">
                    {notice}
                </div>
            )}
            {groups.map(([title, fields]) => (
                <div className="adm-card" key={title}>
                    <h2>{title}</h2>
                    <div className="adm-form-grid">
                        {fields.map((field) => (
                            <Field
                                key={field.name}
                                field={field}
                                value={values[field.name]}
                                error={errors[field.name]?.[0]}
                                currentFile={field.name === 'logo_file' ? values.logo : null}
                                onChange={(v) => setValues((s) => ({ ...s, [field.name]: v }))}
                                onFile={setLogo}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </form>
    );
}
