
import { useState, useMemo } from "react";

import useHabits from "../hooks/useHabits";
import HabitForm from "../components/habits/HabitForm";
import HabitItem from "../components/habits/HabitItem";

function Habits() {

  // Obtener el estado global y dispatch
  const { state, dispatch } = useHabits();

  // Estados locales de la página
  const [showForm, setShowForm] = useState(false);
  const [habitToEdit, setHabitToEdit] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todas");
  const [order, setOrder] = useState("recientes");
  const [showConfirm, setShowConfirm] = useState(false);
  const [habitToDelete, setHabitToDelete] = useState(null);

  // Registrar o actualizar un hábito
  const handleSave = (habitData) => {

    if (habitToEdit) {
      dispatch({
        type: "UPDATE_HABIT",
        payload: {
          ...habitData,
          id: habitToEdit.id,
          fechaCreacion: habitToEdit.fechaCreacion
        }
      });
    } else {
      dispatch({
        type: "ADD_HABIT",
        payload: {
          ...habitData,
          id: Date.now(),
          fechaCreacion: new Date().toISOString().split("T")[0]
        }
      });
    }

    setShowForm(false);
    setHabitToEdit(null);
  };

  // Abrir formulario para editar
  const handleEdit = (habit) => {
    setHabitToEdit(habit);
    setShowForm(true);
  };

  // Mostrar confirmación para eliminar un hábito
  const handleDelete = (id) => {
    setHabitToDelete(id);
    setShowConfirm(true);
  };

  // Confirmar eliminación
  const confirmDelete = () => {
    dispatch({
      type: "DELETE_HABIT",
      payload: habitToDelete
    });

    setShowConfirm(false);
    setHabitToDelete(null);
  };

  // Cancelar eliminación
  const cancelDelete = () => {
    setShowConfirm(false);
    setHabitToDelete(null);
  };

  // Cancelar formulario
  const handleCancel = () => {
    setShowForm(false);
    setHabitToEdit(null);
  };

  // Buscar, filtrar y ordenar hábitos
  const filteredHabits = useMemo(() => {

    let result = [...state.habits];

    // Buscar por nombre
    if (search.trim() !== "") {
      result = result.filter(habit =>
        habit.nombre.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filtrar por categoría
    if (category !== "Todas") {
      result = result.filter(
        habit => habit.categoria === category
      );
    }

    // Ordenar resultados
    if (order === "nombre") {
      result.sort((a, b) =>
        a.nombre.localeCompare(b.nombre)
      );
    } else {
      result.sort((a, b) =>
        b.id - a.id
      );
    }

    return result;

  }, [state.habits, search, category, order]);

  return (
    <div className="space-y-7">

      {/* Encabezado */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Mis hábitos
          </h1>

          <p className="mt-2 text-gray-500">
            Administra y organiza tus hábitos personales.
          </p>
        </div>

        {!showForm && (
          <button
            onClick={() => {
              setHabitToEdit(null);
              setShowForm(true);
            }}
            className="rounded-lg bg-purple-600 px-5 py-3 font-medium text-white hover:bg-purple-700"
          >
            + Nuevo hábito
          </button>
        )}
      </section>

      {/* Formulario */}
      {showForm && (
        <HabitForm
          habitToEdit={habitToEdit}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {/* Filtros */}
      {!showForm && (
        <section className="grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-5 md:grid-cols-3">

          <input
            type="text"
            placeholder="Buscar hábito..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-purple-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2"
          >
            <option value="Todas">Todas las categorías</option>
            <option value="Salud">Salud</option>
            <option value="Estudio">Estudio</option>
            <option value="Ejercicio">Ejercicio</option>
            <option value="Personal">Personal</option>
            <option value="Productividad">Productividad</option>
            <option value="Otros">Otros</option>
          </select>

          <select
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2"
          >
            <option value="recientes">Más recientes</option>
            <option value="nombre">Orden alfabético</option>
          </select>

        </section>
      )}

      {/* Listado de hábitos */}
      <section className="space-y-4">

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">
            Hábitos registrados
          </h2>

          <span className="text-sm text-gray-500">
            {filteredHabits.length} resultados
          </span>
        </div>

        {filteredHabits.length > 0 ? (

          <div className="space-y-3">
            {filteredHabits.map(habit => (
              <HabitItem
                key={habit.id}
                habit={habit}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>

        ) : (

          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <p className="text-4xl">🌱</p>

            <h3 className="mt-3 font-semibold text-gray-700">
              No se encontraron hábitos
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Registra un nuevo hábito o modifica tus filtros.
            </p>
          </div>

        )}

      </section>

      {/* Modal de confirmación para eliminar */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            {/* Icono */}
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
              <span className="text-3xl">🗑️</span>
            </div>

            {/* Título */}
            <h3 className="text-center text-xl font-bold text-gray-800">
              ¿Eliminar hábito?
            </h3>

            {/* Mensaje */}
            <p className="mt-3 text-center text-sm leading-relaxed text-gray-500">
              ¿Estás seguro de que deseas eliminar este hábito?
              Esta acción no se puede deshacer.
            </p>

            {/* Botones */}
            <div className="mt-6 flex justify-center gap-3">

              <button
                onClick={cancelDelete}
                className="rounded-lg border border-gray-300 px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Cancelar
              </button>

              <button
                onClick={confirmDelete}
                className="rounded-lg bg-red-600 px-5 py-2.5 font-medium text-white transition hover:bg-red-700"
              >
                Sí, eliminar
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Habits;

