import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'react-bootstrap-icons';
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
        <Link to={`${projectObj.slug}`} className={`project-panel${right ? ' project-panel--right' : ''}`} >
            <img className="project-panel__img" src={projectObj.img} alt="" loading="lazy" />
            <div className="project-panel__shade" />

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
                        {projectObj.stack?.map((s) => (
                            <span className="stack-tag" key={s}>{s}</span>
                        ))}
                    </Reveal>

                    {//un tag a o link non può essere figlio di un tag a o link
                    /*
                     <Reveal from={from} delay={0.4}>
                        <a className="project-panel__cta" href={projectObj.link_demo} target='_blank' rel='noopener noreferrer' >
                            {text.btnDemo}
                            <ArrowUpRight size={18} />
                        </a>
                    </Reveal>
                    <Reveal from={from} delay={0.4}>
                        <a className="project-panel__cta" href={projectObj.link_github} target='_blank' rel='noopener noreferrer' >
                            {text.btnGit}
                            <ArrowUpRight size={18} />
                        </a>
                    </Reveal>
                    <Reveal from={from} delay={0.4}>
                        <Link className="project-panel__cta" to={`${projectObj.slug}`}  >
                            {text.btnLink}
                            <ArrowUpRight size={18} />
                        </Link>
                    </Reveal> */}
                </div>
            </div>
        </Link>
    );
}

