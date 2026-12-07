import '../css/site.css';
import '../css/home-features.css';
import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { SiteDataProvider } from './context/SiteDataContext';
import { MagazineProvider } from './context/MagazineContext';
import HomePage from './pages/HomePage';
import CasePage from './pages/CasePage';
import NotFoundPage from './pages/NotFoundPage';
import { initAnteriorLightbox, initBilateralLightbox, initChapterLightbox, initEndodonticLightbox } from './lib/caseLightboxes';

const AdminApp = lazy(() => import('./admin/AdminApp'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const CaseAllOn4 = lazy(() => import('./generated/CaseAllOn4'));
const CaseAllOn5 = lazy(() => import('./generated/CaseAllOn5'));
const CaseEndodontic = lazy(() => import('./generated/CaseEndodontic'));
const CaseBilateral = lazy(() => import('./generated/CaseBilateral'));
const CaseAnterior = lazy(() => import('./generated/CaseAnterior'));
const CorporateProfile = lazy(() => import('./generated/CorporateProfile'));
const PrivacyPolicy = lazy(() => import('./generated/PrivacyPolicy'));

const initAllOn4 = (root) => initChapterLightbox(root, 'v10');
const initAllOn5 = (root) => initChapterLightbox(root, 'v11');
const initBilateral = (root) => initBilateralLightbox(root, '/images/site/8abe4cca67b0.jpg');

const pages = [
    ['about', CorporateProfile, 'About Us | AfriTurkiye Corporate Profile 2026'],
    ['privacy-policy', PrivacyPolicy, 'Privacy Policy | AfriTurkiye Dental & Implant Centre'],
    ['cases/all-on-4', CaseAllOn4, 'Full-Arch All-on-4 Clinical Journey | AfriTurkiye', initAllOn4],
    ['cases/all-on-5', CaseAllOn5, 'All-on-5 Clinical Journey | AfriTurkiye', initAllOn5],
    ['cases/endodontic', CaseEndodontic, 'Endodontic Care & Internal Bleaching | AfriTurkiye', initEndodonticLightbox],
    ['cases/bilateral', CaseBilateral, 'Bilateral Posterior Implant Rehabilitation | AfriTurkiye', initBilateral],
    ['cases/anterior', CaseAnterior, 'Single Anterior Implant & Immediate Provisional | AfriTurkiye', initAnteriorLightbox],
];

function PageFallback() {
    return <div style={{ minHeight: '70vh' }} aria-busy="true" />;
}

function PublicSite() {
    return (
        <SiteDataProvider>
            <MagazineProvider>
                <Suspense fallback={<PageFallback />}>
                    <Routes>
                        <Route element={<Layout />}>
                            <Route index element={<HomePage />} />
                            <Route path="services/:slug" element={<ServiceDetailPage />} />
                            {pages.map(([path, component, title, init]) => (
                                <Route key={path} path={path} element={<CasePage component={component} title={title} initLightbox={init} />} />
                            ))}
                            <Route path="*" element={<NotFoundPage />} />
                        </Route>
                    </Routes>
                </Suspense>
            </MagazineProvider>
        </SiteDataProvider>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="admin/*"
                    element={
                        <Suspense fallback={<PageFallback />}>
                            <AdminApp />
                        </Suspense>
                    }
                />
                <Route path="*" element={<PublicSite />} />
            </Routes>
        </BrowserRouter>
    );
}

const container = document.getElementById('app');
container.__reactRoot ??= createRoot(container);
container.__reactRoot.render(<App />);
