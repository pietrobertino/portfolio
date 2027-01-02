import { useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { usePage } from "../contexts/PageContext";
import SeoHead from "../components/SeoHead";
import ContactsSection from "../components/ContactsSection";
import LinksSection from "../components/LinksSection";
import CurriculumSection from "../components/CurriculumSection";
import OtherContactsSection from "../components/OtherContactsSection";
import SubNav from "../components/SubNav";
import { CONTACT_NAV } from "../data/subnav";

export default function ContactPage() {

    const { setHomePage } = usePage();
    const { t } = useLanguage();

    useEffect(() => {
        setHomePage(false);
    }, []);

    return (
        <>
            <SeoHead
                title={t.contact.seo.title}
                description={t.contact.seo.description}
            />
            <SubNav items={CONTACT_NAV} />
            <ContactsSection />
            <LinksSection />
            <CurriculumSection />
            <OtherContactsSection />
        </>
    )
}