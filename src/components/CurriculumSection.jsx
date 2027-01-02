import { useLanguage } from "../contexts/LanguageContext";
import Reveal from "./Reveal";
import { ArrowDown, ArrowUpRight, Eye, FileEarmarkArrowDown } from "react-bootstrap-icons";

export default function CurriculumSection() {

    const { t, lang } = useLanguage();
    const text = t.contact.cvs;

    return (
        <section id="cvs" className="about-block">
            <div className="container">
                <div className="about-head">
                    <Reveal as="h2" from="up" className="section-title">{text.title}</Reveal>
                </div>

                <div className="about-links">
                    <Reveal from='left' delay={0.1} className="h-100">
                        <a
                            href={lang === 'it' ? '/cvs/CV_Pietro_Bertino.pdf' : '/cvs/CV.Pietro.Bertino.pdf'}
                            className="about-link" style={{ '--c': 'var(--accent-soft)' }}
                            download={lang === 'it' ? 'CV_Pietro_Bertino.pdf' : 'CV.Pietro.Bertino.pdf'}
                        >
                            <span className="about-link__icon"><FileEarmarkArrowDown size={24} /></span>
                            <strong>{text.btn1}</strong>
                            <ArrowDown className="about-link__arrow_down" size={20} />
                        </a>
                    </Reveal>
                    <Reveal from='right' delay={0.1} className="h-100">
                        <a className="about-link" style={{ '--c': 'var(--accent-soft)' }} href={`/cvs/` + (lang === 'it' ? 'CV_Pietro_Bertino.pdf' : 'CV.Pietro.Bertino.pdf')} target="_blank" rel="noopener noreferrer">
                            <span className="about-link__icon"><Eye size={24} /></span>
                            <strong>{text.btn2}</strong>
                            <ArrowUpRight className="about-link__arrow" size={20} />
                        </a>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}