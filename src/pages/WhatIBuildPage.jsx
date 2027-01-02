import ContactsSection from "../components/ContactsSection";
import ServicesSection from "../components/ServicesSection";
import WorkflowSection from '../components/WorkflowSection';
import { useLanguage } from "../contexts/LanguageContext";
import { usePage } from "../contexts/PageContext";
import { useEffect } from "react";
import SeoHead from "../components/SeoHead";
import SubNav from "../components/SubNav";
import { CLIENTS_NAV } from "../data/subnav";

export default function WhatIBuildPage() {

    const { setHomePage } = usePage();
    const { t } = useLanguage();

    useEffect(() => {
        setHomePage(false);
    }, []);

    return (
        <>
            <SeoHead
                title={t.whatibuild.seo.title}
                description={t.whatibuild.seo.description}
            />
            <SubNav items={CLIENTS_NAV} />
            <ServicesSection />
            <WorkflowSection />
            <ContactsSection />
        </>
    )
}