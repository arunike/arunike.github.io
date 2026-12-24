import { useEffect, useState } from "react";

const SHOW_AFTER = 400;
// Ignores the tiny scroll corrections made while sections pin.
const MIN_SCROLL_STEP = 6;
const IDLE_HIDE_DELAY = 2500;

// Shown only while scrolling up, so it never sits on text being read.
const BackToTop = ({ scrollTo }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        let lastY = window.scrollY;
        let idleTimer;

        const handleScroll = () => {
            const step = window.scrollY - lastY;
            if (Math.abs(step) < MIN_SCROLL_STEP) return;

            lastY = window.scrollY;
            setVisible(step < 0 && lastY > SHOW_AFTER);
            clearTimeout(idleTimer);
            idleTimer = setTimeout(() => setVisible(false), IDLE_HIDE_DELAY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            clearTimeout(idleTimer);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleClick = () => {
        const didScroll = scrollTo ? scrollTo(0, { duration: 1.2 }) : false;

        if (!didScroll) {
            window.scrollTo({ top: 0, behavior: "auto" });
        }
    };

    return (
        <button
            className={`back-to-top ${visible ? "back-to-top--visible" : ""}`}
            onClick={handleClick}
            aria-label="Back to top"
        >
            <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <polyline points="18 15 12 9 6 15" />
            </svg>
            <span>Top</span>
        </button>
    );
};

export default BackToTop;
