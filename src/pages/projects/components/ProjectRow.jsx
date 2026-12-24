import { useEffect, useRef } from "react";
import ProjectDetails from "./ProjectDetails";

// Long enough that crossing rows on the way to the panel picks nothing.
const HOVER_DELAY_MS = 110;

const ProjectRow = ({ project, isPicked, isWide, onPick, onToggle }) => {
    const hoverTimer = useRef(null);
    const buttonRef = useRef(null);
    const cancelHover = () => clearTimeout(hoverTimer.current);

    useEffect(() => cancelHover, []);

    // Closing a long row above can push the tapped one off the screen.
    useEffect(() => {
        if (isPicked && !isWide) {
            buttonRef.current.scrollIntoView({ block: "nearest" });
        }
    }, [isPicked, isWide]);

    const handlePointerEnter = ({ pointerType }) => {
        if (!isWide || pointerType !== "mouse") return;
        hoverTimer.current = setTimeout(onPick, HOVER_DELAY_MS);
    };

    const state = isWide
        ? { "aria-pressed": isPicked }
        : { "aria-expanded": isPicked };

    return (
        <li className="archive-row" data-picked={isPicked || undefined}>
            <button
                ref={buttonRef}
                type="button"
                onPointerEnter={handlePointerEnter}
                onPointerLeave={cancelHover}
                onClick={isWide ? onPick : onToggle}
                {...state}
            >
                <span className="archive-title">{project.title}</span>
                <span className="archive-label">{project.category}</span>
            </button>
            {!isWide && isPicked && <ProjectDetails project={project} />}
        </li>
    );
};

export default ProjectRow;
