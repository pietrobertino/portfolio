import { useEffect } from 'react';
import { usePage } from '../contexts/PageContext';
import { useLanguage } from '../contexts/LanguageContext';
import AboutIntro from '../components/AboutIntro';
import AboutStack from '../components/AboutStack';
import AboutPath from '../components/AboutPath';
import AboutOutsideCode from '../components/AboutOutsideCode';
import AboutLinks from '../components/AboutLinks';
import SubNav from '../components/SubNav';
import { ABOUT_NAV } from '../data/subnav';
import SeoHead from '../components/SeoHead';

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
            <AboutStack />
            <AboutPath />
            <AboutOutsideCode />
            <AboutLinks />
        </>
    );
}


