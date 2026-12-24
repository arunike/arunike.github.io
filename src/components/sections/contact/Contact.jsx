import { useRef } from "react";
import ReactGA from "react-ga4";
import { FiFileText, FiGithub, FiLinkedin } from "react-icons/fi";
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

const HEADING = ["Let’s", "connect"];

const trackResumeDownload = () =>
    ReactGA.event({ category: "Resume", action: "download", label: "Contact" });

const LINKS = [
    { name: "LinkedIn", Icon: FiLinkedin, href: LINKEDIN_URL, ...NEW_TAB },
    { name: "GitHub", Icon: FiGithub, href: GITHUB_URL, ...NEW_TAB },
    {
        name: "Resume",
        Icon: FiFileText,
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
                    I’m open to full-time software engineering roles on teams
                    that care about what they ship. Tell me what you’re
                    building, and I’ll write back.
                </p>
                <ul className="contact-links">
                    {LINKS.map(({ name, Icon, ...linkProps }) => (
                        <li key={name}>
                            <a {...linkProps}>
                                <Icon aria-hidden="true" />
                                <span>{name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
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
        </section>
    );
};

export default Contact;
