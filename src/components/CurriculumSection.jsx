import { useLanguage } from "../contexts/LanguageContext";
import Reveal from "./Reveal";
import { ArrowDown, ArrowUpRight } from "react-bootstrap-icons";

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
                            className="about-link"
                            download={lang === 'it' ? 'CV_Pietro_Bertino.pdf' : 'CV.Pietro.Bertino.pdf'}
                        >
                            {text.btn1}
                            <ArrowDown className="about-link__arrow_down" size={20} />
                        </a>
                    </Reveal>
                    <Reveal from='right' delay={0.1} className="h-100">
                        <a className="about-link" href={`/cvs/` + (lang === 'it' ? 'CV_Pietro_Bertino.pdf' : 'CV.Pietro.Bertino.pdf')} target="_blank" rel="noopener noreferrer">
                            {text.btn2}
                            <ArrowUpRight className="about-link__arrow" size={20} />
                        </a>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}

