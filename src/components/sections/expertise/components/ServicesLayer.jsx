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

const PRICE_RULES = ["items", "delivery", "tax"];

const getCacheDotClass = (index) => {
    if (index === 0) return "svc-dot svc-cache-hit";
    return index === 3 ? "svc-dot-off" : "svc-dot";
};

const getEventClass = (column, cell) => {
    if (column !== PEAK_BAR) return "svc-event";
    return cell === 0 ? "svc-event-hot svc-event-new" : "svc-event-hot";
};

// One layer down: the services answering each part of the screen above.
const ServicesLayer = () => (
    <LayerSvg>
        <path
            className="svc-wire"
            d={`M${LEFT_BUS} 68V${ROWS[4].y + 32}M${RIGHT_BUS} 68V440M${RIGHT_BUS} 68H${PROFILE.x}M${LEFT_BUS} 68H${SEARCH.x + SEARCH.width}M${RIGHT_BUS} 248H${SUMMARY.x}`}
        />
        {ROWS.map((row) => (
            <path
                key={row.y}
                className="svc-wire"
                d={`M${LEFT_BUS} ${row.y + 32}H${row.x + row.width}`}
            />
        ))}
        <path className="svc-route" d={ORDER_PATH} />
        <path className="svc-route" d={CACHE_PATH} />
        <path
            className="svc-signal svc-signal-order"
            d={ORDER_PATH}
            pathLength="100"
        />
        <path
            className="svc-signal svc-signal-cache"
            d={CACHE_PATH}
            pathLength="100"
        />

        <Box box={SEARCH} radius={28} className="svc-node" />
        <text className="svc-label" x={SEARCH.x + 28} y="74">
            search service
        </text>
        {[0, 1, 2].map((dot) => (
            <circle
                key={dot}
                className="svc-dot svc-thinking"
                style={{ "--step": dot }}
                cx={SEARCH.x + SEARCH.width - 62 + dot * 16}
                cy="68"
                r="4"
            />
        ))}

        {ROWS.map((row, index) => (
            <g key={row.y}>
                <Box box={row} className="svc-node" />
                <text className="svc-label" x={row.x + 20} y={row.y + 38}>
                    {`cache / order ${index + 1}`}
                </text>
                <circle
                    className={getCacheDotClass(index)}
                    cx={row.x + row.width - 26}
                    cy={row.y + 32}
                    r="6"
                />
            </g>
        ))}

        <Box box={CHART} radius={14} className="svc-node" />
        <text className="svc-label svc-label-large" x={CHART.x + 30} y="90">
            order events
        </text>
        {BARS.map((bar, column) =>
            range(bar.cells).map((cell) => (
                <rect
                    key={`${bar.x}-${cell}`}
                    className={getEventClass(column, cell)}
                    style={{ "--step": column }}
                    x={bar.x}
                    y={bar.y + cell * (CELL.size + CELL.gap)}
                    width={bar.width}
                    height={CELL.size}
                    rx="4"
                />
            ))
        )}
        <path className="svc-wire" d="M422 440H878" />

        <circle className="svc-auth-ring" cx="968" cy="68" r="28" />
        <circle className="svc-node" cx="968" cy="68" r="28" />
        <path
            className="svc-key"
            d="M957 68A7 7 0 1 0 971 68A7 7 0 1 0 957 68M971 68H984M980 68V74"
        />
        <text className="svc-label" x={PROFILE.x + 72} y="74">
            auth service
        </text>

        <Box box={SUMMARY} radius={14} className="svc-node" />
        <text className="svc-label svc-label-large" x="966" y="168">
            pricing service
        </text>
        {PRICE_RULES.map((rule, index) => (
            <g key={rule}>
                <text className="svc-label" x="966" y={218 + index * 38}>
                    {rule}
                </text>
                <path
                    className="svc-wire"
                    d={`M1090 ${213 + index * 38}H1180L1200 332`}
                />
                <path
                    className="svc-signal svc-signal-price"
                    style={{ "--step": index }}
                    d={`M1090 ${213 + index * 38}H1180L1200 332`}
                    pathLength="100"
                />
                <circle
                    className="svc-dot"
                    cx="1090"
                    cy={213 + index * 38}
                    r="5"
                />
            </g>
        ))}
        <circle className="svc-dot svc-total" cx="1200" cy="338" r="11" />

        <Box box={ACTION} radius={40} className="svc-gateway" />
        <text
            className="svc-label svc-label-ink"
            x="1100"
            y="447"
            textAnchor="middle"
        >
            POST /orders
        </text>
        {[
            [RIGHT_BUS, 260],
            [LEFT_BUS, 260],
            [RIGHT_BUS, 440],
        ].map(([x, y]) => (
            <circle
                key={`${x}-${y}`}
                className="svc-joint"
                cx={x}
                cy={y}
                r="5"
            />
        ))}
    </LayerSvg>
);

export default ServicesLayer;
