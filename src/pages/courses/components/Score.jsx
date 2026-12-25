const MAX_SCORE = 5;

const Score = ({ label, value, kind }) => (
    <span
        className={`score score-${kind}`}
        role="img"
        aria-label={`${label}: ${value} out of ${MAX_SCORE}`}
    >
        <span className="score-label archive-label">{label}</span>
        <span className="score-marks">
            {Array.from({ length: MAX_SCORE }, (_, index) => (
                <i key={index} data-on={index < value || undefined} />
            ))}
        </span>
    </span>
);

export default Score;
