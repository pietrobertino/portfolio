import Page404 from "../pages/Page404"
import { Outlet } from "react-router-dom"
import { useParams } from "react-router-dom"
import { useEffect } from "react"
import { useLanguage } from "../contexts/LanguageContext"

export default function LanguageGuard() {

    const { lang } = useParams();
    const { setLang } = useLanguage();

    useEffect(() => {
        if (lang === 'it' || lang === 'en') setLang(lang);
    }, [lang, setLang]);

    if (lang !== 'it' && lang !== 'en') {

        return (
            <Page404 />
        )
    } else return <Outlet />
}