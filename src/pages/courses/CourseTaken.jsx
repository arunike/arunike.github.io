import "../../css/pages/archive.css";
import "../../css/pages/courses.css";

import { useEffect, useMemo, useState } from "react";
import ArchiveHeader from "../../components/ArchiveHeader";
import Footer from "../../components/sections/footer/Footer";
import CourseFilters from "./components/CourseFilters";
import CourseRow from "./components/CourseRow";
import ProgramHeader from "./components/ProgramHeader";
import TermChart from "./components/TermChart";
import {
    allCourses,
    allTerms,
    findCourses,
    findPrograms,
    matchesFilters,
    NO_FILTERS,
} from "./transcript";

const getYears = (terms) =>
    [...new Set([terms[0], terms.at(-1)].map(({ semester }) => semester))].join(
        " to "
    );

const CourseTaken = () => {
    const [filters, setFilters] = useState(NO_FILTERS);
    const [openId, setOpenId] = useState(null);
    const [jumpTarget, setJumpTarget] = useState(null);
    const programs = useMemo(() => findPrograms(filters), [filters]);
    const isFiltered = Object.values(filters).some(Boolean);

    useEffect(() => {
        if (!jumpTarget) return;
        document
            .getElementById(jumpTarget.id)
            ?.scrollIntoView({ block: "center" });
    }, [jumpTarget]);

    const pickFromChart = (course) => {
        if (!matchesFilters(course, filters)) setFilters(NO_FILTERS);
        setOpenId(course.id);
        setJumpTarget({ id: course.id });
    };

    return (
        <div className="page courses-page">
            <section className="archive">
                <ArchiveHeader
                    title="Courses"
                    intro={`${allCourses.length} courses over ${allTerms.length} semesters. Ratings are my own.`}
                    aside={
                        <TermChart
                            filters={filters}
                            openId={openId}
                            onPick={pickFromChart}
                        />
                    }
                    filters={
                        <CourseFilters
                            filters={filters}
                            isFiltered={isFiltered}
                            onChange={(change) =>
                                setFilters((current) => ({
                                    ...current,
                                    ...change,
                                }))
                            }
                            onClear={() => setFilters(NO_FILTERS)}
                        />
                    }
                    status={
                        isFiltered &&
                        `${findCourses(filters).length} of ${allCourses.length}`
                    }
                />

                {programs.length === 0 && (
                    <p className="archive-empty">
                        No course matches all of these. Try fewer filters.
                    </p>
                )}
                {programs.map(({ terms, ...program }) => (
                    <section
                        key={program.id}
                        className="program"
                        aria-label={program.title}
                    >
                        <ProgramHeader
                            program={program}
                            years={getYears(terms)}
                        />
                        <div className="score-headings" aria-hidden="true">
                            <span className="archive-label">Rating</span>
                            <span className="archive-label">Workload</span>
                        </div>
                        {terms.map(({ semester, courses }) => (
                            <div key={semester} className="archive-group">
                                <h3 className="archive-label">{semester}</h3>
                                <ul>
                                    {courses.map((course) => (
                                        <CourseRow
                                            key={course.id}
                                            course={course}
                                            isOpen={course.id === openId}
                                            onToggle={() =>
                                                setOpenId((current) =>
                                                    current === course.id
                                                        ? null
                                                        : course.id
                                                )
                                            }
                                        />
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </section>
                ))}
            </section>
            <Footer />
        </div>
    );
};

export default CourseTaken;
