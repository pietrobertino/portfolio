import HeroSpace from "../components/HeroSpace"
import ServicesSection from "../components/ServicesSection"
import ContactsSection from "../components/ContactsSection"
import { useLanguage } from "../contexts/LanguageContext"
import { useParams, useLocation } from "react-router-dom"
import { useEffect } from "react"
import { usePage } from "../contexts/PageContext"
import WorkflowSection from "../components/WorkflowSection"
import WhyMeSection from "../components/WhyMeSection"
import SubNav from "../components/SubNav"
import { HOME_NAV } from "../data/subnav"
import SeoHead from "../components/SeoHead"


export default function HomePage() {

    const { t, lang } = useParams();
    const location = useLocation();

    const { setLang } = useLanguage();
    const { setHomePage } = usePage();

    useEffect(() => {
        setLang(lang);
        setHomePage(true);

        // Controlla se c'è un ID salvato nello stato della navigazione
        if (location.state?.scrollToId) {
            const id = location.state.scrollToId;

            // Un leggero timeout assicura che il DOM sia completamente pronto
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);

            // Pulisci lo stato per evitare che ri-scrolli se l'utente aggiorna la pagina
            window.history.replaceState({}, document.title);
        }
    }, [location])


    return (
        <>
            <SeoHead
                title={t.home.seo.title}
                description={t.home.seo.description}
            />
            <SubNav items={HOME_NAV} />
            <HeroSpace />
            <ServicesSection />
            <WorkflowSection />
            <WhyMeSection />
            <ContactsSection />
        </>
    )
}