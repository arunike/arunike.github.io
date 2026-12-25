import FilterSelect from "../../../components/FilterSelect";
import { technologies } from "../projectGallery";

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
        <FilterSelect
            label="Technology"
            allLabel="All technologies"
            options={technologies}
            value={technology}
            onChange={onTechnologyChange}
        />
        {isFiltered && (
            <button type="button" className="archive-clear" onClick={onClear}>
                Clear
            </button>
        )}
    </div>
);

export default ProjectsFilters;
