import { ALL_TECHNOLOGIES, technologies } from "../projectGallery";

const ProjectsFilters = ({
    search,
    technology,
    isFiltered,
    onSearchChange,
    onTechnologyChange,
    onClear,
}) => (
    <div className="archive-filters">
        <div className="archive-field">
            <input
                type="search"
                aria-label="Search projects"
                placeholder="Search projects"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
            />
        </div>
        <div className="archive-field archive-field-select">
            <select
                aria-label="Technology"
                value={technology}
                onChange={(event) => onTechnologyChange(event.target.value)}
            >
                {[ALL_TECHNOLOGIES, ...technologies].map((name) => (
                    <option key={name} value={name}>
                        {name === ALL_TECHNOLOGIES ? "All technologies" : name}
                    </option>
                ))}
            </select>
        </div>
        {isFiltered && (
            <button type="button" className="archive-clear" onClick={onClear}>
                Clear
            </button>
        )}
    </div>
);

export default ProjectsFilters;
