import { useState } from 'react';
import { apiPost } from '../../lib/api';
import { useSiteData } from '../../context/SiteDataContext';

const emptyForm = { name: '', phone: '', email: '', notes: '' };

export default function ContactSection() {
    const { settings } = useSiteData();
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState({ state: 'idle', message: '' });

    const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        setStatus({ state: 'sending', message: 'Sending your request…' });
        setErrors({});
        try {
            const { ok, status: code, body } = await apiPost('appointment-requests', form);
            if (ok) {
                setForm(emptyForm);
                setStatus({ state: 'sent', message: body.message });
                return;
            }
            if (code === 422) {
                setErrors(body.errors ?? {});
                setStatus({ state: 'error', message: 'Please check the highlighted fields.' });
            } else if (code === 429) {
                setStatus({ state: 'error', message: 'Too many requests — please wait a minute and try again, or call us directly.' });
            } else {
                setStatus({ state: 'error', message: 'Something went wrong. Please try again or call us directly.' });
            }
        } catch {
            setStatus({ state: 'error', message: 'Network error. Please check your connection or call us directly.' });
        }
    };

    const fieldError = (name) =>
        errors[name] ? (
            <small className="field-error" role="alert" style={{ color: '#b3261e', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                {errors[name][0]}
            </small>
        ) : null;

    return (
        <section className="section booking" id="contact">
            <div className="container">
                <div className="booking-grid">
                    <div className="booking-copy">
                        <span className="eyebrow">GET IN TOUCH</span>
                        <h2>
                            Start your journey
                            <br />
                            with AfriTurkiye.
                        </h2>
                        <p>Request a consultation and our reception team will contact you to discuss a suitable appointment time.</p>
                        <a className="contact-action" href={settings.phone_href}>
                            <span className="contact-icon">☎</span>
                            <span>Call directly {'  '}·{'  '} {settings.phone} {'  '}↗</span>
                        </a>
                        <a className="contact-action" href={settings.whatsapp_url} rel="noopener" target="_blank">
                            <span className="contact-icon">◉</span>
                            <span>WhatsApp our reception {'  '}↗</span>
                        </a>
                        <a className="contact-action" href={`mailto:${settings.email ?? ''}`}>
                            <span className="contact-icon">✉</span>
                            <span>Email {'  '}·{'  '} {settings.email} {'  '}↗</span>
                        </a>
                    </div>
                    <form className="booking-form" id="request-form" onSubmit={submit} noValidate>
                        <h3>Request an Appointment</h3>
                        <p>Complete the fields below. Our team will follow up with you.</p>
                        <div className="fields">
                            <div className="field">
                                <label htmlFor="fname">Full name *</label>
                                <input autoComplete="name" id="fname" name="name" placeholder="Your full name" required value={form.name} onChange={update('name')} aria-invalid={!!errors.name} />
                                {fieldError('name')}
                            </div>
                            <div className="field">
                                <label htmlFor="phone">Phone number *</label>
                                <input autoComplete="tel" id="phone" name="phone" placeholder="+255 …" required type="tel" value={form.phone} onChange={update('phone')} aria-invalid={!!errors.phone} />
                                {fieldError('phone')}
                            </div>
                            <div className="field wide">
                                <label htmlFor="email">Email address *</label>
                                <input autoComplete="email" id="email" name="email" placeholder="you@example.com" required type="email" value={form.email} onChange={update('email')} aria-invalid={!!errors.email} />
                                {fieldError('email')}
                            </div>
                            <div className="field wide">
                                <label htmlFor="notes">
                                    Notes <span style={{ fontWeight: 400, color: '#889699' }}>(optional)</span>
                                </label>
                                <textarea
                                    id="notes"
                                    name="notes"
                                    placeholder="Let us know how we can assist you (optional). Do not include sensitive medical details."
                                    value={form.notes}
                                    onChange={update('notes')}
                                ></textarea>
                                {fieldError('notes')}
                            </div>
                        </div>
                        <div className="submit-wrap">
                            <button className="btn" type="submit" disabled={status.state === 'sending'}>
                                {status.state === 'sending' ? 'Sending…' : 'Send Appointment Request   ↗'}
                            </button>
                            <div aria-live="polite" className="form-status" id="form-status" role="status" style={status.state === 'error' ? { color: '#b3261e' } : undefined}>
                                {status.message}
                            </div>
                        </div>
                        <div className="hint">* Required fields. Your request is stored securely and only used by our reception team to contact you.</div>
                        <p className="form-privacy-note">
                            Your privacy matters. Review our <a href="/privacy-policy">Privacy Policy</a> before submitting information. Please avoid medical details in
                            these notes.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}
