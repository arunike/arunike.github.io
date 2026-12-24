const SERVICES_GROW = [0.26, 0.45];
const INFRASTRUCTURE_OPEN = [0.5, 0.56];
const INFRASTRUCTURE_GROW = [0.74, 0.93];
const WORD_STAGGER_SHARE = 0.6;
const DIM_WORD_OPACITY = 0.2;
const LENS_RADIUS_SHARE = 0.29;

// Fractions of the stage, visited in order while nobody is pointing.
const ROAM_STOPS = [
    { x: 0.82, y: 0.68 },
    { x: 0.5, y: 0.52 },
    { x: 0.2, y: 0.42 },
];

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const mix = (from, to, progress) => from + (to - from) * progress;
const within = (value, [start, end]) => clamp((value - start) / (end - start));
const easeInOutSine = (value) => 0.5 - 0.5 * Math.cos(Math.PI * value);
const easeInCubic = (value) => value * value * value;
const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3);

export const getLensPhase = (progress) => {
    const servicesGrowth = within(progress, SERVICES_GROW);
    const infrastructureGrowth = within(progress, INFRASTRUCTURE_GROW);
    let activeLayer = 0;
    if (servicesGrowth > 0.5) activeLayer = 1;
    if (infrastructureGrowth > 0.5) activeLayer = 2;

    return {
        servicesGrowth,
        infrastructureOpen: within(progress, INFRASTRUCTURE_OPEN),
        infrastructureGrowth,
        activeLayer,
    };
};

// Without motion the lens is skipped and each layer is simply shown in full.
export const settlePhase = ({ activeLayer }) => ({
    servicesGrowth: activeLayer >= 1 ? 1 : 0,
    infrastructureOpen: activeLayer >= 2 ? 1 : 0,
    infrastructureGrowth: activeLayer >= 2 ? 1 : 0,
    activeLayer,
});

export const getRoamPoint = (progress) => {
    const isFirstPass = progress < INFRASTRUCTURE_OPEN[0];
    const travel = isFirstPass
        ? within(progress, [0, SERVICES_GROW[1]])
        : 1 -
          within(progress, [INFRASTRUCTURE_OPEN[0], INFRASTRUCTURE_GROW[1]]);
    const scaled = travel * (ROAM_STOPS.length - 1);
    const index = Math.min(Math.floor(scaled), ROAM_STOPS.length - 2);
    const local = easeInOutSine(scaled - index);
    return {
        x: mix(ROAM_STOPS[index].x, ROAM_STOPS[index + 1].x, local),
        y: mix(ROAM_STOPS[index].y, ROAM_STOPS[index + 1].y, local),
    };
};

export const getLensRadii = (phase, center, { width, height }) => {
    const resting = Math.min(width, height) * LENS_RADIUS_SHARE;
    const covering = Math.hypot(
        Math.max(center.x, width - center.x),
        Math.max(center.y, height - center.y)
    );
    return {
        services: mix(resting, covering, easeInCubic(phase.servicesGrowth)),
        infrastructure: mix(
            resting * easeOutCubic(phase.infrastructureOpen),
            covering,
            easeInCubic(phase.infrastructureGrowth)
        ),
    };
};

export const getWordOpacity = (layer, wordIndex, wordCount, phase) => {
    if (layer === 0) return 1;
    const growth =
        layer === 1 ? phase.servicesGrowth : phase.infrastructureGrowth;
    const start = (wordIndex / wordCount) * WORD_STAGGER_SHARE;
    const lit = within(growth, [start, start + 1 - WORD_STAGGER_SHARE]);
    return mix(DIM_WORD_OPACITY, 1, lit);
};
