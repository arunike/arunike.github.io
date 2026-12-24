import { BirdFeederArt } from "./art/BirdFeederArt";
import { BlueDropArt } from "./art/BlueDropArt";
import { CareerHubArt } from "./art/CareerHubArt";
import { FraudDetectionArt } from "./art/FraudDetectionArt";
import { ResumeStackArt } from "./art/ResumeStackArt";
import { WorkOpsArt } from "./art/WorkOpsArt";

const ART_BY_PROJECT = {
    careerhub: CareerHubArt,
    "real-time-fraud-detection": FraudDetectionArt,
    "resume-stack": ResumeStackArt,
    workops: WorkOpsArt,
    "blue-drop": BlueDropArt,
    "five-course-bird-feeder": BirdFeederArt,
};

export const getProjectArt = (projectId) => ART_BY_PROJECT[projectId];
