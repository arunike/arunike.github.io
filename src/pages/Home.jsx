import "../css/home.css";
import "../css/sections/about.css";
import "../css/sections/skills.css";
import "../css/sections/timeline.css";
import "../css/sections/contact.css";
import "../css/sections/featured-projects.css";
import "../css/sections/featured-projects-art.css";
import "../css/sections/featured-projects-art-motion.css";
import "../css/sections/expertise.css";
import "../css/sections/expertise-motion.css";

import Landing from "../components/Landing";
import AboutMe from "../components/sections/aboutMe/AboutMe";
import FeaturedProjects from "../components/sections/featuredProjects/FeaturedProjects";
import Expertise from "../components/sections/expertise/Expertise";
import Skills from "../components/sections/skills/Skills";
import Timeline from "../components/sections/timeline/Timeline";
import Contact from "../components/sections/contact/Contact";
import Footer from "../components/sections/footer/Footer";
import ErrorBoundary from "../components/ErrorBoundary";
import { SECTIONS } from "../siteConfig";

// Named one by one, so the build can leave out the hidden ones.
const sections = [
    SECTIONS.about && AboutMe,
    SECTIONS.featuredProjects && FeaturedProjects,
    SECTIONS.expertise && Expertise,
    SECTIONS.timeline && Timeline,
    SECTIONS.skills && Skills,
    SECTIONS.contact && Contact,
].filter(Boolean);

const Home = ({ loaded }) => {
    return (
        <div className="page home-page">
            <ErrorBoundary>
                <Landing loaded={loaded} />
            </ErrorBoundary>
            {sections.map((Section, index) => (
                <ErrorBoundary key={index}>
                    <Section />
                </ErrorBoundary>
            ))}
            <ErrorBoundary>
                <Footer />
            </ErrorBoundary>
        </div>
    );
};

export default Home;
