import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import strengths from '../data/strenghts';
import { useLanguage } from '../contexts/LanguageContext';

const WIDE = '(min-width: 992px)';
const DIRECTIONS_WIDE = ['left', 'down', 'up', 'right'];   // 4 card affiancate
const DIRECTIONS_NARROW = ['left', 'right', 'left', 'right']; // tablet e mobile

function useMediaQuery(query) {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

    useEffect(() => {
        const mq = window.matchMedia(query);
        const onChange = (e) => setMatches(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, [query]);

    return matches;
}

// Passa al CSS la posizione del mouse dentro la card
const trackPointer = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
};



export default function PrinciplesSection() {

    const { t, lang } = useLanguage();
    const text = t.home.principles;

    const isWide = useMediaQuery(WIDE);
    const directions = isWide ? DIRECTIONS_WIDE : DIRECTIONS_NARROW;

    return (
        <section id="principles" className="border-top-section py-5">
            <div className="container">

                <div className="about-head">
                    <Reveal as="h2" from="up" className="section-title">{text.title}</Reveal>
                    <Reveal as="p" from="up" delay={0.1} className="section-sub">{text.subtitle}</Reveal>
                </div>

                <div className="why-me-grid">
                    {strengths[lang].map((strength, i) => {
                        const Icon = strength.icon;

                        return (
                            <Reveal key={strength.title} from={directions[i]} delay={i * 0.1} className="h-100">
                                <article className="why-me-card" onMouseMove={trackPointer}>
                                    <Icon className="why-me-watermark" size={130} aria-hidden="true" />

                                    <div className="why-me-icon">
                                        <Icon size={26} />
                                    </div>

                                    <h3>{strength.title}</h3>
                                    <p>{strength.description}</p>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}