import { createContext, useContext, useEffect, useState } from 'react';
import { apiGet } from '../lib/api';

const SiteDataContext = createContext(null);

const emptyData = {
    settings: {},
    opening_hours: [],
    gallery: [],
    services: [],
    team: [],
    cases: [],
    publications: [],
};

/**
 * Loads every piece of database-driven content once and shares it with the whole app.
 */
export function SiteDataProvider({ children }) {
    const [data, setData] = useState(emptyData);
    const [status, setStatus] = useState('loading');

    useEffect(() => {
        let cancelled = false;
        Promise.all([apiGet('site'), apiGet('services'), apiGet('team'), apiGet('cases'), apiGet('publications')])
            .then(([site, services, team, cases, publications]) => {
                if (cancelled) {
                    return;
                }
                setData({ ...site, services, team, cases, publications });
                setStatus('ready');
            })
            .catch(() => {
                if (!cancelled) {
                    setStatus('error');
                }
            });
        return () => {
            cancelled = true;
        };
    }, []);

    return <SiteDataContext.Provider value={{ ...data, status }}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
    return useContext(SiteDataContext);
}
