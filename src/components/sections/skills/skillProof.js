import { projects } from "../../../pages/projects/components/projectsData";
import { getSortedExperiences } from "../timeline/components/timelineData";
import { skillCategories } from "./components/skillsData";

// Jobs and projects tag a few skills under a different name.
const TAG_ALIASES = {
    Go: "Golang",
    TypeScript: "Typescript",
    HTML5: "HTML",
    CSS3: "CSS",
};

const usesSkill = (tags, skill) =>
    tags.includes(skill) || tags.includes(TAG_ALIASES[skill]);

const JOBS = getSortedExperiences()
    .reverse()
    .map(({ company, logo, technologies }) => ({
        id: company,
        kind: "job",
        logo,
        sources: [technologies],
    }));

const FEATURED = projects
    .filter(({ isFeatured }) => isFeatured)
    .map(({ title, tags }) => ({
        id: title,
        kind: "project",
        sources: [tags],
    }));

// The rest share one entry, so the whole board still fits on a screen.
const OTHER_PROJECTS = {
    id: "Other projects",
    kind: "project",
    sources: projects
        .filter(({ isFeatured }) => !isFeatured)
        .map(({ tags }) => tags),
};

export const PLACES = [...JOBS, ...FEATURED, OTHER_PROJECTS];

const ALL_SKILLS = skillCategories.flatMap(({ skills }) => skills);

// `count` is how many jobs or projects a link stands for.
export const LINKS = ALL_SKILLS.flatMap(({ name }) =>
    PLACES.map((place) => ({
        skill: name,
        place: place.id,
        kind: place.kind,
        count: place.sources.filter((tags) => usesSkill(tags, name)).length,
    })).filter(({ count }) => count > 0)
);

const hasProof = ({ name }) => LINKS.some(({ skill }) => skill === name);

export const PROVEN_CATEGORIES = skillCategories
    .map(({ title, skills }) => ({ title, skills: skills.filter(hasProof) }))
    .filter(({ skills }) => skills.length > 0);

export const UNPROVEN_SKILLS = ALL_SKILLS.filter(
    (skill) => !hasProof(skill)
).map(({ name }) => name);

const pluralize = (count, noun) => `${count} ${noun}${count === 1 ? "" : "s"}`;

const describeSkill = (links) =>
    ["job", "project"]
        .map((kind) => ({
            kind,
            total: links
                .filter((link) => link.kind === kind)
                .reduce((sum, { count }) => sum + count, 0),
        }))
        .filter(({ total }) => total > 0)
        .map(({ kind, total }) => pluralize(total, kind))
        .join(" and ");

const namePlace = ({ place, count }) =>
    place === OTHER_PROJECTS.id ? pluralize(count, "other project") : place;

export const describeSelection = ({ type, id }) => {
    const links = LINKS.filter((link) => link[type] === id);
    if (type === "skill") {
        return {
            links,
            logo: ALL_SKILLS.find(({ name }) => name === id).icon,
            summary: `Used in ${describeSkill(links)}`,
            names: links.map(namePlace),
        };
    }
    return {
        links,
        logo: PLACES.find((place) => place.id === id).logo,
        summary: `Built with ${pluralize(links.length, "skill")}`,
        names: links.map(({ skill }) => skill),
    };
};
