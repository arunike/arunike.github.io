import { useId } from "react";
import {
    ArtFrame,
    at,
} from "../../../../components/sections/featuredProjects/components/art/artParts";

const COLUMNS = 4;
const TILE = { width: 130, height: 125 };
const BOARD = { x: 140, width: COLUMNS * TILE.width, height: 500 };
const TAP_ROW = 2;
// The column of the black tile in each row. It repeats, so the fall has no seam.
const PATTERN = [1, 3, 0, 2];
const ROWS = Array.from({ length: PATTERN.length * 2 }, (_, row) => row);
const STEP_SECONDS = 1.5;
// The part of each step that a row takes to fall.
const FALL_SECONDS = 0.45;

const Tiles = ({ className }) => (
    <g className="tiles-fall">
        {ROWS.map((row) => (
            <rect
                key={row}
                className={className}
                x={BOARD.x + PATTERN[row % PATTERN.length] * TILE.width}
                y={(row - PATTERN.length) * TILE.height}
                width={TILE.width}
                height={TILE.height}
            />
        ))}
    </g>
);

// Black tiles fall, and each one lights up as it is tapped.
export const PianoTilesArt = () => {
    const clipId = useId();
    const tapY = TAP_ROW * TILE.height;

    return (
        <ArtFrame>
            <clipPath id={clipId}>
                <rect
                    x={BOARD.x}
                    y={tapY}
                    width={BOARD.width}
                    height={BOARD.height - tapY}
                />
            </clipPath>
            <rect
                className="art-card"
                x={BOARD.x}
                y="-2"
                width={BOARD.width}
                height="504"
            />
            <Tiles className="art-ink" />
            <g clipPath={`url(#${clipId})`}>
                <Tiles className="tiles-tapped" />
            </g>
            <path
                className="tiles-grid"
                d={[1, 2, 3]
                    .map((column) => `M${BOARD.x + column * TILE.width} 0V500`)
                    .join("")}
            />
            {PATTERN.map((_, step) => {
                const row =
                    (TAP_ROW - step - 1 + PATTERN.length) % PATTERN.length;
                return (
                    <circle
                        key={step}
                        className="tiles-tap art-ripple"
                        style={at(step * STEP_SECONDS + FALL_SECONDS)}
                        cx={BOARD.x + (PATTERN[row] + 0.5) * TILE.width}
                        cy={tapY + TILE.height / 2}
                        r="34"
                    />
                );
            })}
        </ArtFrame>
    );
};
