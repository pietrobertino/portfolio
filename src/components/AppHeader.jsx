import { useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext"
import { usePage } from "../contexts/PageContext";
import LanguageToggle from "./LanguageToggle";
import { NavLink, useNavigate } from "react-router-dom";
import { Download } from 'react-bootstrap-icons';

export default function AppHeader() {

    const { t, lang } = useLanguage();
    const pages = t.header;

    const { homePage } = usePage();
    const navigate = useNavigate();

    const menuRef = useRef(null);
    const togglerRef = useRef(null);

    // chiude il menu mobile, se è aperto
    const closeMenu = () => {
        if (menuRef.current?.classList.contains('show')) togglerRef.current?.click();
    };

    const handleScroll = (e, id) => {
        e.preventDefault();

        if (homePage) {
            // Se sei già in Home, scrolla direttamente
            const element = document.getElementById(id);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        } else {
            // Se sei su un'altra pagina, naviga in Home passandoti l'ID dietro le quinte
            navigate(`/${lang}`, { state: { scrollToId: id } });
        }
    };

    return (
        <header className='site-header'>
            <nav className="navbar navbar-expand-md py-3">
                <div className="container">
                    <a
                        className="brand navbar-brand"
                        href="#hero"
                        onClick={(e) => { handleScroll(e, 'hero'); closeMenu(); }}
                    >
                        Pietro Bertino
                    </a>
                    <button
                        ref={togglerRef}
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navMenu"
                        aria-controls="navMenu"
                        aria-expanded="false"
                        aria-label="Apri il menu"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div ref={menuRef} className="collapse navbar-collapse justify-content-end" id="navMenu">
                        <ul className="navbar-nav gap-md-4">
                            <li className="nav-item"><NavLink className="nav-link" to={`/${lang}`} end onClick={closeMenu}>Home</NavLink></li>
                            {
                                pages.map(page => (
                                    <li key={page.path} className="nav-item"><NavLink className="nav-link" to={`/${lang}/${page.path}`} onClick={closeMenu}>{page.title}</NavLink></li>
                                ))
                            }
                            <li className="nav-item mt-3 mt-md-0 ms-md-2" onClick={closeMenu}><LanguageToggle /></li>
                        </ul>
                        <a
                            href={lang === 'it' ? '/cvs/CV_Pietro_Bertino.pdf' : '/cvs/CV.Pietro.Bertino.pdf'}
                            className="btn btn-accent btn-cv"
                            download={lang === 'it' ? 'CV_Pietro_Bertino.pdf' : 'CV.Pietro.Bertino.pdf'}
                        >
                            <Download /> CV
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    )
}