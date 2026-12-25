// An empty value means no filter, shown by `allLabel`.
const FilterSelect = ({ label, allLabel, options, value, onChange }) => (
    <div className="archive-field archive-field-select">
        <select
            aria-label={label}
            value={value}
            onChange={(event) => onChange(event.target.value)}
        >
            <option value="">{allLabel}</option>
            {options.map((name) => (
                <option key={name}>{name}</option>
            ))}
        </select>
    </div>
);

export default FilterSelect;
