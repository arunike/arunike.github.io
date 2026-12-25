import { useId } from "react";
import { ArtFrame } from "../../../../components/sections/featuredProjects/components/art/artParts";

const SCREEN = { x: 40, y: 50, width: 720, height: 400 };
const TUNNEL = { y: 250, height: 64 };
const CORRIDORS = [104, 396];
const PELLET_XS = Array.from({ length: 16 }, (_, index) => 100 + index * 40);
const WALL_XS = [100, 260, 420, 580];
const WALL = { width: 120, height: 58, topY: 142, bottomY: 300 };
const GHOST_X = -96;

const Pellets = ({ y }) =>
    PELLET_XS.map((x) => (
        <circle key={x} className="art-paper" cx={x} cy={y} r="5" />
    ));

const Ghost = () => (
    <g transform={`translate(${GHOST_X} ${TUNNEL.y})`}>
        <path
            className="art-paper"
            d="M-25 25V-3a25 25 0 0 1 50 0V25L16 17 8 25 0 17-8 25-16 17Z"
        />
        <circle className="art-ink" cx="-4" cy="-6" r="5" />
        <circle className="art-ink" cx="13" cy="-6" r="5" />
    </g>
);

// Pacman clears a corridor with a ghost behind, and leaves through the tunnel.
export const PacmanArt = () => {
    const clipId = useId();
    const right = SCREEN.x + SCREEN.width;
    const bottom = SCREEN.y + SCREEN.height;
    const tunnelTop = TUNNEL.y - TUNNEL.height / 2;
    const tunnelBottom = TUNNEL.y + TUNNEL.height / 2;

    return (
        <ArtFrame>
            <clipPath id={clipId}>
                <rect {...SCREEN} rx="18" />
            </clipPath>
            <rect className="art-ink" {...SCREEN} rx="18" />
            <path
                className="maze-wall"
                d={`M${SCREEN.x} ${tunnelTop}V${SCREEN.y + 18}a18 18 0 0 1 18-18H${right - 18}a18 18 0 0 1 18 18V${tunnelTop}M${SCREEN.x} ${tunnelBottom}V${bottom - 18}a18 18 0 0 0 18 18H${right - 18}a18 18 0 0 0 18-18V${tunnelBottom}`}
            />
            {WALL_XS.map((x) =>
                [WALL.topY, WALL.bottomY].map((y) => (
                    <rect
                        key={`${x}-${y}`}
                        className="maze-wall"
                        x={x}
                        y={y}
                        width={WALL.width}
                        height={WALL.height}
                        rx="14"
                    />
                ))
            )}
            {[...CORRIDORS, TUNNEL.y].map((y) => (
                <Pellets key={y} y={y} />
            ))}
            <g clipPath={`url(#${clipId})`}>
                <g className="maze-chase">
                    {/* Hides the pellets already eaten. */}
                    <rect
                        className="art-ink"
                        x={-SCREEN.width * 2}
                        y={TUNNEL.y - 10}
                        width={SCREEN.width * 2}
                        height="20"
                    />
                    <Ghost />
                    <g transform={`translate(0 ${TUNNEL.y})`}>
                        <path
                            className="art-accent maze-jaw-top"
                            d="M-27 0A27 27 0 0 1 27 0Z"
                        />
                        <path
                            className="art-accent maze-jaw-bottom"
                            d="M-27 0A27 27 0 0 0 27 0Z"
                        />
                    </g>
                </g>
            </g>
        </ArtFrame>
    );
};
