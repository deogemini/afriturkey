import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import MagazineReader from '../components/MagazineReader';
import { useSiteData } from './SiteDataContext';

const MagazineContext = createContext({ openMagazine: () => {} });

export function MagazineProvider({ children }) {
    const { publications } = useSiteData();
    const publication = publications[0] ?? null;
    const [request, setRequest] = useState(null);

    const openMagazine = useCallback((page = 1) => setRequest({ page: Number(page) || 1, at: Date.now() }), []);
    const closeMagazine = useCallback(() => setRequest(null), []);
    const value = useMemo(() => ({ openMagazine, publication }), [openMagazine, publication]);

    return (
        <MagazineContext.Provider value={value}>
            {children}
            {publication && <MagazineReader publication={publication} request={request} onClose={closeMagazine} />}
        </MagazineContext.Provider>
    );
}

export function useMagazine() {
    return useContext(MagazineContext);
}
