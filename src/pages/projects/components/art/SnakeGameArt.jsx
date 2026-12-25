import { ArtFrame } from "../../../../components/sections/featuredProjects/components/art/artParts";

const CELL = 40;
const SCREEN = { x: 60, y: 50, columns: 17, rows: 10 };
const WIDTH = SCREEN.columns * CELL;
const HEIGHT = SCREEN.rows * CELL;
// The route is 26 cells long, from edge to edge, and the apple is on cell 20.
const ROUTE = "M100 150H320V310H520V190H680V370";
const ROUTE_CELLS = 26;
const APPLE = { x: 600, y: 190 };
const NEXT_APPLE = { x: 200, y: 350 };

const Apple = ({ x, y }) => (
    <g>
        <circle className="art-accent" cx={x} cy={y + 2} r="14" />
        <path className="snake-stem" d={`M${x} ${y - 10}q1-7 8-9`} />
    </g>
);

const Score = ({ children }) => (
    <text
        className="art-text art-text-paper art-text-large"
        x={SCREEN.x + 24}
        y="96"
    >
        Score {children}
    </text>
);

const GRID_PATH = [
    ...Array.from(
        { length: SCREEN.columns - 1 },
        (_, line) => `M${SCREEN.x + (line + 1) * CELL} ${SCREEN.y}v${HEIGHT}`
    ),
    ...Array.from(
        { length: SCREEN.rows - 1 },
        (_, line) => `M${SCREEN.x} ${SCREEN.y + (line + 1) * CELL}h${WIDTH}`
    ),
].join("");

// The snake reaches an apple, scores, and grows by one block.
export const SnakeGameArt = () => (
    <ArtFrame>
        <rect
            className="art-ink"
            x={SCREEN.x}
            y={SCREEN.y}
            width={WIDTH}
            height={HEIGHT}
            rx="14"
        />
        <path className="snake-body" d={ROUTE} pathLength={ROUTE_CELLS} />
        {/* Cuts the line into blocks. */}
        <path className="snake-grid" d={GRID_PATH} />
        <rect
            className="snake-border"
            x={SCREEN.x}
            y={SCREEN.y}
            width={WIDTH}
            height={HEIGHT}
            rx="14"
        />
        <g className="snake-before">
            <Apple {...APPLE} />
            <Score>7</Score>
        </g>
        <g className="snake-after">
            <Apple {...NEXT_APPLE} />
            <Score>8</Score>
        </g>
    </ArtFrame>
);
