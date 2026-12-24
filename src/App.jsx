import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Whatsapp from "./components/Whatsapp";
import Home from "./components/Home";
import Services from "./components/Services";
import Process from "./components/Process";
import About from "./components/About";
import Contact from "./components/Contact";
import StudentVisa from "./services/StudentVisa";
import WorkPermit from "./services/WorkPermit";
import PrConsultancy from "./services/PrConsultancy";
import IeltsCoaching from "./services/IeltsCoaching";
import CareerCounselling from "./services/CareerCounselling";
import ScholarshipGuide from "./services/ScholarshipGuide";
import LoanAssistance from "./services/LoanAssistance";
import PostArrivalSupport from "./services/PostArrivalSupport";
import Tools from "./tools/Tools";
import DestinationDetail from "./destinations/DestinationDetail";
import NotFound from "./components/NotFound";
import Footer from "./HomeUI/Footer";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/student-visa" element={<StudentVisa />} />
        <Route path="/services/work-permit" element={<WorkPermit />} />
        <Route path="/services/pr-consultancy" element={<PrConsultancy />} />
        <Route path="/services/ielts-coaching" element={<IeltsCoaching />} />
        <Route
          path="/services/career-counselling"
          element={<CareerCounselling />}
        />
        <Route
          path="/services/scholarship-guide"
          element={<ScholarshipGuide />}
        />
        <Route path="/services/loan-assistance" element={<LoanAssistance />} />
        <Route
          path="/services/post-arrival-support"
          element={<PostArrivalSupport />}
        />
        <Route path="/process" element={<Process />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/destinations/:slug" element={<DestinationDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Whatsapp />
    </BrowserRouter>
  );
}

export default App;
