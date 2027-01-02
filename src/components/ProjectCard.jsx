import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'react-bootstrap-icons';
import { useLanguage } from '../contexts/LanguageContext';
import Reveal from './Reveal';



export default function ProjectCard({ projectObj, index = 0 }) {
    const { t, lang } = useLanguage();
    const text = t.projects;

    const right = index % 2 === 1;          // i progetti dispari hanno il testo a destra
    const from = right ? 'right' : 'left';

    // // link al sito del progetto; se manca, apre la pagina interna del progetto
    // const external = Boolean(projectObj.link_demo);
    // const Tag = external ? 'a' : Link;
    // const linkProps = { href: projectObj.link_demo, target: '_blank', rel: 'noopener noreferrer' }

    return (
        <article className={`project-panel${right ? ' project-panel--right' : ''}`}>
            <img className="project-panel__img" src={projectObj.img} alt="" loading="lazy" />
            <div className="project-panel__shade" />

            {/* copre tutto il pannello, senza contenere altri link */}
            <Link to={projectObj.slug} className="project-panel__link" aria-label={projectObj.title} />

            <div className="container project-panel__inner">
                <div className="project-panel__content">
                    <Reveal from={from} className="project-panel__num">
                        {String(index + 1).padStart(2, '0')}
                    </Reveal>

                    <Reveal as="h2" from={from} delay={0.1} className="project-panel__title">
                        {projectObj.title}
                    </Reveal>

                    <Reveal as="p" from={from} delay={0.2} className="project-panel__desc">
                        {projectObj.description[lang]}
                    </Reveal>

                    <Reveal from={from} delay={0.3} className="project-panel__tags">
                        {projectObj.texts[lang].stack.map((s) => (
                            <span className="stack-tag" key={s}>{s}</span>
                        ))}
                    </Reveal>

                    <Reveal from={from} delay={0.4}>
                        <div className="project-panel__actions">
                            <Link className="project-panel__cta" to={projectObj.slug}>
                                {text.btnLink} <ArrowUpRight />
                            </Link>
                            <a className="project-panel__cta" href={projectObj.link_demo} target="_blank" rel="noopener noreferrer">
                                {text.btnDemo} <ArrowUpRight />
                            </a>
                            <a className="project-panel__cta" href={projectObj.link_github} target="_blank" rel="noopener noreferrer">
                                <Github /> {text.btnGit}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </div>
        </article>
    );
}