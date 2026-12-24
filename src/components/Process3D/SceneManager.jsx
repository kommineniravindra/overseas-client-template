import BuildingScene from "./BuildingScene";
import ReceptionScene from "./ReceptionScene";
import CounsellorScene from "./CounsellorScene";
import PresentationScene from "./PresentationScene";
import ExamPreparationScene from "./ExamPreparationScene";
import ApplicationScene from "./ApplicationScene";
import LoanScene from "./LoanScene";
import VisaScene from "./VisaScene";
import AirportScene from "./AirportScene";
import FlightScene from "./FlightScene";
import UniversityScene from "./UniversityScene";

/**
 * Mounts every connected architectural zone along one continuous Z-corridor
 * so the camera physically travels from the building exterior to campus arrival.
 */
const SceneManager = ({ progressRef }) => {
  return (
    <group>
      <BuildingScene progressRef={progressRef} />
      <ReceptionScene />
      <CounsellorScene />
      <PresentationScene />
      <ExamPreparationScene />
      <ApplicationScene />
      <LoanScene />
      <VisaScene />
      <AirportScene />
      <FlightScene />
      <UniversityScene />
    </group>
  );
};

export default SceneManager;
