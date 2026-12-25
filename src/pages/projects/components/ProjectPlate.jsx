import PreviewMedia from "../../../components/PreviewMedia";
import { getProjectArt } from "../../../components/sections/featuredProjects/components/ProjectArt";
import { getPlateColor } from "../projectGallery";

// A project's artwork, or its own recording, on a colored background.
const ProjectPlate = ({ project, isLoaded = true }) => {
    const { id, title, image, fillsPlate } = project;
    const Art = getProjectArt(id);

    return (
        <div
            className="project-plate"
            style={{ "--station-color": getPlateColor(project) }}
        >
            <div data-fills={fillsPlate || undefined}>
                {Art && <Art />}
                {!Art && isLoaded && (
                    <PreviewMedia src={image} alt={`${title} preview`} />
                )}
            </div>
        </div>
    );
};

export default ProjectPlate;
