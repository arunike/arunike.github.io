import { VIEW } from "./sceneGeometry";

const LayerSvg = ({ children }) => (
    <svg
        viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
    >
        {children}
    </svg>
);

export const Box = ({ box, radius = 10, className, style }) => (
    <rect
        className={className}
        style={style}
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        rx={radius}
    />
);

export default LayerSvg;
