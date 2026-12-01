import '../../css/admin.css';
import { useEffect, useState } from 'react';
import { Navigate, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AppointmentsPage from './pages/AppointmentsPage';
import SettingsPage from './pages/SettingsPage';
import MagazineContentPage from './pages/MagazineContentPage';
import ResourcePage from './components/ResourcePage';
import { casesConfig, galleryConfig, hoursConfig, publicationsConfig, servicesConfig, teamConfig } from './resources';

const nav = [
    ['/admin', 'Dashboard', true],
    ['/admin/appointments', 'Appointments'],
    ['/admin/services', 'Services'],
    ['/admin/team', 'Team'],
    ['/admin/cases', 'Clinical cases'],
    ['/admin/gallery', 'Hero gallery'],
    ['/admin/hours', 'Opening hours'],
    ['/admin/publications', 'Publications'],
    ['/admin/magazine-content', 'Magazine contents'],
    ['/admin/settings', 'Site settings'],
];

function AdminLayout() {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        document.title = 'Admin | AfriTurkiye';
        setMenuOpen(false);
    }, [location.pathname]);

    if (user === undefined) {
        return <div className="adm-loading">Loading…</div>;
    }
    if (!user) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <div className="adm-shell">
            <aside className={`adm-sidebar${menuOpen ? ' is-open' : ''}`}>
                <div className="adm-brand">
                    <img src="/images/site/ac20fe5d3fec.png" alt="" />
                    <div>
                        <strong>AfriTurkiye</strong>
                        <span>Admin panel</span>
                    </div>
                </div>
                <nav>
                    {nav.map(([to, label, end]) => (
                        <NavLink key={to} to={to} end={end}>
                            {label}
                        </NavLink>
                    ))}
                </nav>
                <div className="adm-sidebar-foot">
                    <a href="/" target="_blank" rel="noreferrer">
                        View website ↗
                    </a>
                </div>
            </aside>
            <div className="adm-main">
                <header className="adm-topbar">
                    <button type="button" className="adm-menu-btn" aria-label="Toggle menu" onClick={() => setMenuOpen((v) => !v)}>
                        ☰
                    </button>
                    <span className="adm-user">{user.name}</span>
                    <button type="button" className="adm-btn adm-btn-ghost" onClick={logout}>
                        Sign out
                    </button>
                </header>
                <main className="adm-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default function AdminApp() {
    return (
        <AuthProvider>
            <div className="adm">
                <Routes>
                    <Route path="login" element={<LoginPage />} />
                    <Route element={<AdminLayout />}>
                        <Route index element={<DashboardPage />} />
                        <Route path="appointments" element={<AppointmentsPage />} />
                        <Route path="services" element={<ResourcePage key="services" config={servicesConfig} />} />
                        <Route path="team" element={<ResourcePage key="team" config={teamConfig} />} />
                        <Route path="cases" element={<ResourcePage key="cases" config={casesConfig} />} />
                        <Route path="gallery" element={<ResourcePage key="gallery" config={galleryConfig} />} />
                        <Route path="hours" element={<ResourcePage key="hours" config={hoursConfig} />} />
                        <Route path="publications" element={<ResourcePage key="publications" config={publicationsConfig} />} />
                        <Route path="magazine-content" element={<MagazineContentPage />} />
                        <Route path="settings" element={<SettingsPage />} />
                        <Route path="*" element={<Navigate to="/admin" replace />} />
                    </Route>
                </Routes>
            </div>
        </AuthProvider>
    );
}
