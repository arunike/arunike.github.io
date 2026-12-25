import { useEffect, useRef } from "react";
import ProjectLinks, { DemoList } from "./ProjectLinks";
import ProjectPlate from "./ProjectPlate";
import ProjectTags from "./ProjectTags";

const TITLE_ID = "project-dialog-title";

const ProjectDialog = ({ project, onClose }) => {
    const dialogRef = useRef(null);
    const { title, category, description, tags, demoLinks } = project;

    useEffect(() => {
        dialogRef.current.showModal();
    }, []);

    // Closing before React removes it returns focus to the card.
    const close = () => dialogRef.current.close();
    const closeFromBackdrop = ({ target }) => {
        if (target === dialogRef.current) close();
    };

    return (
        <dialog
            ref={dialogRef}
            className="project-dialog"
            aria-labelledby={TITLE_ID}
            data-live
            data-lenis-prevent
            onClose={onClose}
            onClick={closeFromBackdrop}
        >
            <button
                type="button"
                className="project-dialog-close"
                aria-label="Close"
                onClick={close}
            />
            <div className="project-dialog-body">
                <ProjectPlate project={project} />
                <div className="project-dialog-copy">
                    <p className="archive-label">{category}</p>
                    <h2 id={TITLE_ID}>{title}</h2>
                    <p className="project-dialog-description">{description}</p>
                    <ProjectTags tags={tags} />
                    {demoLinks && <DemoList title={title} links={demoLinks} />}
                    <div className="project-links">
                        <ProjectLinks project={project} />
                    </div>
                </div>
            </div>
        </dialog>
    );
};

export default ProjectDialog;
