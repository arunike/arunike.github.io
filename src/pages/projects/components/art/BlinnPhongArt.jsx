import { useId } from "react";
import { ArtFrame } from "../../../../components/sections/featuredProjects/components/art/artParts";

const SPHERE = { x: 400, y: 284, radius: 150 };
const LIGHT_Y = 62;
const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const EYE = { x: 640, y: 145 };

// The light moves, the eye stays, and the highlight sits halfway between them.
export const BlinnPhongArt = () => {
    const id = useId();
    const clipId = `${id}-sphere`;
    const glowId = `${id}-glow`;
    const shineId = `${id}-shine`;
    const surfaceY = SPHERE.y - SPHERE.radius;

    return (
        <ArtFrame>
            <defs>
                <clipPath id={clipId}>
                    <circle cx={SPHERE.x} cy={SPHERE.y} r={SPHERE.radius} />
                </clipPath>
                <radialGradient id={glowId}>
                    <stop className="shade-color" offset="0.1" />
                    <stop className="shade-color" offset="1" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={shineId}>
                    <stop offset="0.15" stopColor="#fff" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </radialGradient>
            </defs>
            <circle
                className="shade-sphere"
                cx={SPHERE.x}
                cy={SPHERE.y}
                r={SPHERE.radius}
            />
            <g clipPath={`url(#${clipId})`}>
                <g className="shade-light">
                    <circle
                        cx={SPHERE.x}
                        cy={surfaceY + 50}
                        r="220"
                        fill={`url(#${glowId})`}
                    />
                </g>
                <g className="shade-halfway">
                    <circle
                        cx={SPHERE.x}
                        cy={surfaceY + 48}
                        r="46"
                        fill={`url(#${shineId})`}
                    />
                </g>
            </g>
            <g className="shade-halfway">
                <path
                    className="shade-ray"
                    d={`M${SPHERE.x} ${surfaceY - 6}V${LIGHT_Y + 22}`}
                />
            </g>
            <g className="shade-light">
                <circle
                    className="art-accent"
                    cx={SPHERE.x}
                    cy={LIGHT_Y}
                    r="22"
                />
                {RAY_ANGLES.map((angle) => (
                    <path
                        key={angle}
                        className="shade-sunbeam"
                        d={`M${SPHERE.x} ${LIGHT_Y - 31}v-10`}
                        transform={`rotate(${angle} ${SPHERE.x} ${LIGHT_Y})`}
                    />
                ))}
            </g>
            <g transform={`translate(${EYE.x} ${EYE.y})`}>
                <path
                    className="art-contrast"
                    d="M-40 0Q0-44 40 0 0 44-40 0Z"
                />
                <circle className="art-accent" r="15" />
                <circle className="art-ink" r="6" />
            </g>
        </ArtFrame>
    );
};
