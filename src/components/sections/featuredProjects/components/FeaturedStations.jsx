import PreviewMedia from "../../../PreviewMedia";
import { PAGES } from "../../../../siteConfig";
import splitChars from "../../../../utils/splitChars";
import { getStationColor } from "../stationColors";
import { getProjectArt } from "./ProjectArt";

const PROJECTS_ROUTE = "#/projects";

const getProjectLink = (project) =>
    project.demoLink ||
    project.ghLink ||
    project.demoLinks?.[0] ||
    PROJECTS_ROUTE;

const formatIndex = (index) => String(index + 1).padStart(2, "0");

// Words stay whole so long titles wrap between words, not between letters.
const splitTitle = (title) =>
    title.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} className="project-title-word">
            {splitChars(word)}
        </span>
    ));

const DepthLayer = ({ plane, children }) => (
    <div className="depth-layer" data-plane={plane}>
        <div className="depth-float">{children}</div>
    </div>
);

const Station = ({ index, isActive, title, category, scene, children }) => (
    <article
        className={`project-slide depth-station ${
            isActive ? "depth-station-active" : ""
        }`}
        style={{
            "--station-color": getStationColor(index),
            "--station-index": index,
        }}
    >
        <div className="depth-copy">
            <p className="project-cat">{category}</p>
            <h3 className="project-title" aria-label={title}>
                {splitTitle(title)}
            </h3>
            {children}
        </div>
        <div className="depth-scene">{scene}</div>
    </article>
);

// A newly featured project shows its image until it has artwork of its own.
const ProjectPlate = ({ project, index }) => {
    const Art = getProjectArt(project.id);
    if (Art) {
        return (
            <div className="depth-plate">
                <Art />
            </div>
        );
    }
    return (
        <div className="depth-plate depth-plate-image">
            <PreviewMedia
                src={project.image}
                alt={`${project.title} preview`}
                loading={index === 0 ? "eager" : "lazy"}
            />
        </div>
    );
};

const ProjectStation = ({ project, index, isActive }) => {
    const projectLink = getProjectLink(project);
    const isExternal = projectLink.startsWith("http");

    return (
        <Station
            index={index}
            isActive={isActive}
            title={project.title}
            category={project.category}
            scene={
                <>
                    <DepthLayer plane="back">
                        <div className="depth-slab"></div>
                    </DepthLayer>
                    <DepthLayer plane="middle">
                        <ProjectPlate project={project} index={index} />
                    </DepthLayer>
                    <DepthLayer plane="front">
                        <span className="depth-number" aria-hidden="true">
                            {formatIndex(index)}
                        </span>
                    </DepthLayer>
                </>
            }
        >
            <p className="project-desc">{project.description}</p>
            <div className="project-tags">
                {project.tags.slice(0, 5).map((tag) => (
                    <span key={tag} className="p-tag">
                        {tag}
                    </span>
                ))}
            </div>
            <div className="project-actions">
                <a
                    className="pill-link"
                    href={projectLink}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                >
                    Open Project
                </a>
            </div>
        </Station>
    );
};

const ArchiveStation = ({ index, isActive, projectCount }) => (
    <Station
        index={index}
        isActive={isActive}
        title="More Projects"
        category="The full collection"
        scene={
            <>
                <DepthLayer plane="back">
                    <div className="depth-slab"></div>
                </DepthLayer>
                <DepthLayer plane="middle">
                    {/* Repeats the button beside it, so it stays out of the
                        tab order and the accessibility tree. */}
                    <a
                        className="depth-plate depth-doorway"
                        href={PROJECTS_ROUTE}
                        tabIndex={-1}
                        aria-hidden="true"
                    >
                        <svg viewBox="0 0 120 120" fill="none">
                            <path d="M22 98 98 22M38 22h60v60" />
                        </svg>
                    </a>
                </DepthLayer>
                <DepthLayer plane="front">
                    <span className="depth-number" aria-hidden="true">
                        {projectCount}
                    </span>
                </DepthLayer>
            </>
        }
    >
        <p className="project-desc">
            {`Browse all ${projectCount} projects, and search or filter them by technology.`}
        </p>
        <div className="project-actions">
            <a className="pill-link" href={PROJECTS_ROUTE}>
                View All Projects
            </a>
        </div>
    </Station>
);

const FeaturedStations = ({ projects, projectCount, activeIndex }) => (
    <div className="featured-projects-stage">
        {projects.map((project, index) => (
            <ProjectStation
                key={project.id || index}
                project={project}
                index={index}
                isActive={index === activeIndex}
            />
        ))}
        {PAGES.projects && (
            <ArchiveStation
                index={projects.length}
                isActive={activeIndex === projects.length}
                projectCount={projectCount}
            />
        )}
    </div>
);

export default FeaturedStations;
