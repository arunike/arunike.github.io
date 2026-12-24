const STATION_COLORS = [
    "#ed6a5a",
    "#f3b61f",
    "#8ac4d0",
    "#a1cda8",
    "#f4a77a",
    "#9bc1bc",
];

export const getStationColor = (index) =>
    STATION_COLORS[index % STATION_COLORS.length];
