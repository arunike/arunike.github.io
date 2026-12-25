const ProjectTags = ({ tags }) => (
    <ul className="project-tags" aria-label="Built with">
        {tags.map((tag) => (
            <li key={tag}>{tag}</li>
        ))}
    </ul>
);

export default ProjectTags;
