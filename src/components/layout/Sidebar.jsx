import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";

const menuItems = [
  {
    nombre: "Dashboard",
    ruta: "/",
    icono: "🏠"
  },
  {
    nombre: "Mis hábitos",
    ruta: "/habitos",
    icono: "📋"
  },
  {
    nombre: "Seguimiento diario",
    ruta: "/seguimiento",
    icono: "📅"
  },
  {
    nombre: "Mi progreso",
    ruta: "/progreso",
    icono: "📊"
  }
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col bg-white p-5 shadow-sm">

      <NavLink
        to="/"
        end
        className="mb-8 flex flex-col items-center text-center transition-opacity hover:opacity-85"
      >
        <img
          src={logo}
          alt="Habit Tracker"
          className="mx-auto h-24 w-auto object-contain"
        />

        <p className="mt-2 text-sm text-gray-500">
          Construye mejores hábitos
        </p>
      </NavLink>

      {/* Navegación */}
      <nav className="flex flex-col gap-2">

        {menuItems.map((item) => (
          <NavLink
            key={item.ruta}
            to={item.ruta}
            end={item.ruta === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-purple-100 font-semibold text-purple-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <span>{item.icono}</span>
            <span>{item.nombre}</span>
          </NavLink>
        ))}

      </nav>

      {/* Parte inferior */}
      <div className="mt-auto border-t border-gray-200 pt-5">
        <p className="text-xs text-gray-400">
          HabitTrack © 2026
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
