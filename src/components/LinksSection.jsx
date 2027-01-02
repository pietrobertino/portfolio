import { ArrowUpRight } from 'react-bootstrap-icons';
import Reveal from './Reveal';
import links from '../data/links';
import { useLanguage } from '../contexts/LanguageContext';

export default function LinksSection() {

    const { t } = useLanguage();
    const text = t.contact.links;

    return (
        <section id="links" className="about-block">
            <div className="container">
                <div className="about-head">
                    <Reveal as="h2" from="up" className="section-title">{text.title}</Reveal>
                </div>

                <div className="about-links">
                    {links.map((l, i) => {
                        const Icon = l.icon;

                        return (
                            <Reveal key={l.key} from={l.from} delay={i * 0.1} className="h-100">
                                <a className="about-link" href={l.href} target="_blank" rel="noopener noreferrer" style={{ '--c': l.color }}>
                                    <span className="about-link__icon"><Icon size={26} /></span>
                                    <span className="about-link__text">
                                        <strong>{l.label}</strong>
                                        <small>{l.handle}</small>
                                    </span>
                                    <ArrowUpRight className="about-link__arrow" size={20} />
                                </a>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}