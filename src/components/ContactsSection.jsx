import { ArrowUpRight } from 'react-bootstrap-icons';
import { useLanguage } from '../contexts/LanguageContext';
import Reveal from './Reveal';
import CopyContacts from './CopyContacts';
import { Link, useLocation } from 'react-router-dom';
import getChannels from '../data/channels';




export default function ContactsSection() {

    const location = useLocation();

    const { t, lang } = useLanguage();
    const text = t.home.contact;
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
        <section id="contact" className="about-block">
            <div className="container">
                <div className="about-head">
                    <Reveal as="h2" from="up" className="section-title">
                        {location.pathname === `/${lang}/contact` ? t.contact.contactSection.title : text.title}
                    </Reveal>
                    {location.pathname !== `/${lang}/contact` && (
                        <Reveal as="p" from="up" delay={0.1} className="section-sub">{text.subtitle}</Reveal>
                    )}
                </div>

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
                            <Link to={`/${lang}/contact`} className="contact-cta">
                                {text.btn}
                                <span className="contact-cta__icon"><ArrowUpRight size={18} /></span>
                            </Link>
                        </Reveal>

                        <CopyContacts />
                    </>
                }

            </div>
        </section >
    );
}