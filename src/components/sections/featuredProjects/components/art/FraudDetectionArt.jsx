import { ArtFrame, RESULT_SECONDS, TickBadge, at } from "./artParts";

const ROW = { x: 48, top: 100, width: 704, height: 66, gap: 10 };
const PAYMENTS = [
    { shop: "Coffee shop", place: "New York", amount: "$4.80" },
    { shop: "Groceries", place: "New York", amount: "$62.15" },
    { shop: "Bookstore", place: "New York", amount: "$18.00" },
    { shop: "Electronics", place: "Tokyo", amount: "$2,400" },
    { shop: "Pharmacy", place: "New York", amount: "$11.40" },
];
const SUSPICIOUS_ROW = 3;

const getRowY = (row) => ROW.top + row * (ROW.height + ROW.gap);
// The scan moves at a steady pace and meets the suspicious row on the result.
const getScanTime = (row) =>
    ((row + 0.5) / (SUSPICIOUS_ROW + 0.5)) * RESULT_SECONDS;

const PaymentRow = ({ payment, y, isBlocked }) => (
    <g className={isBlocked ? "payment-blocked" : "payment"}>
        <rect
            className="payment-body"
            x={ROW.x}
            y={y}
            width={ROW.width}
            height={ROW.height}
            rx="10"
        />
        <g className="payment-card">
            <rect x={ROW.x + 20} y={y + 19} width="42" height="28" rx="4" />
            <path d={`M${ROW.x + 20} ${y + 28}h42`} />
        </g>
        <text className="art-text" x={ROW.x + 82} y={y + 42}>
            {payment.shop}
        </text>
        <text className="art-text art-text-soft" x={ROW.x + 250} y={y + 42}>
            {payment.place}
        </text>
        <text className="art-text" x={ROW.x + 540} y={y + 42} textAnchor="end">
            {payment.amount}
        </text>
    </g>
);

// A feed of card payments being checked. One, in the wrong city, is stopped.
export const FraudDetectionArt = () => {
    const suspiciousY = getRowY(SUSPICIOUS_ROW);

    return (
        <ArtFrame>
            <text className="art-text art-text-title" x={ROW.x + 4} y="70">
                Live payments
            </text>
            {PAYMENTS.map((payment, row) => (
                <g key={payment.shop}>
                    <PaymentRow payment={payment} y={getRowY(row)} />
                    {row !== SUSPICIOUS_ROW && (
                        <TickBadge
                            x={ROW.x + 640}
                            y={getRowY(row) + ROW.height / 2}
                            start={getScanTime(row)}
                        />
                    )}
                </g>
            ))}
            <g className="art-result-fade">
                <PaymentRow
                    payment={PAYMENTS[SUSPICIOUS_ROW]}
                    y={suspiciousY}
                    isBlocked
                />
            </g>
            <g className="art-result">
                <rect
                    className="art-ink"
                    x={ROW.x + 584}
                    y={suspiciousY + 14}
                    width="104"
                    height="38"
                    rx="19"
                />
                <text
                    className="art-text art-text-paper"
                    x={ROW.x + 636}
                    y={suspiciousY + 41}
                    textAnchor="middle"
                >
                    Blocked
                </text>
            </g>
            <rect
                className="art-ring art-ripple art-ripple-wide"
                style={at(RESULT_SECONDS)}
                x={ROW.x}
                y={suspiciousY}
                width={ROW.width}
                height={ROW.height}
                rx="10"
            />
            <path
                className="payment-scan"
                d={`M${ROW.x - 16} ${ROW.top}h${ROW.width + 32}`}
            />
        </ArtFrame>
    );
};
