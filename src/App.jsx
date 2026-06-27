import "./App.css";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Interview from "./pages/Interview";
import DSA from "./pages/DSA";
import Resume from "./pages/Resume";
import HR from "./pages/HR";
import Feedback from "./pages/Feedback";
import Company from "./pages/Company";
import QuestionGenerator from "./pages/QuestionGenerator";
import Daily from "./pages/Daily";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";
import CameraInterview from "./pages/CameraInterview";
import CameraResult from "./pages/CameraResult";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/interview" element={<Interview />} />
      <Route path="/dsa" element={<DSA />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/hr" element={<HR />} />
      <Route path="/feedback" element={<Feedback />} />
      <Route path="/company" element={<Company />} />
      <Route path="/generator" element={<QuestionGenerator />} />
      <Route path="/daily" element={<Daily />} />
      <Route path="/progress" element={<Progress />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/camera-interview" element={<CameraInterview />} />
      <Route path="/camera-result" element={<CameraResult />} />
    </Routes>
  );
}

export default App;