import { useRef } from "react";
import ReactGA from "react-ga4";
import {
    EMAIL,
    GITHUB_URL,
    LINKEDIN_URL,
    NEW_TAB,
    RESUME_FILE_NAME,
    RESUME_URL,
} from "../../../utils/profileLinks";
import splitChars from "../../../utils/splitChars";
import CopyEmailButton from "./components/CopyEmailButton";
import Letter from "./components/Letter";
import Stamp from "./components/Stamp";
import { useEnvelopeScene } from "./useEnvelopeScene";

const HEADING = ["Let’s", "talk"];

const trackResumeDownload = () =>
    ReactGA.event({ category: "Resume", action: "download", label: "Contact" });

const LINKS = [
    { name: "LinkedIn", href: LINKEDIN_URL, ...NEW_TAB },
    { name: "GitHub", href: GITHUB_URL, ...NEW_TAB },
    {
        name: "Resume",
        href: RESUME_URL,
        download: RESUME_FILE_NAME,
        onClick: trackResumeDownload,
    },
];

const Contact = () => {
    const sectionRef = useRef(null);
    useEnvelopeScene(sectionRef);

    return (
        <section id="contact" className="contact" ref={sectionRef}>
            <div className="contact-intro">
                <h2 className="contact-heading" aria-label={HEADING.join(" ")}>
                    {HEADING.map((line) => (
                        <span
                            key={line}
                            className="masked-line"
                            aria-hidden="true"
                        >
                            {splitChars(line)}
                        </span>
                    ))}
                </h2>
                <p>
                    I’m open to software engineering roles, internships, and
                    product-focused teams. Send me a note and I’ll get back to
                    you.
                </p>
            </div>

            <div className="envelope">
                <svg
                    className="envelope-flap"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path className="flap-paper" d="M0 100V62L50 0l50 62v38Z" />
                    <path
                        className="flap-lining"
                        d="M2 100V64L50 5l48 59v36Z"
                    />
                </svg>
                <div className="letter-slot">
                    <Letter />
                </div>
                <div className="envelope-front">
                    <address>
                        <span className="contact-label">To</span>
                        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                        <CopyEmailButton />
                    </address>
                    <Stamp />
                </div>
            </div>

            <ul className="contact-links">
                {LINKS.map(({ name, ...linkProps }) => (
                    <li key={name}>
                        <a {...linkProps}>{name}</a>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Contact;
