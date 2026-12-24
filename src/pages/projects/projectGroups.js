import { projects } from "./components/projectsData";

export const ALL_TECHNOLOGIES = "All";

const COURSEWORK = "Coursework";

const GROUPS = [
    { title: "Featured", includes: ({ isFeatured }) => isFeatured },
    {
        title: "More projects",
        includes: ({ isFeatured, category }) =>
            !isFeatured && category !== COURSEWORK,
    },
    {
        title: COURSEWORK,
        includes: ({ category }) => category === COURSEWORK,
    },
];

export const technologies = [
    ...new Set(projects.flatMap(({ tags }) => tags)),
].sort((first, second) => first.localeCompare(second));

const matchesSearch = ({ title, description, category, tags }, search) =>
    [title, description, category, ...tags]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase());

export const findProjects = ({ search, technology }) =>
    projects.filter(
        (project) =>
            (technology === ALL_TECHNOLOGIES ||
                project.tags.includes(technology)) &&
            matchesSearch(project, search)
    );

export const groupProjects = (matches) =>
    GROUPS.map(({ title, includes }) => ({
        title,
        projects: matches.filter(includes),
    })).filter((group) => group.projects.length > 0);

const featuredIds = projects
    .filter(({ isFeatured }) => isFeatured)
    .map(({ id }) => id);

export const getFeaturedIndex = (projectId) => featuredIds.indexOf(projectId);
