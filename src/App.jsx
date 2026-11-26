import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";

// Cargar las páginas solamente cuando se necesiten
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Habits = lazy(() => import("./pages/Habits"));
const DailyTracking = lazy(() => import("./pages/DailyTracking"));
const WeeklyProgress = lazy(() => import("./pages/WeeklyProgress"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-lg font-semibold text-purple-700">
            Cargando HabitTrack...
          </p>
        </div>
      }
    >

      <Routes>

        <Route element={<MainLayout />}>

          <Route path="/" element={<Dashboard />} />

          <Route path="/habitos" element={<Habits />} />

          <Route path="/seguimiento" element={<DailyTracking />} />

          <Route path="/progreso" element={<WeeklyProgress />} />

        </Route>

        <Route path="*" element={<NotFound />} />

      </Routes>

    </Suspense>
  );
}

export default App;
