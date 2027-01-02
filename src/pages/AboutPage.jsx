import { useEffect } from 'react';
import { usePage } from '../contexts/PageContext';
import { useLanguage } from '../contexts/LanguageContext';
import AboutIntro from '../components/AboutIntro';
import AboutPath from '../components/AboutPath';
import AboutOutsideCode from '../components/AboutOutsideCode';
import SubNav from '../components/SubNav';
import { ABOUT_NAV } from '../data/subnav';
import SeoHead from '../components/SeoHead';
import ContactsSection from '../components/ContactsSection';

export default function AboutPage() {
    const { setHomePage } = usePage();
    const { t } = useLanguage();

    useEffect(() => {
        setHomePage(false);
    }, []);

    return (
        <>
            <SeoHead
                title={t.about.seo.title}
                description={t.about.seo.description}
            />
            <SubNav items={ABOUT_NAV} />
            <AboutIntro />
            <AboutPath />
            <AboutOutsideCode />
            <ContactsSection />
        </>
    );
}


