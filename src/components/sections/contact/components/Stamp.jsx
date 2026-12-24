import ProfilePicture from "../../../../assets/images/profile_picture.png";

const POSTMARK_TEXT = "Richie Zhou • Let’s connect •";
const today = new Date();
const POSTMARK_DAY = today.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
});

const Stamp = () => (
    <div className="stamp" aria-hidden="true">
        <div className="stamp-edge">
            <div className="stamp-paper">
                <img
                    src={ProfilePicture}
                    alt=""
                    loading="lazy"
                    decoding="async"
                />
            </div>
        </div>
        <svg className="postmark" viewBox="0 0 190 100">
            <path
                id="postmark-ring"
                d="M50 87a37 37 0 1 1 .01 0"
                stroke="none"
            />
            <circle cx="50" cy="50" r="47" />
            <circle cx="50" cy="50" r="31" />
            <text className="postmark-ring-text">
                <textPath href="#postmark-ring" textLength="226">
                    {POSTMARK_TEXT}
                </textPath>
            </text>
            <text className="postmark-date" x="50" y="48">
                {POSTMARK_DAY}
            </text>
            <text className="postmark-date" x="50" y="62">
                {today.getFullYear()}
            </text>
            {[26, 38, 50, 62, 74].map((y) => (
                <path key={y} d={`M100 ${y}q11-7 22 0t22 0t22 0t22 0`} />
            ))}
        </svg>
    </div>
);

export default Stamp;
