import { useLanguage } from '../contexts/LanguageContext';
import Reveal from './Reveal';
import AboutMedia from './AboutMedia';



export default function AboutIntro() {
    const { t, lang } = useLanguage();
    const text = t.about.intro;


    return (
        <section id="intro" className="about-split about-split--intro">
            <Reveal from="left" className="h-100">
                <AboutMedia
                    src="/pictures/foto_di_me_5.webp"
                    alt="Pietro Bertino"
                    tag="Pietro Bertino · Web Developer"
                />
            </Reveal>

            <div className="about-split__text">
                <Reveal as="h1" from="right" className="about-title">{text.title}</Reveal>
                {text.p.map((p, i) => (
                    <Reveal key={i} as="p" from="right" delay={0.15 + i * 0.15} className="about-lead">
                        {p}
                    </Reveal>
                ))}
            </div>
        </section>
    );
}