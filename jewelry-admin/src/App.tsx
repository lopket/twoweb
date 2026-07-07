import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import QuickActions from "./components/QuickActions";
import KPISection from "./components/KPISection";
import InventoryManager from "./components/InventoryManager";
import TaskBoard from "./components/TaskBoard";
import StoreScores from "./components/StoreScores";
import EmployeeTraining from "./components/EmployeeTraining";
import AlertPanel from "./components/AlertPanel";
import MaintenanceCalendar from "./components/MaintenanceCalendar";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-stone-800 antialiased">
      <Navbar />
      <HeroSection />
      <QuickActions />
      <KPISection />
      <InventoryManager />
      <TaskBoard />
      <StoreScores />
      <EmployeeTraining />
      <AlertPanel />
      <MaintenanceCalendar />
      <Footer />
    </div>
  );
}
