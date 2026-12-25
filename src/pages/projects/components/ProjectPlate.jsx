import PreviewMedia from "../../../components/PreviewMedia";
import { getPlateColor } from "../projectGallery";
import { getGalleryArt } from "./art/galleryArt";

// A project's artwork, or its own recording, on a colored background.
const ProjectPlate = ({ project, isLoaded = true }) => {
    const { id, title, image, fillsPlate } = project;
    const Art = getGalleryArt(id);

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
