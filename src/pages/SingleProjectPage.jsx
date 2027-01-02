import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Image } from 'react-bootstrap-icons';
import { SiSocketdotio } from 'react-icons/si';
import projects from '../data/projects';
import stack from '../data/stack';
import Reveal from '../components/Reveal';
import SeoHead from '../components/SeoHead';
import SubNav from '../components/SubNav';
import { usePage } from '../contexts/PageContext';
import { PROJECT_NAV } from '../data/subnav';
import { useLanguage } from '../contexts/LanguageContext';

// le tecnologie di stack.js, più quelle usate solo nei progetti
const TECH = [
    ...Object.values(stack).flat(),
    { name: 'Socket.io', icon: SiSocketdotio, color: '#E8E6F0', url: 'https://socket.io' },
];

export default function SingleProjectPage() {

    const { t, lang } = useLanguage();
    const { projectSlug } = useParams();

    const { setHomePage } = usePage();

    useEffect(() => {
        setHomePage(false);
    }, [setHomePage]);

    const index = projects.findIndex((p) => p.slug === projectSlug);

    if (index === -1) return <Navigate to="/404" replace />;

    const project = projects[index];
    const next = projects[(index + 1) % projects.length];

    const texts = project.texts[lang];
    const labels = t.singleProject;

    return (
        <>
            <SeoHead title={`${project.title} | Pietro Bertino`} description={project.description[lang]} />
            <SubNav items={PROJECT_NAV} />

            <header className="sp-hero">
                <img className="sp-hero__bg" src={project.img} alt="" />
                <div className="container sp-hero__inner">
                    <Link to={`/${lang}/projects`} className="sp-back"><ArrowLeft /> {labels.back}</Link>
                    <Reveal as="h1" from="left" className="sp-title">{project.title}</Reveal>
                    <Reveal as="p" from="left" delay={0.1} className="sp-lead">{project.description[lang]}</Reveal>
                    <div className="d-flex flex-wrap gap-3">
                        <a className="btn btn-accent px-4 py-2" href={project.link_demo} target="_blank" rel="noopener noreferrer">{labels.demo} <ArrowUpRight /></a>
                        <a className="btn btn-outline-accent px-4 py-2" href={project.link_github} target="_blank" rel="noopener noreferrer"><Github className="me-2" />{labels.code}</a>
                    </div>
                </div>
            </header>

            <section id="panoramica" className="about-block">
                <div className="container">
                    <div className="sp-overview">
                        <Reveal from="left">
                            <h2 className="section-title">{labels.overview}</h2>
                            <p className="about-lead sp-text">{texts.overview}</p>
                        </Reveal>
                        <Reveal from="right">
                            <aside className="sp-box">
                                <h3>{labels.role}</h3>
                                <p className="sp-text">{texts.contribution}</p>
                            </aside>
                        </Reveal>
                    </div>

                    <div className="about-head sp-stack-head">
                        <Reveal as="h2" className="section-title">{labels.stack}</Reveal>
                    </div>
                    <div className="stack-grid">
                        {texts.stack.map((name, i) => {
                            const tech = TECH.find((t) => t.name === name);
                            if (!tech) return null;
                            const Icon = tech.icon;
                            return (
                                <Reveal key={name} delay={i * 0.06} className="h-100">
                                    <a className="stack-item" href={tech.url} target="_blank" rel="noopener noreferrer" style={{ '--c': tech.color }}>
                                        <Icon size={36} />
                                        <span>{name}</span>
                                        <ArrowUpRight className="stack-item__arrow" size={14} />
                                    </a>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section id="schermate" className="about-block journey">
                <div className="container">
                    <div className="about-head"><Reveal as="h2" className="section-title">{labels.screens}</Reveal></div>
                    <div className={`sp-shots sp-shots--${project.device}`}>
                        {project.screenshots.map((shot, i) => (
                            <figure key={i} className="sp-shot">
                                <div className="sp-frame">
                                    {shot.src ? (
                                        <img src={shot.src} alt={shot.caption[lang]} loading="lazy" />
                                    ) : (
                                        <div className="about-media__placeholder"><Image size={40} /><span>{labels.soon}</span></div>
                                    )}
                                </div>
                                <figcaption>{shot.caption[lang]}</figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>

            <section id="funzionalita" className="about-block">
                <div className="container">
                    <div className="about-head"><Reveal as="h2" className="section-title">{labels.features}</Reveal></div>
                    <div className="services-grid">
                        {texts.features.map((f, i) => (
                            <Reveal key={f.title} delay={i * 0.1} className="h-100">
                                <article className="sp-box sp-feature">
                                    <h3>{f.title}</h3>
                                    <p>{f.text}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section id="sfida" className="about-block">
                <div className="container">
                    <Reveal>
                        <div className="notfound-terminal sp-terminal">
                            <div className="notfound-bar" aria-hidden="true"><span /><span /><span /></div>
                            <div className="notfound-body">
                                <h2 className="section-title">{labels.challenge}</h2>
                                <p className="about-lead mb-0">{texts.challenges} <span className="notfound-cursor" aria-hidden="true" /></p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <Link to={`/${lang}/projects/${next.slug}`} className="sp-next">
                <span>{labels.next}</span>
                <strong>{next.title} <ArrowRight /></strong>
            </Link>
        </>
    );
}