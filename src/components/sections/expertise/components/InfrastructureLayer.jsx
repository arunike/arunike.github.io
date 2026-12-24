import LayerSvg, { Box } from "./LayerSvg";
import {
    ACTION,
    BARS,
    CACHE_PATH,
    CELL,
    CHART,
    LEFT_BUS,
    ORDER_PATH,
    PEAK_BAR,
    PROFILE,
    RIGHT_BUS,
    ROWS,
    SEARCH,
    SUMMARY,
    range,
} from "./sceneGeometry";

const VENTS = range(9);
const SPLIT_TARGETS = [418, 440, 462];

const ServerUnit = ({ box, index }) => {
    const middle = box.y + box.height / 2;
    return (
        <g>
            <Box box={box} radius={6} className="infra-solid" />
            {VENTS.map((vent) => (
                <path
                    key={vent}
                    className="infra-vent"
                    d={`M${box.x + 24 + vent * 14} ${middle - 13}V${middle + 13}`}
                />
            ))}
            {[0, 1, 2].map((light) => (
                <circle
                    key={light}
                    className={`infra-light infra-light-${(index + light) % 3}`}
                    cx={box.x + box.width - 26 - light * 20}
                    cy={middle}
                    r="5"
                />
            ))}
        </g>
    );
};

// The bottom layer: the machines and pods carrying the services above.
const InfrastructureLayer = () => (
    <LayerSvg>
        <path
            className="infra-cable"
            d={`M${LEFT_BUS} 68V${ROWS[4].y + 32}M${RIGHT_BUS} 68V440H${ACTION.x}M${LEFT_BUS} 260H${CHART.x}M${RIGHT_BUS} 260H${CHART.x + CHART.width}M${RIGHT_BUS} 68H${PROFILE.x}M${RIGHT_BUS} 248H${SUMMARY.x}`}
        />
        {[SEARCH, ...ROWS].map((box, index) => (
            <g key={box.y}>
                <path
                    className="infra-cable"
                    d={`M${LEFT_BUS} ${box.y + box.height / 2}H${box.x + box.width}`}
                />
                <ServerUnit box={box} index={index} />
            </g>
        ))}

        <path
            className="infra-packet infra-packet-order"
            d={ORDER_PATH}
            pathLength="100"
        />
        <path
            className="infra-packet infra-packet-cache"
            d={CACHE_PATH}
            pathLength="100"
        />

        <Box box={CHART} radius={14} className="infra-frame" />
        <text className="infra-label infra-label-large" x={CHART.x + 30} y="90">
            cluster / autoscaling
        </text>
        {BARS.map((bar, column) =>
            range(bar.cells).map((cell) => (
                <g key={`${bar.x}-${cell}`}>
                    {[0, 1].map((half) => (
                        <rect
                            key={half}
                            className={
                                column === PEAK_BAR
                                    ? "infra-pod infra-pod-new"
                                    : "infra-pod"
                            }
                            style={{
                                "--step": bar.cells - cell,
                                "--column": column,
                            }}
                            x={bar.x + half * 23}
                            y={bar.y + cell * (CELL.size + CELL.gap)}
                            width="21"
                            height={CELL.size}
                            rx="3"
                        />
                    ))}
                </g>
            ))
        )}
        <path className="infra-cable" d="M422 440H878" />

        <circle className="infra-solid" cx="968" cy="68" r="28" />
        <rect
            className="infra-lock"
            x="957"
            y="65"
            width="22"
            height="16"
            rx="3"
        />
        <path className="infra-shackle" d="M961 65V60A7 7 0 0 1 975 60V65" />
        <text className="infra-label" x={PROFILE.x + 72} y="74">
            secrets vault
        </text>

        <Box box={SUMMARY} radius={14} className="infra-frame" />
        <text className="infra-label infra-label-large" x="966" y="168">
            metrics
        </text>
        <path
            className="infra-grid"
            d="M966 210H1234M966 250H1234M966 290H1234M966 330H1234"
        />
        <path
            className="infra-trace"
            pathLength="100"
            d="M966 318 996 306 1020 312 1048 280 1074 288 1104 244 1130 256 1160 214 1188 232 1212 222 1234 226"
        />

        <Box box={ACTION} radius={40} className="infra-solid" />
        <text className="infra-label infra-label-light" x="980" y="447">
            load balancer
        </text>
        {SPLIT_TARGETS.map((y, index) => (
            <g key={y}>
                <path
                    className="infra-split"
                    d={`M1158 440C1180 440 1180 ${y} 1206 ${y}`}
                />
                <circle
                    className="infra-light infra-target"
                    style={{ "--step": index }}
                    cx="1212"
                    cy={y}
                    r="5"
                />
            </g>
        ))}
    </LayerSvg>
);

export default InfrastructureLayer;
