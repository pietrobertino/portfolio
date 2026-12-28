import { ArrowUpRight } from 'react-bootstrap-icons';
import Reveal from './Reveal';
import stack from '../data/stack';
import { useLanguage } from '../contexts/LanguageContext';



export default function AboutStack() {

    const { t } = useLanguage();
    const text = t.about.stack;

    return (
        <section id="stack" className="about-block">
            <div className="container">
                <div className="about-head">
                    <Reveal as="h2" from="up" className="section-title">{text.title}</Reveal>
                    <Reveal as="p" from="up" delay={0.1} className="section-sub">
                        {text.subtitle}
                    </Reveal>
                </div>

                <div className="stack-grid">
                    {stack.map((tech, i) => {
                        const Icon = tech.icon;

                        return (
                            <Reveal key={tech.name} from="up" delay={(i % 6) * 0.06} className="h-100">
                                <a
                                    className="stack-item"
                                    href={tech.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ '--c': tech.color }}
                                >
                                    <Icon size={36} />
                                    <span>{tech.name}</span>
                                    <ArrowUpRight className="stack-item__arrow" size={14} />
                                </a>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}