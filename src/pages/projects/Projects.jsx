import "../../css/pages/archive.css";
import "../../css/pages/projects.css";
import "../../css/sections/featured-projects-art.css";
import "../../css/sections/featured-projects-art-motion.css";
import "../../css/pages/gallery-art.css";
import "../../css/pages/gallery-art-games.css";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ArchiveHeader from "../../components/ArchiveHeader";
import Footer from "../../components/sections/footer/Footer";
import { GITHUB_URL } from "../../utils/profileLinks";
import Exhibit from "./components/Exhibit";
import ProjectDialog from "./components/ProjectDialog";
import ProjectsFilters from "./components/ProjectsFilters";
import { projects } from "./components/projectsData";
import { findProjects } from "./projectGallery";

const Projects = () => {
    const [searchParams] = useSearchParams();
    const linkedId = searchParams.get("project");
    const [search, setSearch] = useState("");
    const [technology, setTechnology] = useState("");
    const [opened, setOpened] = useState(null);

    const matches = useMemo(
        () => findProjects({ search, technology }),
        [search, technology]
    );

    const isFiltered = search !== "" || technology !== "";
    const clearFilters = () => {
        setSearch("");
        setTechnology("");
    };

    // Waits a frame, because a page change scrolls to the top first.
    useEffect(() => {
        if (!linkedId) return undefined;
        const frame = requestAnimationFrame(() =>
            document.getElementById(linkedId)?.scrollIntoView()
        );
        return () => cancelAnimationFrame(frame);
    }, [linkedId]);

    return (
        <div className="page projects-page">
            <section className="archive">
                <ArchiveHeader
                    title="Projects"
                    intro={`${projects.length} projects, from AI platforms to browser games.`}
                    aside={
                        <a
                            className="pill-link"
                            href={`${GITHUB_URL}?tab=repositories`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            More on GitHub
                        </a>
                    }
                    filters={
                        <ProjectsFilters
                            search={search}
                            technology={technology}
                            isFiltered={isFiltered}
                            onSearchChange={setSearch}
                            onTechnologyChange={setTechnology}
                            onClear={clearFilters}
                        />
                    }
                    status={
                        isFiltered &&
                        `${matches.length} of ${projects.length} projects`
                    }
                />

                {matches.length > 0 ? (
                    <ul className="gallery" aria-label="Projects">
                        {matches.map((project) => (
                            <Exhibit
                                key={project.id}
                                project={project}
                                onOpen={setOpened}
                            />
                        ))}
                    </ul>
                ) : (
                    <p className="archive-empty">
                        Nothing matches that yet. Try another word, or clear the
                        filters.
                    </p>
                )}
            </section>
            <Footer />
            {opened && (
                <ProjectDialog
                    project={opened}
                    onClose={() => setOpened(null)}
                />
            )}
        </div>
    );
};

export default Projects;
