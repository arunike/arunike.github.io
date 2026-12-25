import { PROGRAMS } from "./components/coursesData";

const SEASONS = ["Spring", "Summer", "Fall"];

const getTermOrder = (semester) => {
    const [season, year] = semester.split(" ");
    return Number(year) * SEASONS.length + SEASONS.indexOf(season);
};

export const groupByTerm = (courses) => {
    const terms = new Map();
    courses.forEach((course) =>
        terms.set(course.semester, [
            ...(terms.get(course.semester) ?? []),
            course,
        ])
    );
    return [...terms]
        .map(([semester, termCourses]) => ({ semester, courses: termCourses }))
        .sort(
            (first, second) =>
                getTermOrder(first.semester) - getTermOrder(second.semester)
        );
};

export const allCourses = PROGRAMS.flatMap(({ courses }) => courses);
export const allTerms = groupByTerm(allCourses);

// Without a subject, every course matches.
export const findPrograms = (subject) =>
    PROGRAMS.map((program) => ({
        ...program,
        terms: groupByTerm(
            program.courses.filter(
                (course) => !subject || course.subject === subject
            )
        ),
    })).filter(({ terms }) => terms.length > 0);
