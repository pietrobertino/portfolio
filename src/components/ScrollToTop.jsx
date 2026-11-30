import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
    const { pathname, state } = useLocation();

    // toglie il prefisso della lingua: cambiare lingua non deve riportare in cima
    const page = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '');
    const prev = useRef(page);

    useLayoutEffect(() => {
        if (prev.current === page) return;
        prev.current = page;

        // se la navigazione chiede già di andare a una sezione, non interferisco
        if (state?.scrollToId) return;

        document.querySelector('.page-scroll')?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [page, state]);

    return null;
}