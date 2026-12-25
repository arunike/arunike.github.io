import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../../../utils/prefersReducedMotion";
import ProjectLinks from "./ProjectLinks";
import ProjectPlate from "./ProjectPlate";
import ProjectTags from "./ProjectTags";

const Exhibit = ({ project, onOpen }) => {
    const { id, title, category, summary, description, tags } = project;
    const exhibitRef = useRef(null);
    const [isSeen, setIsSeen] = useState(false);

    useEffect(() => {
        const exhibit = exhibitRef.current;
        exhibit.toggleAttribute("data-waiting", !prefersReducedMotion());

        // The artwork only plays, and recordings only load, once in view.
        const observer = new IntersectionObserver(([{ isIntersecting }]) => {
            exhibit.toggleAttribute("data-live", isIntersecting);
            if (!isIntersecting) return;
            exhibit.removeAttribute("data-waiting");
            setIsSeen(true);
        });
        observer.observe(exhibit);
        return () => observer.disconnect();
    }, []);

    return (
        <li ref={exhibitRef} id={id} className="exhibit">
            <ProjectPlate project={project} isLoaded={isSeen} />
            <p className="exhibit-category archive-label">{category}</p>
            <h2>
                {/* Its click area covers the whole card. */}
                <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => onOpen(project)}
                >
                    {title}
                </button>
            </h2>
            <p className="exhibit-summary">{summary ?? description}</p>
            <ProjectTags tags={tags} />
            <div className="project-links">
                <ProjectLinks project={project} />
            </div>
        </li>
    );
};

export default Exhibit;
