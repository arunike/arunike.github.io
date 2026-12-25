import splitChars from "../utils/splitChars";

// The same opening for the Projects and Courses pages: a title, one line about
// the page, something beside them, then a row of filters.
const ArchiveHeader = ({ title, intro, aside, filters, status }) => (
    <header className="archive-header">
        <div className="archive-top">
            <div>
                <h1 aria-label={title}>
                    <span className="masked-line" aria-hidden="true">
                        {splitChars(title)}
                    </span>
                </h1>
                <p className="archive-intro">{intro}</p>
            </div>
            {aside}
        </div>
        <div className="archive-toolbar">
            {filters}
            <p className="archive-label" role="status">
                {status}
            </p>
        </div>
    </header>
);

export default ArchiveHeader;
