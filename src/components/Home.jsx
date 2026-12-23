import Landing from "../HomeUI/Landing";
import Stats from "../HomeUI/Stats";
import Welcome from "../HomeUI/Welcome";
import WorldClocks from "../HomeUI/WorldClocks";
import ServicesOverview from "../HomeUI/ServicesOverview";
import Destinations from "../HomeUI/Destinations";
import FlightMap from "../HomeUI/FlightMap";
import ToolsBanner from "../HomeUI/ToolsBanner";
import FAQ from "../HomeUI/FAQ";

function Home() {
  return (
    <>
      <Landing />
      <div className="home-stats-wrapper">
        <Stats />
      </div>
      <Welcome />
      <WorldClocks />
      <ServicesOverview />
      <Destinations />
      <FlightMap />
      <ToolsBanner />
      <FAQ />
    </>
  );
}

export default Home;
