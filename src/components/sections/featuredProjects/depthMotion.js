const HOLD_SHARE = 0.3;
const FINAL_HOLD = 0.45;

const COPY_LEAVE_WINDOW = [0, 0.3];
const COPY_ENTER_WINDOW = [0.55, 1];
const CHAR_STAGGER_SHARE = 0.5;
const CHAR_TRAVEL_PERCENT = 115;

const APPROACH_DEPTH = 2.4;
const PASSING_DEPTH = 0.7;
const PASSING_SPAN = 0.55;
const PASSING_DRIFT = 0.82;
const FOG_WINDOW = [0.95, 0.55];

// Distance from the viewer at rest. Nearer layers grow faster as the camera
// moves, which is what separates them into planes.
export const LAYER_DISTANCE = { front: 0.82, middle: 1, back: 1.3 };

export const clamp = (value, min = 0, max = 1) =>
    Math.min(Math.max(value, min), max);
const within = (value, [start, end]) => clamp((value - start) / (end - start));
const easeInOutSine = (value) => 0.5 - 0.5 * Math.cos(Math.PI * value);
const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3);

// The camera position is the index of the station in view. -1 is the approach
// to the first one, and fractions are travel between two.
export const getCameraPosition = (scrollProgress, totalStations) => {
    const moves = totalStations - 1;
    const travelled = scrollProgress * (moves + FINAL_HOLD);
    const settled = Math.floor(travelled);
    return Math.min(
        settled + within(travelled - settled, [HOLD_SHARE, 1]),
        moves
    );
};

const splitPosition = (position) => {
    const settled = Math.floor(position);
    return { settled, travel: position - settled };
};

const getOffset = (index, position) => {
    const { settled, travel } = splitPosition(position);
    return index - settled - easeInOutSine(travel);
};

// Only arriving stations fade, and as one group. A departing station stays
// solid until it is off screen, so two projects never blend together.
export const getSceneOpacity = (index, position) => {
    const offset = getOffset(index, position);
    if (offset > 0) return within(offset, FOG_WINDOW);
    return offset > -PASSING_SPAN ? 1 : 0;
};

export const getLayerPose = (index, position, distance, viewportWidth) => {
    const offset = getOffset(index, position);
    if (offset > 0) {
        return { x: 0, scale: distance / (distance + offset * APPROACH_DEPTH) };
    }
    const passed = clamp(-offset / PASSING_SPAN);
    return {
        x: (passed * passed * PASSING_DRIFT * viewportWidth) / distance,
        scale: distance / (distance - passed * PASSING_SPAN * PASSING_DEPTH),
    };
};

// Leaving ends before entering starts, so two blocks of copy never share the
// column.
export const getCopyPresence = (index, position) => {
    const { settled, travel } = splitPosition(position);
    if (index === settled) {
        return { enter: 1, leave: within(travel, COPY_LEAVE_WINDOW) };
    }
    if (index === settled + 1) {
        return { enter: within(travel, COPY_ENTER_WINDOW), leave: 0 };
    }
    return { enter: 0, leave: 0 };
};

export const getCharShift = (charIndex, charCount, { enter, leave }) => {
    const start = (charIndex / Math.max(charCount, 1)) * CHAR_STAGGER_SHARE;
    const span = [start, start + 1 - CHAR_STAGGER_SHARE];
    return (
        (1 -
            easeOutCubic(within(enter, span)) -
            easeInOutSine(within(leave, span))) *
        CHAR_TRAVEL_PERCENT
    );
};
