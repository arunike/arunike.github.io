import { ArtFrame } from "../../../../components/sections/featuredProjects/components/art/artParts";

const BOARD = { x: 56, y: 50, size: 400, gap: 12 };
const CELL = (BOARD.size - BOARD.gap * 5) / 4;
const CELLS = [0, 1, 2, 3];
// Every row already sits to the left, so the swipe only moves the last 1024.
const TILES = [
    { value: 512, column: 0, row: 1 },
    { value: 64, column: 1, row: 1 },
    { value: 8, column: 2, row: 1 },
    { value: 128, column: 0, row: 2 },
    { value: 32, column: 1, row: 2 },
    { value: 4, column: 2, row: 2 },
    { value: 16, column: 0, row: 3 },
    { value: 2, column: 1, row: 3 },
];
const GOAL_EXPONENT = 11;
const SIDE_X = 500;

const getOffset = (cell) => BOARD.gap + cell * (CELL + BOARD.gap);

const Tile = ({ value, column, row }) => (
    <g
        transform={`translate(${BOARD.x + getOffset(column)} ${BOARD.y + getOffset(row)})`}
    >
        <rect className="tile-base" width={CELL} height={CELL} rx="8" />
        {/* The color deepens with each doubling. */}
        <rect
            className="art-accent"
            width={CELL}
            height={CELL}
            rx="8"
            fillOpacity={Math.log2(value) / GOAL_EXPONENT}
        />
        <text
            className="art-text art-text-ink tile-value"
            x={CELL / 2}
            y={CELL / 2 + 12}
            textAnchor="middle"
        >
            {value}
        </text>
    </g>
);

// One swipe joins the last two tiles into 2048.
export const Game2048Art = () => (
    <ArtFrame>
        <rect
            className="art-ink"
            x={BOARD.x}
            y={BOARD.y}
            width={BOARD.size}
            height={BOARD.size}
            rx="16"
        />
        {CELLS.map((row) =>
            CELLS.map((column) => (
                <rect
                    key={`${column}-${row}`}
                    className="tile-slot"
                    x={BOARD.x + getOffset(column)}
                    y={BOARD.y + getOffset(row)}
                    width={CELL}
                    height={CELL}
                    rx="8"
                />
            ))
        )}
        {TILES.map((tile) => (
            <Tile key={tile.value} {...tile} />
        ))}
        <Tile value={1024} column={0} row={0} />
        <g className="tile-slide">
            <Tile value={1024} column={3} row={0} />
        </g>
        <g className="art-result">
            <Tile value={2048} column={0} row={0} />
        </g>
        <g className="art-result">
            <Tile value={2} column={3} row={2} />
        </g>
        <text className="art-text art-text-title tile-title" x={SIDE_X} y="166">
            2048
        </text>
        <text className="art-text art-text-large" x={SIDE_X} y="222">
            Swipe to join
        </text>
        <path
            className="tile-track"
            d={`M${SIDE_X + 24} 310H${SIDE_X + 220}M${SIDE_X + 42} 292l-18 18 18 18`}
        />
        <circle className="tile-finger" cx={SIDE_X + 60} cy="310" r="24" />
    </ArtFrame>
);
