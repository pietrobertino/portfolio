import { useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { usePage } from "../contexts/PageContext";
import SeoHead from "../components/SeoHead";
import ContactsSection from "../components/ContactsSection";
import LinksSection from "../components/LinksSection";
import CurriculumSection from "../components/CurriculumSection";
import OtherContactsSection from "../components/OtherContactsSection";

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
            <div className="contact-page">
                <ContactsSection />
                <div className="container contact-page__duo">
                    <LinksSection />
                    <CurriculumSection />
                </div>
                <OtherContactsSection />
            </div>
        </>
    )
}