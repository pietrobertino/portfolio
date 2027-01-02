import { useEffect } from 'react';
import ProjectsSection from '../components/ProjectsSection';
import SubNav from '../components/SubNav';
import projects from '../data/projects';
import { usePage } from '../contexts/PageContext';
import { useLanguage } from '../contexts/LanguageContext';
import SeoHead from '../components/SeoHead';
import ContactsSection from '../components/ContactsSection';

const PROJECTS_NAV = projects.map((p) => ({ id: `project-${p.slug}`, label: p.title }));

export default function ProjectsPage() {
    const { setHomePage } = usePage();
    const { t } = useLanguage();

    useEffect(() => {
        setHomePage(false);
    }, []);

    return (
        <>
            <SeoHead
                title={t.projects.seo.title}
                description={t.projects.seo.description}
            />
            <SubNav items={PROJECTS_NAV} />
            <ProjectsSection />
            <ContactsSection />
        </>
    );
}