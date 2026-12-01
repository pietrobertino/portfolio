import Reveal from './Reveal';
import AboutMedia from './AboutMedia';
import interests from '../data/interests';
import { useLanguage } from '../contexts/LanguageContext';

export default function AboutOutsideCode() {

    const { t, lang } = useLanguage();
    const text = t.about.outsidecode;

    return (
        <section id="fuori-dal-codice" className="about-outside">
            <div className="container about-head">
                <Reveal as="h2" from="up" className="section-title">{text.title}</Reveal>
                <Reveal as="p" from="up" delay={0.1} className="section-sub">
                    {text.p1}
                </Reveal>
            </div>

            {interests[lang].map((item, i) => {
                const Icon = item.icon;
                const reverse = i % 2 === 1;
                const mediaFrom = reverse ? 'right' : 'left';
                const textFrom = reverse ? 'left' : 'right';

                return (
                    <div key={item.title} className={`about-split${reverse ? ' about-split--reverse' : ''}`}>
                        <Reveal from={mediaFrom} className="h-100">
                            <AboutMedia
                                src={`/pictures/${item.img}`}
                                alt={item.title}
                                icon={Icon}
                                label={`Foto: ${item.title}`}
                            />
                        </Reveal>

                        <div className="about-split__text">
                            <Reveal from={textFrom} className="about-num">
                                <Icon size={18} />
                                <span>{String(i + 1).padStart(2, '0')}</span>
                            </Reveal>
                            <Reveal as="h3" from={textFrom} delay={0.1} className="about-subtitle">{item.title}</Reveal>
                            <Reveal as="p" from={textFrom} delay={0.2} className="about-lead">{item.description}</Reveal>
                        </div>
                    </div>
                );
            })}
        </section>
    );
}