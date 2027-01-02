import { ArrowUpRight } from 'react-bootstrap-icons';
import Reveal from './Reveal';
import stack from '../data/stack';
import { useLanguage } from '../contexts/LanguageContext';



export default function StackSection() {

    const { t } = useLanguage();
    const text = t.home.stack;

    return (
        <section id="stack" className="about-block">
            <div className="container">
                <div className="about-head">
                    <Reveal as="h2" from="up" className="section-title">{text.title}</Reveal>
                    <Reveal as="p" from="up" delay={0.1} className="section-sub">
                        {text.subtitle}
                    </Reveal>
                </div>

                <div className="stack-groups">
                    {Object.entries(stack).map(([group, items]) => (
                        <div key={group} className="stack-group">
                            <Reveal as="h3" from="up" className="stack-group__title">
                                {text.groups[group]}
                            </Reveal>

                            <div className="stack-grid">
                                {items.map((tech, i) => {
                                    const Icon = tech.icon;

                                    return (
                                        <Reveal key={tech.name} from="up" delay={i * 0.06}>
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
                    ))}
                </div>

            </div>
        </section>
    );
}