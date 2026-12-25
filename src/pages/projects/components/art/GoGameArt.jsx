import {
    ArtFrame,
    RESULT_SECONDS,
    at,
} from "../../../../components/sections/featuredProjects/components/art/artParts";

const GRID = { x: 64, y: 54, gap: 56, columns: 13, rows: 8 };
const EDGE = 32;
const STONE_RADIUS = 25;
const BLACK_STONES = [
    [5, 3],
    [6, 2],
    [7, 2],
    [6, 4],
    [7, 4],
    [2, 1],
    [3, 2],
    [2, 5],
    [10, 6],
];
const WHITE_STONES = [
    [8, 2],
    [8, 4],
    [9, 5],
    [5, 5],
    [3, 4],
    [4, 1],
    [10, 1],
    [2, 6],
];
const CAPTURED_STONES = [
    [6, 3],
    [7, 3],
];
// Takes the last open point beside the captured pair.
const WINNING_MOVE = [8, 3];
const STAR_POINTS = [
    [3, 3],
    [9, 3],
];

const getX = (column) => GRID.x + column * GRID.gap;
const getY = (row) => GRID.y + row * GRID.gap;
const right = getX(GRID.columns - 1);
const bottom = getY(GRID.rows - 1);

const GRID_PATH = [
    ...Array.from(
        { length: GRID.columns },
        (_, column) => `M${getX(column)} ${GRID.y}V${bottom}`
    ),
    ...Array.from(
        { length: GRID.rows },
        (_, row) => `M${GRID.x} ${getY(row)}H${right}`
    ),
].join("");

const Stones = ({ points, className }) =>
    points.map(([column, row]) => (
        <circle
            key={`${column}-${row}`}
            className={className}
            cx={getX(column)}
            cy={getY(row)}
            r={STONE_RADIUS}
        />
    ));

// Black surrounds two white stones, and they leave the board.
export const GoGameArt = () => (
    <ArtFrame>
        <rect
            className="art-accent"
            x={GRID.x - EDGE}
            y={GRID.y - EDGE}
            width={right - GRID.x + EDGE * 2}
            height={bottom - GRID.y + EDGE * 2}
            rx="12"
        />
        <path className="go-grid" d={GRID_PATH} />
        {STAR_POINTS.map(([column, row]) => (
            <circle
                key={column}
                className="art-ink"
                cx={getX(column)}
                cy={getY(row)}
                r="6"
            />
        ))}
        <Stones points={BLACK_STONES} className="art-ink" />
        <Stones points={WHITE_STONES} className="go-white" />
        <Stones points={CAPTURED_STONES} className="go-white go-captured" />
        <g className="art-result">
            <Stones points={[WINNING_MOVE]} className="art-ink" />
        </g>
        <circle
            className="go-ripple art-ripple"
            style={at(RESULT_SECONDS)}
            cx={getX(WINNING_MOVE[0])}
            cy={getY(WINNING_MOVE[1])}
            r={STONE_RADIUS}
        />
    </ArtFrame>
);
