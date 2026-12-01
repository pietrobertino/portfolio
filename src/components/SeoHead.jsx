import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';

export default function SeoHead({ title, description }) {
    const { lang = 'it' } = useParams(); // Legge 'it' o 'en' dall'URL
    const { pathname } = useLocation();
    const baseUrl = 'https://www.pietrobertino.dev';

    // Ricava il percorso senza la lingua (es. da "/it/projects" ottiene "/projects")
    // Se è la home della lingua ("/it"), diventa stringa vuota ""
    const routeWithoutLang = pathname.replace(new RegExp(`^/${lang}`), '');

    const itUrl = `${baseUrl}/it${routeWithoutLang}`;
    const enUrl = `${baseUrl}/en${routeWithoutLang}`;
    const currentUrl = lang === 'en' ? enUrl : itUrl;

    // Aggiorna <html lang="it"> o <html lang="en">
    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    return (
        <>
            {/* Titolo e descrizione specifici per lingua e pagina */}
            <title>{title}</title>
            <meta name="description" content={description} />

            {/* Dice a Google qual è l'URL ufficiale di questa esatta pagina */}
            <link rel="canonical" href={currentUrl} />

            {/* Collega le due versioni linguistiche tra loro */}
            <link rel="alternate" hrefLang="it" href={itUrl} />
            <link rel="alternate" hrefLang="en" href={enUrl} />
            {/* Lingua di default se un utente ha il browser in spagnolo, francese, ecc. */}
            <link rel="alternate" hrefLang="x-default" href={enUrl} />
        </>
    );
}