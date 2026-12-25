import "../../css/pages/archive.css";
import "../../css/pages/courses.css";

import { useEffect, useMemo, useState } from "react";
import ArchiveHeader from "../../components/ArchiveHeader";
import Footer from "../../components/sections/footer/Footer";
import CourseRow from "./components/CourseRow";
import TermChart from "./components/TermChart";
import { SUBJECTS } from "./components/coursesData";
import { allCourses, allTerms, findPrograms } from "./transcript";

const FILTERS = [{ id: null, label: "All" }, ...SUBJECTS];

const countCourses = (subject) =>
    allCourses.filter((course) => !subject || course.subject === subject)
        .length;

const getYears = (terms) =>
    [...new Set([terms[0], terms.at(-1)].map(({ semester }) => semester))].join(
        " to "
    );

const CourseTaken = () => {
    const [subject, setSubject] = useState(null);
    const [openId, setOpenId] = useState(null);
    const [jumpTarget, setJumpTarget] = useState(null);
    const programs = useMemo(() => findPrograms(subject), [subject]);

    useEffect(() => {
        if (!jumpTarget) return;
        document
            .getElementById(jumpTarget.id)
            ?.scrollIntoView({ block: "center" });
    }, [jumpTarget]);

    const pickFromChart = (course) => {
        if (subject && subject !== course.subject) setSubject(null);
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
                            subject={subject}
                            openId={openId}
                            onPick={pickFromChart}
                        />
                    }
                    filters={
                        <div
                            className="subject-filters"
                            role="group"
                            aria-label="Filter by subject"
                        >
                            {FILTERS.map(({ id, label }) => (
                                <button
                                    key={label}
                                    type="button"
                                    aria-pressed={id === subject}
                                    data-subject={id ?? undefined}
                                    onClick={() => setSubject(id)}
                                >
                                    {label}
                                    <span className="archive-label">
                                        {countCourses(id)}
                                    </span>
                                </button>
                            ))}
                        </div>
                    }
                    status={
                        subject &&
                        `${countCourses(subject)} of ${allCourses.length} courses`
                    }
                />

                {programs.map(({ id, title, school, terms }) => (
                    <section key={id} className="program" aria-label={title}>
                        <header>
                            <h2>{title}</h2>
                            {school && <p>{school}</p>}
                            <p className="archive-label">{getYears(terms)}</p>
                        </header>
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
