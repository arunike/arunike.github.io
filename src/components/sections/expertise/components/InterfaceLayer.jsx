import LayerSvg, { Box } from "./LayerSvg";
import {
    ACTION,
    BARS,
    CHART,
    PEAK_BAR,
    PROFILE,
    ROWS,
    SEARCH,
    SUMMARY,
} from "./sceneGeometry";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const ORDERS = [
    { name: "Desk lamp", status: "Shipped" },
    { name: "Oak shelf", status: "Packed" },
    { name: "Wool throw", status: "Shipped" },
    { name: "Wall clock", status: "New" },
    { name: "Side table", status: "Packed" },
];
const NEW_ORDER_ROW = 3;
const SUMMARY_LINES = [
    { label: "Desk lamp", width: 54 },
    { label: "Wall clock", width: 46 },
    { label: "Delivery", width: 38 },
];

// The surface: a small, ordinary shop screen.
const InterfaceLayer = () => (
    <LayerSvg>
        <Box box={SEARCH} radius={28} className="ui-field" />
        <circle className="ui-icon" cx={SEARCH.x + 30} cy="66" r="8" />
        <path className="ui-icon" d="M76 72 83 79" />
        <text className="ui-text ui-muted" x={SEARCH.x + 58} y="75">
            Search orders
        </text>
        <path className="ui-caret" d="M227 56V80" />

        {ROWS.map((row, index) => (
            <g key={row.y}>
                <Box box={row} className="ui-panel" />
                {index === NEW_ORDER_ROW && (
                    <Box box={row} className="ui-row-new" />
                )}
                <rect
                    className={`ui-thumb ui-thumb-${index % 3}`}
                    x={row.x + 12}
                    y={row.y + 12}
                    width="40"
                    height="40"
                    rx="7"
                />
                <text className="ui-text" x={row.x + 68} y={row.y + 40}>
                    {ORDERS[index].name}
                </text>
                <text
                    className="ui-label ui-muted"
                    x={row.x + row.width - 16}
                    y={row.y + 38}
                    textAnchor="end"
                >
                    {ORDERS[index].status}
                </text>
            </g>
        ))}

        <Box box={CHART} radius={14} className="ui-panel" />
        <text className="ui-title" x={CHART.x + 30} y={CHART.y + 52}>
            Orders this week
        </text>
        {BARS.map((bar, index) => (
            <g key={bar.x}>
                <Box
                    box={bar}
                    radius={7}
                    className={
                        index === PEAK_BAR
                            ? "ui-accent ui-bar-peak"
                            : "ui-bar ui-bar-live"
                    }
                    style={{ "--column": index }}
                />
                <text
                    className="ui-label ui-muted"
                    x={bar.x + bar.width / 2}
                    y="456"
                    textAnchor="middle"
                >
                    {DAYS[index]}
                </text>
            </g>
        ))}

        <circle className="ui-avatar" cx="968" cy="68" r="28" />
        <circle className="ui-panel-fill" cx="968" cy="61" r="9" />
        <path className="ui-panel-fill" d="M951 86A17 14 0 0 1 985 86Z" />
        <text className="ui-text" x={PROFILE.x + 72} y="75">
            Your account
        </text>

        <Box box={SUMMARY} radius={14} className="ui-panel" />
        <text className="ui-title" x={SUMMARY.x + 26} y={SUMMARY.y + 48}>
            Your order
        </text>
        {SUMMARY_LINES.map(({ label, width }, index) => (
            <g key={label}>
                <text
                    className="ui-text"
                    x={SUMMARY.x + 26}
                    y={SUMMARY.y + 98 + index * 38}
                >
                    {label}
                </text>
                <rect
                    className="ui-bar"
                    x={SUMMARY.x + SUMMARY.width - 26 - width}
                    y={SUMMARY.y + 86 + index * 38}
                    width={width}
                    height="12"
                    rx="6"
                />
            </g>
        ))}
        <path className="ui-rule" d="M966 318H1234" />
        <text className="ui-text ui-strong" x={SUMMARY.x + 26} y="352">
            Total
        </text>
        <rect
            className="ui-ink"
            x="1160"
            y="339"
            width="74"
            height="14"
            rx="7"
        />

        <Box box={ACTION} radius={40} className="ui-ripple" />
        <g className="ui-press">
            <Box box={ACTION} radius={40} className="ui-accent" />
            <text
                className="ui-title ui-on-accent"
                x="1100"
                y="449"
                textAnchor="middle"
            >
                Place order
            </text>
        </g>
        <path
            className="ui-cursor"
            d="M1190 440V472L1198 465 1204 479 1211 476 1205 462H1216Z"
        />
    </LayerSvg>
);

export default InterfaceLayer;
