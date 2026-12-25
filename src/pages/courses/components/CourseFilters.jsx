import FilterSelect from "../../../components/FilterSelect";
import { allMajors, allTypes, findCourses } from "../transcript";
import { SUBJECTS } from "./coursesData";

const SUBJECT_CHIPS = [{ id: "", label: "All" }, ...SUBJECTS];

const CourseFilters = ({ filters, isFiltered, onChange, onClear }) => (
    <div className="course-filters">
        <div
            className="subject-filters"
            role="group"
            aria-label="Filter by subject"
        >
            {SUBJECT_CHIPS.map(({ id, label }) => (
                <button
                    key={label}
                    type="button"
                    aria-pressed={id === filters.subject}
                    data-subject={id || undefined}
                    onClick={() => onChange({ subject: id })}
                >
                    {label}
                    <span className="archive-label">
                        {findCourses({ ...filters, subject: id }).length}
                    </span>
                </button>
            ))}
        </div>
        <div className="course-selects">
            <FilterSelect
                label="Type"
                allLabel="All types"
                options={allTypes}
                value={filters.type}
                onChange={(type) => onChange({ type })}
            />
            <FilterSelect
                label="Major"
                allLabel="All majors"
                options={allMajors}
                value={filters.major}
                onChange={(major) => onChange({ major })}
            />
            {isFiltered && (
                <button
                    type="button"
                    className="archive-clear"
                    onClick={onClear}
                >
                    Clear
                </button>
            )}
        </div>
    </div>
);

export default CourseFilters;
