import { Routes, Route } from "react-router-dom";

import Login from "./components/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Chat from "./components/Chat.jsx";
import Pipeline from "./components/pipelineScreen.jsx";
import Archives from "./components/ArchivesScreen.jsx";
import Memory from "./components/MemoryScreen.jsx";
import Onboarding from "./components/onboarding.jsx";
import SetupScreen from "./components/SetupScreen.jsx";
import SplitScreen from "./components/SplitScreen.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/setup" element={<SetupScreen />} />
      <Route path="/pipeline" element={<Pipeline />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/split" element={<SplitScreen />} />
      <Route path="/archives" element={<Archives />} />
      <Route path="/memory" element={<Memory />} />
    </Routes>
  );
}

export default App;