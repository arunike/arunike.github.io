// Every layer draws from these boxes, so what the lens shows always sits
// exactly behind the interface element it powers.
export const VIEW = { width: 1300, height: 520 };

export const range = (count) => Array.from({ length: count }, (_, i) => i);

export const SEARCH = { x: 40, y: 40, width: 320, height: 56 };
export const CHART = { x: 392, y: 40, width: 516, height: 440 };
export const PROFILE = { x: 940, y: 40, width: 320, height: 56 };
export const SUMMARY = { x: 940, y: 120, width: 320, height: 256 };
export const ACTION = { x: 940, y: 400, width: 320, height: 80 };

export const ROWS = range(5).map((index) => ({
    x: 40,
    y: 120 + index * 74,
    width: 320,
    height: 64,
}));

const BAR = { width: 44, gap: 20, baseline: 424 };
const BAR_CELLS = [4, 6, 5, 8, 7, 10, 6];
const BARS_WIDTH =
    BAR_CELLS.length * BAR.width + (BAR_CELLS.length - 1) * BAR.gap;

export const CELL = { size: 22, gap: 5 };
export const PEAK_BAR = 5;
export const BARS = BAR_CELLS.map((cells, index) => {
    const height = cells * (CELL.size + CELL.gap) - CELL.gap;
    return {
        x:
            CHART.x +
            (CHART.width - BARS_WIDTH) / 2 +
            index * (BAR.width + BAR.gap),
        y: BAR.baseline - height,
        width: BAR.width,
        height,
        cells,
    };
});

export const LEFT_BUS = 376;
export const RIGHT_BUS = 924;

// The trip an order takes, shared so the signal in one layer and the packet in
// the next follow the same wires.
export const ORDER_PATH = `M${ACTION.x} 440H${RIGHT_BUS}V260H${CHART.x + CHART.width}`;
export const CACHE_PATH = `M${CHART.x} 260H${LEFT_BUS}V${ROWS[0].y + 32}H${ROWS[0].x + ROWS[0].width}`;
