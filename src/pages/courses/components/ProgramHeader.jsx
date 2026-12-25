const ProgramHeader = ({ program, years }) => {
    const { title, school, logo, logoFillsPlate } = program;

    return (
        <header>
            {logo && (
                <div
                    className="program-logo"
                    data-fills={logoFillsPlate || undefined}
                >
                    {/* The school is named in the text beside it. */}
                    <img src={logo} alt="" />
                </div>
            )}
            <div>
                <h2>{title}</h2>
                {school && <p className="program-school">{school}</p>}
                <p className="archive-label">{years}</p>
            </div>
        </header>
    );
};

export default ProgramHeader;
