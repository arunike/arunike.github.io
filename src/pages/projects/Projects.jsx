import "../../css/pages/projects.css";
import "../../css/sections/featured-projects-art.css";
import "../../css/sections/featured-projects-art-motion.css";

import { useMemo, useState } from "react";
import Footer from "../../components/sections/footer/Footer";
import useMediaQuery from "../../hooks/useMediaQuery";
import { GITHUB_URL } from "../../utils/profileLinks";
import splitChars from "../../utils/splitChars";
import ProjectDetails from "./components/ProjectDetails";
import ProjectRow from "./components/ProjectRow";
import ProjectsFilters from "./components/ProjectsFilters";
import { projects } from "./components/projectsData";
import {
    ALL_TECHNOLOGIES,
    findProjects,
    groupProjects,
    technologies,
} from "./projectGroups";

const WIDE_LAYOUT = "(min-width: 1001px)";

const Projects = () => {
    const [search, setSearch] = useState("");
    const [technology, setTechnology] = useState(ALL_TECHNOLOGIES);
    const [pickedId, setPickedId] = useState(null);
    const isWide = useMediaQuery(WIDE_LAYOUT);

    const matches = useMemo(
        () => findProjects({ search, technology }),
        [search, technology]
    );
    const groups = useMemo(() => groupProjects(matches), [matches]);

    // The side panel is never empty. On phones every row starts closed.
    const picked =
        matches.find(({ id }) => id === pickedId) ??
        (isWide ? groups[0]?.projects[0] : undefined);

    const isFiltered = search !== "" || technology !== ALL_TECHNOLOGIES;
    const clearFilters = () => {
        setSearch("");
        setTechnology(ALL_TECHNOLOGIES);
    };

    return (
        <div className="page projects-page">
            <section className="archive">
                <header className="archive-header">
                    <h1 aria-label="My Projects">
                        <span className="masked-line" aria-hidden="true">
                            {splitChars("My Projects")}
                        </span>
                    </h1>
                    <p className="archive-label" role="status">
                        {isFiltered
                            ? `${matches.length} of ${projects.length} projects`
                            : `${projects.length} projects, ${technologies.length} technologies`}
                    </p>
                </header>

                <ProjectsFilters
                    search={search}
                    technology={technology}
                    isFiltered={isFiltered}
                    onSearchChange={setSearch}
                    onTechnologyChange={setTechnology}
                    onClear={clearFilters}
                />

                <div className="archive-index">
                    {groups.map((group) => (
                        <div key={group.title} className="archive-group">
                            <h2 className="archive-label">{group.title}</h2>
                            <ul>
                                {group.projects.map((project) => (
                                    <ProjectRow
                                        key={project.id}
                                        project={project}
                                        isPicked={project.id === picked?.id}
                                        isWide={isWide}
                                        onPick={() => setPickedId(project.id)}
                                        onToggle={() =>
                                            setPickedId((current) =>
                                                current === project.id
                                                    ? null
                                                    : project.id
                                            )
                                        }
                                    />
                                ))}
                            </ul>
                        </div>
                    ))}
                    {matches.length === 0 && (
                        <p className="archive-empty">
                            Nothing matches that yet. Try another word, or clear
                            the filters.
                        </p>
                    )}
                    <a
                        className="pill-link archive-more"
                        href={`${GITHUB_URL}?tab=repositories`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        More on GitHub
                    </a>
                </div>

                {isWide && picked && (
                    <aside className="archive-panel" aria-label={picked.title}>
                        {/* The key replays the entrance for each project. */}
                        <ProjectDetails key={picked.id} project={picked} />
                    </aside>
                )}
            </section>
            <Footer />
        </div>
    );
};

export default Projects;
