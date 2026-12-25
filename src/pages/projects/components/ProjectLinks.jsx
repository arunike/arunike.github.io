const ExternalLink = (props) => (
    <a target="_blank" rel="noopener noreferrer" {...props} />
);

export const DemoList = ({ title, links }) => (
    <div className="project-demos">
        <span className="archive-label">Demos</span>
        {links.map((link, index) => (
            <ExternalLink
                key={link}
                href={link}
                aria-label={`${title} demo ${index + 1}`}
            >
                {index + 1}
            </ExternalLink>
        ))}
    </div>
);

const ProjectLinks = ({ project: { title, demoLink, ghLink } }) => (
    <>
        {demoLink && (
            <ExternalLink
                className="pill-link pill-link-accent"
                href={demoLink}
                aria-label={`Live demo of ${title}`}
            >
                Live demo
            </ExternalLink>
        )}
        {ghLink && (
            <ExternalLink
                className="pill-link"
                href={ghLink}
                aria-label={`GitHub code for ${title}`}
            >
                GitHub
            </ExternalLink>
        )}
    </>
);

export default ProjectLinks;
