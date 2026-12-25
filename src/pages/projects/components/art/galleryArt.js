import { getProjectArt } from "../../../../components/sections/featuredProjects/components/ProjectArt";
import { AcmAlgorithmsArt } from "./AcmAlgorithmsArt";
import { BlackGoldPokerArt } from "./BlackGoldPokerArt";
import { BlinnPhongArt } from "./BlinnPhongArt";
import { CompSci559Art } from "./CompSci559Art";
import { CompSci571Art } from "./CompSci571Art";
import { CyberpunkVrArt } from "./CyberpunkVrArt";
import { Game2048Art } from "./Game2048Art";
import { GoGameArt } from "./GoGameArt";
import { LoginPageArt } from "./LoginPageArt";
import { PacmanArt } from "./PacmanArt";
import { PianoTilesArt } from "./PianoTilesArt";
import { SnakeGameArt } from "./SnakeGameArt";
import { SongOfTheWindArt } from "./SongOfTheWindArt";

// Kept apart from the featured artwork, so the homepage does not load it.
const ART_BY_PROJECT = {
    "black-gold-poker": BlackGoldPokerArt,
    "acm-algorithms": AcmAlgorithmsArt,
    "comp-sci-571": CompSci571Art,
    "cyberpunk-vr": CyberpunkVrArt,
    "piano-tiles": PianoTilesArt,
    "login-page": LoginPageArt,
    "song-of-the-wind": SongOfTheWindArt,
    "blinn-phong": BlinnPhongArt,
    "comp-sci-559": CompSci559Art,
    "game-2048": Game2048Art,
    "go-game": GoGameArt,
    pacman: PacmanArt,
    "snake-game": SnakeGameArt,
};

export const getGalleryArt = (projectId) =>
    getProjectArt(projectId) ?? ART_BY_PROJECT[projectId];
