import Reveal from './Reveal';
import CopyContacts from './CopyContacts';
import { useLanguage } from '../contexts/LanguageContext';
import ShareButton from './ShareButton';



export default function OtherContactsSection() {

    const { t } = useLanguage();
    const text = t.contact.others;

    return (
        <section id="others" className="about-block">
            <div className="container">
                <div className="about-head">
                    <Reveal as="h2" from="up" className="section-title">{text.title}</Reveal>
                </div>

                <CopyContacts><ShareButton text={t.contact.others.share_btn} /></CopyContacts>
            </div>
        </section>
    )
}