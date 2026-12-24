import PreviewMedia from "../../../components/PreviewMedia";
import { getProjectArt } from "../../../components/sections/featuredProjects/components/ProjectArt";
import { getStationColor } from "../../../components/sections/featuredProjects/stationColors";
import { getFeaturedIndex } from "../projectGroups";

const ExternalLink = (props) => (
    <a target="_blank" rel="noopener noreferrer" {...props} />
);

const ProjectMedia = ({ project: { id, image, title } }) => {
    const Art = getProjectArt(id);
    if (!Art) {
        return (
            <div className="archive-media">
                <PreviewMedia src={image} alt={`${title} preview`} />
            </div>
        );
    }
    return (
        <div
            className="archive-media archive-media-art"
            style={{ "--station-color": getStationColor(getFeaturedIndex(id)) }}
            data-live
        >
            <Art />
        </div>
    );
};

const ProjectDetails = ({ project }) => {
    const { title, description, tags, demoLink, demoLinks, ghLink } = project;

    return (
        <div className="archive-details">
            <ProjectMedia project={project} />
            <p className="archive-description">{description}</p>
            <ul className="archive-tags" aria-label="Built with">
                {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                ))}
            </ul>
            {demoLinks && (
                <div className="archive-demos">
                    <span className="archive-label">Demos</span>
                    {demoLinks.map((link, index) => (
                        <ExternalLink
                            key={link}
                            href={link}
                            aria-label={`${title} demo ${index + 1}`}
                        >
                            {index + 1}
                        </ExternalLink>
                    ))}
                </div>
            )}
            <div className="archive-actions">
                {demoLink && (
                    <ExternalLink
                        className="pill-link pill-link-accent"
                        href={demoLink}
                    >
                        Live demo
                    </ExternalLink>
                )}
                {ghLink && (
                    <ExternalLink className="pill-link" href={ghLink}>
                        GitHub
                    </ExternalLink>
                )}
            </div>
        </div>
    );
};

export default ProjectDetails;
