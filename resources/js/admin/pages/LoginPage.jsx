import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function LoginPage() {
    const { user, login } = useAuth();
    const [form, setForm] = useState({ email: '', password: '', remember: true });
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    if (user) {
        return <Navigate to="/admin" replace />;
    }

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            await login(form);
        } catch (err) {
            setError(err.status === 429 ? 'Too many attempts. Please wait a minute.' : (err.errors?.email?.[0] ?? err.errors?.password?.[0] ?? err.message));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="adm-login">
            <form className="adm-login-card" onSubmit={submit}>
                <img src="/images/site/ac20fe5d3fec.png" alt="AfriTurkiye" className="adm-login-logo" />
                <h1>Admin sign in</h1>
                <p className="adm-muted">Manage website content and appointment requests.</p>
                <div className="adm-field">
                    <label htmlFor="adm-email">Email</label>
                    <input id="adm-email" type="email" autoComplete="username" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="adm-field">
                    <label htmlFor="adm-password">Password</label>
                    <input
                        id="adm-password"
                        type="password"
                        autoComplete="current-password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                    />
                </div>
                <div className="adm-field adm-field-check">
                    <label>
                        <input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} /> Keep me signed in
                    </label>
                </div>
                {error && (
                    <p className="adm-error" role="alert">
                        {error}
                    </p>
                )}
                <button className="adm-btn adm-btn-block" type="submit" disabled={busy}>
                    {busy ? 'Signing in…' : 'Sign in'}
                </button>
                <a className="adm-back-site" href="/">
                    ← Back to website
                </a>
            </form>
        </div>
    );
}
