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

// A course can count toward two majors, as in "Computer Science + Data Science".
const getMajors = ({ major }) => major.split(" + ");

export const allTypes = [...new Set(allCourses.map(({ type }) => type))].sort();
export const allMajors = [...new Set(allCourses.flatMap(getMajors))].sort();

export const NO_FILTERS = { subject: "", type: "", major: "" };

export const matchesFilters = (course, { subject, type, major }) =>
    (!subject || course.subject === subject) &&
    (!type || course.type === type) &&
    (!major || getMajors(course).includes(major));

export const findCourses = (filters, courses = allCourses) =>
    courses.filter((course) => matchesFilters(course, filters));

export const findPrograms = (filters) =>
    PROGRAMS.map((program) => ({
        ...program,
        terms: groupByTerm(findCourses(filters, program.courses)),
    })).filter(({ terms }) => terms.length > 0);
