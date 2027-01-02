import { useState } from 'react';
import { Copy, Check2 } from 'react-bootstrap-icons';
import { useLanguage } from '../contexts/LanguageContext';

const ITEMS = ['bertinopietro20@gmail.com', '+393703147020'];

export default function CopyContacts({ children }) {
    const { lang } = useLanguage();
    const [copied, setCopied] = useState(null);

    const copy = async (value) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(value);
            setTimeout(() => setCopied(null), 1500);
        } catch {
            // clipboard non disponibile: restano i link sopra
        }
    };

    return (
        <div className="contact-copy-wrap">
            {ITEMS.map((value) => (
                <button key={value} type="button" className={`contact-copy${copied === value ? ' is-copied' : ''}`} onClick={() => copy(value)}>
                    {value}
                    {copied === value ? <Check2 size={16} /> : <Copy size={16} />}
                </button>
            ))}
            <span className="visually-hidden" aria-live="polite">
                {copied ? (lang === 'it' ? 'Copiato' : 'Copied') : ''}
            </span>
            {children}
        </div>
    );
}