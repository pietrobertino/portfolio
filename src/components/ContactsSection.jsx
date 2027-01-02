import { useState } from 'react';
import { ArrowUpRight, Copy, Check2 } from 'react-bootstrap-icons';
import { useLanguage } from '../contexts/LanguageContext';
import Reveal from './Reveal';
import { Link, useLocation } from 'react-router-dom';
import getChannels from '../data/channels';

const EMAIL = 'bertinopietro20@gmail.com';
const PHONE = '+393703147020';



export default function ContactsSection() {

    const location = useLocation();

    const { t, lang } = useLanguage();
    const text = t.home.contact;
    const [mailCopied, setMailCopied] = useState(false);
    const [phoneCopied, setPhoneCopied] = useState(false);

    const channels = getChannels(lang, location.pathname === `/${lang}/contact`); //se siamo nella pagina dei contatti prendo anche whattsapp dai canali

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
        <section id="contact" className="border-top-section py-5">
            <div className="container">
                {
                    location.pathname !== `/${lang}/contact` ?
                        <>
                            <Reveal as="h2" from="left" className="section-title">{text.title}</Reveal>
                            <Reveal as="p" from="left" delay={0.1} className="section-sub">{text.subtitle}</Reveal>
                        </>
                        :
                        <div className=' about-head'>
                            <Reveal as="h2" from="left" className="section-title ">{t.contact.contactSection.title}</Reveal>
                        </div>
                }

                <div className="contact-grid">
                    {channels.map((c, i) => {
                        const Icon = c.icon;

                        return (
                            <Reveal
                                key={c.key}
                                from={c.from}
                                delay={i * 0.1}
                                className={`h-100 contact-grid__item contact-grid__item--${i}`}
                            >
                                <a
                                    className={`contact-card contact-card--${c.key}`}
                                    href={c.href}
                                    {...(c.external && { target: '_blank', rel: 'noopener noreferrer' })}
                                >
                                    <span className="contact-card__icon">
                                        <Icon size={28} />
                                    </span>

                                    <span className="contact-card__body">
                                        <span className="contact-card__label">{c.label}</span>
                                        <span className="contact-card__title">{c.title}</span>
                                    </span>

                                    <ArrowUpRight className="contact-card__arrow" size={20} aria-hidden="true" />
                                </a>
                            </Reveal>
                        );
                    })}
                </div>

                {//mostro il pulsante per arrivare alla pagina dei contatti solo se non sono nella pagina dei contatti
                    location.pathname !== `/${lang}/contact` &&
                    <>
                        <Reveal from="up" delay={0.25} className="text-center mt-5">
                            <Link to={`/${lang}/contact`} className="btn btn-outline-accent btn-lg px-5 py-3 contact-cta">
                                {text.btn}
                                <ArrowUpRight size={16} />
                            </Link>
                        </Reveal>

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
                        </Reveal>
                    </>
                }

            </div>
        </section >
    );
}