import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { scrollToSection } from '../utils/scrollToSection';

const SHOW_AFTER = 240;   // px di scroll dopo cui compare (0 = sempre visibile)
const SPY_OFFSET = 140;   // una sezione è "corrente" quando il suo bordo superiore supera questa distanza
const EASE = [0.22, 1, 0.36, 1];

export default function SubNav({ items }) {
    const { lang } = useLanguage();
    const [visible, setVisible] = useState(false);
    const [active, setActive] = useState(null);
    const listRef = useRef(null);

    useEffect(() => {
        const scroller = document.querySelector('.page-scroll');
        if (!scroller) return;

        let frame = 0;

        const update = () => {
            frame = 0;
            setVisible(scroller.scrollTop >= SHOW_AFTER);

            const top = scroller.getBoundingClientRect().top;
            let current = null;
            for (const { id } of items) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top - top <= SPY_OFFSET) current = id;
            }

            // in fondo alla pagina l'ultima voce deve risultare attiva
            const scrollable = scroller.scrollHeight > scroller.clientHeight + 8;
            const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
            if (scrollable && atBottom) current = items[items.length - 1].id;

            setActive(current);
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        scroller.addEventListener('scroll', onScroll, { passive: true });
        update();

        return () => {
            scroller.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
        };
    }, [items]);

    // su mobile la barra scorre in orizzontale: tiene la voce attiva al centro
    useEffect(() => {
        const list = listRef.current;
        const link = list?.querySelector('.is-active');
        if (!list || !link) return;

        list.scrollTo({
            left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2,
            behavior: 'smooth',
        });
    }, [active, visible]);

    const labelOf = (label) => (typeof label === 'string' ? label : label[lang] ?? label.it);

    return (
        <AnimatePresence>
            {visible && (
                <motion.nav
                    className="subnav"
                    aria-label={lang === 'it' ? 'Sezioni della pagina' : 'Page sections'}
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }}
                    exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: 'easeIn' } }}
                >
                    <div className="container">
                        <ul className="subnav__list" ref={listRef}>
                            {items.map(({ id, label }) => (
                                <li key={id}>
                                    <a
                                        href={`#${id}`}
                                        className={`subnav__link${active === id ? ' is-active' : ''}`}
                                        aria-current={active === id ? 'location' : undefined}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollToSection(id);
                                        }}
                                    >
                                        {labelOf(label)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
}