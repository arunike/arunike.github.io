import { PAGES } from "../siteConfig";

const ALL_LINKS = [
    { path: "/", label: "Home", isVisible: true },
    { path: "/projects", label: "Projects", isVisible: PAGES.projects },
    { path: "/courses", label: "Courses", isVisible: PAGES.courses },
];

export const pageLinks = ALL_LINKS.filter(({ isVisible }) => isVisible);
