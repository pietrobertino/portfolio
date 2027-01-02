import Reveal from './Reveal';
import { useLanguage } from '../contexts/LanguageContext';
import { useState } from 'react';
import { Copy, Check2 } from 'react-bootstrap-icons';
import ShareButton from './ShareButton';


const EMAIL = 'bertinopietro20@gmail.com';
const PHONE = '+393703147020';

export default function OtherContactsSection() {

    const { t } = useLanguage();
    const text = t.contact.others;

    const [mailCopied, setMailCopied] = useState(false);
    const [phoneCopied, setPhoneCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setMailCopied(true);
            setTimeout(() => setMailCopied(false), 1000);
        } catch {
            // clipboard non disponibile: l'utente può usare il link mail
        }
    };

    const copyNumber = async () => {
        try {
            await navigator.clipboard.writeText(PHONE);
            setPhoneCopied(true);
            setTimeout(() => setPhoneCopied(false), 1000);
        } catch {
            // clipboard non disponibile: l'utente può usare il link telefono
        }
    };


    return (
        <section id="others" className="about-block">
            <div className="container">
                <div className="about-head">
                    <Reveal as="h2" from="up" className="section-title">{text.title}</Reveal>
                </div>

                <Reveal from="up" delay={0.3} className="contact-copy-wrap">
                    <span>{text.title2}</span>
                    <button
                        type="button"
                        className={`contact-copy${mailCopied ? ' is-copied' : ''}`}
                        onClick={copyEmail}
                    >
                        {EMAIL}
                        {mailCopied ? <Check2 size={16} /> : <Copy size={16} />}
                        <span className="visually-hidden" aria-live="polite">{mailCopied ? 'Copiato' : ''}</span>
                    </button>
                    <span>{text.title3}</span>
                    <button
                        type="button"
                        className={`contact-copy${phoneCopied ? ' is-copied' : ''}`}
                        onClick={copyNumber}
                    >
                        {PHONE}
                        {phoneCopied ? <Check2 size={16} /> : <Copy size={16} />}
                        <span className="visually-hidden" aria-live="polite">{phoneCopied ? 'Copiato' : ''}</span>
                    </button>
                    <ShareButton text={t.contact.others.share_btn} />
                </Reveal>
            </div>
        </section>
    )
}