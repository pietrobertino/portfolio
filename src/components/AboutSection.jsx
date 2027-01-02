import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'react-bootstrap-icons';
import { useLanguage } from '../contexts/LanguageContext';
import Reveal from './Reveal';
import AboutMedia from './AboutMedia';

export default function AboutSection() {

    const { t, lang } = useLanguage();
    const text = t.home.whoami;

    return (
        <section id="about" className="about-split">
            <Reveal from="left" className="h-100">
                <AboutMedia
                    src="/pictures/foto_di_me_5.webp"
                    alt="Pietro Bertino"
                    tag="Pietro Bertino · Web Developer"
                />
            </Reveal>

            <div className="about-split__text">
                <Reveal as="h2" from="right" className="section-title">{text.title}</Reveal>


                <Reveal as="p" from="right" delay={0.15} className="about-lead">
                    {text.p}
                </Reveal>


                <Reveal from="right" delay={0.30}>
                    <Link to={`/${lang}/about`} className=" whoami-btn">
                        {text.btn}
                        <ArrowUpRight size={16} />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}