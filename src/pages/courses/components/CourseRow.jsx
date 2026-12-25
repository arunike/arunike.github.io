import { Link } from "react-router-dom";
import { projects } from "../../projects/components/projectsData";
import { PAGES } from "../../../siteConfig";
import Score from "./Score";

const CourseRow = ({ course, isOpen, onToggle }) => {
    const project = projects.find(({ id }) => id === course.projectId);
    const detailsId = `${course.id}-details`;
    const facts = [
        ["Professor", course.professor],
        ["Counts toward", course.major],
        ["Type", course.type],
    ];

    return (
        <li
            id={course.id}
            className="course"
            data-subject={course.subject}
            data-open={isOpen || undefined}
        >
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={detailsId}
                onClick={onToggle}
            >
                <span className="course-code archive-label">{course.code}</span>
                <span className="course-name">{course.name}</span>
                <Score label="Rating" value={course.rating} kind="rating" />
                <Score
                    label="Workload"
                    value={course.workload}
                    kind="workload"
                />
            </button>
            <div
                id={detailsId}
                className="course-details"
                // React 18 drops a boolean here, so pass the attribute as text.
                inert={isOpen ? undefined : ""}
            >
                <div>
                    <p>{course.description}</p>
                    <dl>
                        {facts.map(([term, value]) => (
                            <div key={term}>
                                <dt className="archive-label">{term}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                    {PAGES.projects && project && (
                        <Link
                            className="pill-link"
                            to={`/projects?project=${project.id}`}
                        >
                            {project.title} project
                        </Link>
                    )}
                </div>
            </div>
        </li>
    );
};

export default CourseRow;
