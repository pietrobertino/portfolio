import { Fragment } from 'react';
import cards from '../data/path';
import PathCard from './PathCard';
import PathArrow from './PathArrow';
import Reveal from './Reveal';
import { useLanguage } from '../contexts/LanguageContext';

export default function AboutPath() {

    const { t } = useLanguage();
    const text = t.about.path;

    return (
        <section id="percorso" className="about-block journey">
            <div className="container">
                <div className="about-head">
                    <Reveal as="h2" from="up" className="section-title">{text.title}</Reveal>
                    <Reveal as="p" from="up" delay={0.1} className="section-sub">
                        {text.subtitle}
                    </Reveal>
                </div>

                <div className="journey-list">
                    {cards.map((card, i) => (
                        <Fragment key={card.id}>
                            <PathCard info={card} index={i} />
                            {i < cards.length - 1 && <PathArrow flip={i % 2 === 0} />}
                        </Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
}