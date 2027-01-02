import { useState } from 'react';

export default function ShareButton({ text }) {

    const [copied, setCopied] = useState(false);

    const title = 'Pietro Bertino | Web Developer';
    const url = 'https://pietrobertino.dev'

    const handleShare = async () => {
        // 1. Prova la condivisione nativa (mobile e browser compatibili)
        if (navigator.share) {
            try {
                await navigator.share({ title, url });
                return;
            } catch (err) {
                // Ignora l'errore se l'utente chiude semplicemente il menu di condivisione
                if (err.name === 'AbortError') return;
            }
        }

        // 2. Fallback: copia il link negli appunti
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Impossibile copiare il link:', err);
        }
    };

    return (
        <button type="button" className='btn btn-accent px-4 py-2' onClick={handleShare}>
            {copied ? text.copied : text.default}
        </button>
    );
}

