import { ArtFrame, RESULT_SECONDS, TRAVEL_SECONDS, at } from "./artParts";

const LEAD = { x: 268, y: 40, width: 264, height: 104 };
const REPORT = { y: 236, width: 212, height: 204 };
const REPORTS = [
    { name: "Chris Wong", role: "Design", x: 48, start: 0.6 },
    { name: "John Smith", role: "Engineering", x: 294, start: 1.2 },
    { name: "Alex Kim", role: "Sales", x: 540, start: 1.8, isPraised: true },
];
const BRANCH_Y = 190;
const LEAD_CENTER_X = LEAD.x + LEAD.width / 2;

const Avatar = ({ x, y, radius, className }) => (
    <>
        <circle className={className} cx={x} cy={y} r={radius} />
        <g className="art-ink">
            <circle cx={x} cy={y - radius * 0.25} r={radius * 0.32} />
            <path
                d={`M${x - radius * 0.6} ${y + radius * 0.62}a${radius * 0.6} ${radius * 0.5} 0 0 1 ${radius * 1.2} 0Z`}
            />
        </g>
    </>
);

const ReportCard = ({ name, role, x, start, isPraised }) => {
    const center = x + REPORT.width / 2;
    return (
        <g className="art-pop art-pop-soft" style={at(start + TRAVEL_SECONDS)}>
            <rect
                className={isPraised ? "art-accent" : "art-card"}
                x={x}
                y={REPORT.y}
                width={REPORT.width}
                height={REPORT.height}
                rx="12"
            />
            <Avatar
                className={isPraised ? "art-paper" : "art-accent"}
                x={center}
                y={REPORT.y + 68}
                radius={42}
            />
            <text
                className="art-text art-text-ink art-text-large"
                x={center}
                y={REPORT.y + 146}
                textAnchor="middle"
            >
                {name}
            </text>
            <text
                className="art-text art-text-ink art-text-soft"
                x={center}
                y={REPORT.y + 176}
                textAnchor="middle"
            >
                {role}
            </text>
        </g>
    );
};

// A small team chart, where one person is thanked by their lead.
export const WorkOpsArt = () => {
    const praised = REPORTS.find(({ isPraised }) => isPraised);
    const kudosX = praised.x + REPORT.width - 58;

    return (
        <ArtFrame>
            {REPORTS.map(({ name, x, start }) => {
                const path = `M${LEAD_CENTER_X} ${LEAD.y + LEAD.height}V${BRANCH_Y}H${x + REPORT.width / 2}V${REPORT.y}`;
                return (
                    <g key={name}>
                        <path className="art-line" d={path} />
                        <path
                            className="art-signal"
                            d={path}
                            pathLength="100"
                            style={at(start)}
                        />
                    </g>
                );
            })}
            <rect className="art-card" {...LEAD} rx="12" />
            <Avatar
                className="art-accent"
                x={LEAD.x + 58}
                y={LEAD.y + 52}
                radius={34}
            />
            <text
                className="art-text art-text-ink art-text-large"
                x={LEAD.x + 110}
                y={LEAD.y + 50}
            >
                San Zhang
            </text>
            <text
                className="art-text art-text-ink art-text-soft"
                x={LEAD.x + 110}
                y={LEAD.y + 78}
            >
                Team lead
            </text>
            {REPORTS.map((report) => (
                <ReportCard key={report.name} {...report} />
            ))}
            <rect
                className="art-ring art-ripple art-ripple-wide"
                style={at(RESULT_SECONDS)}
                x={praised.x}
                y={REPORT.y}
                width={REPORT.width}
                height={REPORT.height}
                rx="12"
            />
            <g className="art-result">
                <rect
                    className="kudos-pill"
                    x={kudosX - 66}
                    y={REPORT.y - 26}
                    width="132"
                    height="46"
                    rx="23"
                />
                <path
                    className="art-accent"
                    d={`M${kudosX - 38} ${REPORT.y + 9}l-11-11a6.5 6.5 0 0 1 11-7 6.5 6.5 0 0 1 11 7Z`}
                />
                <text
                    className="art-text art-text-paper"
                    x={kudosX - 16}
                    y={REPORT.y + 5}
                >
                    Kudos
                </text>
            </g>
        </ArtFrame>
    );
};
