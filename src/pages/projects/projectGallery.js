import { getStationColor } from "../../components/sections/featuredProjects/stationColors";
import { projects } from "./components/projectsData";

export const ALL_TECHNOLOGIES = "All";

const COLORS_PER_CYCLE = 6;

// The strongest work opens the gallery.
const gallery = [
    ...projects.filter(({ isFeatured }) => isFeatured),
    ...projects.filter(({ isFeatured }) => !isFeatured),
];

// Each cycle starts one color later, so no column repeats the same colors.
export const getPlateColor = (project) => {
    const index = gallery.indexOf(project);
    return getStationColor(index + Math.floor(index / COLORS_PER_CYCLE));
};

export const technologies = [
    ...new Set(projects.flatMap(({ tags }) => tags)),
].sort((first, second) => first.localeCompare(second));

const matchesSearch = ({ title, description, category, tags }, search) =>
    [title, description, category, ...tags]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase());

export const findProjects = ({ search, technology }) =>
    gallery.filter(
        (project) =>
            (technology === ALL_TECHNOLOGIES ||
                project.tags.includes(technology)) &&
            matchesSearch(project, search)
    );
