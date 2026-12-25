import { ArtFrame, CheckBadge, RESULT_SECONDS, at } from "./artParts";

const CARD = { width: 200, height: 76, gap: 12 };
const BOARD = { top: 44, height: 412, cardTop: 104, columnWidth: 224 };
const BOARD_COLUMNS = [
    {
        title: "Applied",
        x: 38,
        roles: ["Backend Dev", "Data Analyst", "Web Designer"],
    },
    { title: "Interview", x: 288, roles: ["Mobile Dev"] },
    { title: "Offer", x: 538, roles: [] },
];
// Keeps the dashed outline hidden while a card sits on it.
const SLOT_INSET = 2;
const TRACKED_ROLE = "Frontend Dev";
const getCardX = (column) => column.x + (BOARD.columnWidth - CARD.width) / 2;
const getCardY = (row) => BOARD.cardTop + row * (CARD.height + CARD.gap);

const JobCard = ({ x, y, role, className = "" }) => (
    <g className={`job-card ${className}`} transform={`translate(${x} ${y})`}>
        <rect
            className="job-card-body art-card"
            width={CARD.width}
            height={CARD.height}
            rx="8"
        />
        <path
            className="job-card-icon"
            d="M16 32H42V52H16ZM24 32V26H34V32M16 41H42"
        />
        <text x="54" y="37">
            {role}
        </text>
        <rect
            className="job-card-line"
            x="54"
            y="49"
            width="72"
            height="6"
            rx="3"
        />
    </g>
);

// A job tracker board, following one application until it becomes an offer.
export const CareerHubArt = () => {
    const offerX = getCardX(BOARD_COLUMNS[2]);
    const trackedY = getCardY(0);

    return (
        <ArtFrame>
            {BOARD_COLUMNS.map((column) => (
                <g key={column.title}>
                    <rect
                        className="art-panel"
                        x={column.x}
                        y={BOARD.top}
                        width={BOARD.columnWidth}
                        height={BOARD.height}
                        rx="12"
                    />
                    <text
                        className="art-text art-text-title"
                        x={getCardX(column) + 4}
                        y={BOARD.top + 39}
                    >
                        {column.title}
                    </text>
                    <rect
                        className="board-slot"
                        x={getCardX(column) + SLOT_INSET}
                        y={trackedY + SLOT_INSET}
                        width={CARD.width - SLOT_INSET * 2}
                        height={CARD.height - SLOT_INSET * 2}
                        rx="8"
                    />
                    {column.roles.map((role, index) => (
                        <JobCard
                            key={role}
                            x={getCardX(column)}
                            y={getCardY(index + 1)}
                            role={role}
                        />
                    ))}
                </g>
            ))}
            <rect
                className="art-ring art-ripple art-ripple-wide"
                style={at(RESULT_SECONDS)}
                x={offerX}
                y={trackedY}
                width={CARD.width}
                height={CARD.height}
                rx="8"
            />
            <g className="board-tracked">
                <JobCard
                    className="job-card-tracked"
                    x={offerX}
                    y={trackedY}
                    role={TRACKED_ROLE}
                />
                <CheckBadge
                    x={offerX + CARD.width - 12}
                    y={trackedY + CARD.height - 4}
                />
            </g>
        </ArtFrame>
    );
};
