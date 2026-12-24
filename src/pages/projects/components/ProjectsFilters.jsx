import { ALL_TECHNOLOGIES, technologies } from "../projectGroups";

const ProjectsFilters = ({
    search,
    technology,
    isFiltered,
    onSearchChange,
    onTechnologyChange,
    onClear,
}) => (
    <div className="archive-filters">
        <label className="archive-field">
            <span className="archive-label">Search</span>
            <input
                type="search"
                placeholder="Name or topic"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
            />
        </label>
        <label className="archive-field archive-field-select">
            <span className="archive-label">Technology</span>
            <select
                value={technology}
                onChange={(event) => onTechnologyChange(event.target.value)}
            >
                {[ALL_TECHNOLOGIES, ...technologies].map((name) => (
                    <option key={name}>{name}</option>
                ))}
            </select>
        </label>
        <button
            type="button"
            className="archive-clear"
            disabled={!isFiltered}
            onClick={onClear}
        >
            Clear
        </button>
    </div>
);

export default ProjectsFilters;
