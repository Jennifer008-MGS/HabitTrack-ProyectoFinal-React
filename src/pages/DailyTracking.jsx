import { useState } from "react";
import { esDiaProgramado } from "../utils/habitUtils";

import useHabits from "../hooks/useHabits";
import DailyHabitItem from "../components/habits/DailyHabitItem";

function DailyTracking() {

  const { state, dispatch } = useHabits();

  // Obtener la fecha local 
  const obtenerFechaLocal = () => {
    const fecha = new Date();

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
  };

  // Fecha seleccionada por el usuario
  const [selectedDate, setSelectedDate] = useState(obtenerFechaLocal());

  // Buscar el registro de un hábito en la fecha seleccionada
  const obtenerRegistro = (habitId) => {
    return state.tracking.find(
      record =>
        record.habitId === habitId &&
        record.fecha === selectedDate
    );
  };

  // Registrar o actualizar el progreso
  const handleUpdate = (habitId, valor) => {
    const habit = state.habits.find(
      (item) => item.id === habitId
    );

    if (!habit || !esDiaProgramado(habit, selectedDate)) {
      return;
    }

    dispatch({
      type: "REGISTER_TRACKING",
      payload: {
        id: Date.now(),
        habitId,
        fecha: selectedDate,
        valor,
        completado: valor >= habit.meta
      }
    });
  };

  // Reiniciar el seguimiento de un hábito
  const handleReset = (habitId) => {
    const habit = state.habits.find(
      (item) => item.id === habitId
    );

    if (!habit || !esDiaProgramado(habit, selectedDate)) {
      return;
    }

    dispatch({
      type: "DELETE_TRACKING",
      payload: {
        habitId,
        fecha: selectedDate
      }
    });
  };

  // Obtener solamente los hábitos programados para la fecha seleccionada
  const habitosDelDia = state.habits.filter(
    (habit) => esDiaProgramado(habit, selectedDate)
  );

  // Calcular estadísticas usando únicamente esos hábitos
  const totalHabitos = habitosDelDia.length;

  const completados = habitosDelDia.filter(habit => {
    const registro = obtenerRegistro(habit.id);
    return registro?.completado;
  }).length;

  const pendientes = totalHabitos - completados;

  const porcentaje = totalHabitos > 0
    ? Math.round((completados / totalHabitos) * 100)
    : 0;
    
  // Mostrar la fecha seleccionada
  const fechaFormateada = new Date(
    `${selectedDate}T00:00:00`
  ).toLocaleDateString("es-GT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="space-y-7">

      {/* Encabezado */}
      <section>
        <h1 className="text-3xl font-bold text-gray-800">
          Seguimiento diario
        </h1>

        <p className="mt-2 text-gray-500">
          Registra tus avances y cumple tus objetivos.
        </p>
      </section>

      {/* Selector de fecha */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center">

        <div>
          <h2 className="font-semibold text-gray-800">
            Fecha de seguimiento
          </h2>

          <p className="mt-1 text-sm capitalize text-gray-500">
            {fechaFormateada}
          </p>
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-purple-500"
        />

      </section>

      {/* Estadísticas */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Total de hábitos
          </p>

          <h3 className="mt-2 text-3xl font-bold text-gray-800">
            {totalHabitos}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Completados
          </p>

          <h3 className="mt-2 text-3xl font-bold text-green-600">
            {completados}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Pendientes
          </p>

          <h3 className="mt-2 text-3xl font-bold text-yellow-600">
            {pendientes}
          </h3>
        </div>

      </section>

      {/* Progreso general */}
      <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

        <div className="mb-3 flex justify-between">
          <h2 className="font-semibold text-gray-800">
            Cumplimiento del día
          </h2>

          <span className="font-bold text-purple-700">
            {porcentaje}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-purple-600 transition-all"
            style={{ width: `${porcentaje}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-gray-500">
          Has completado {completados} de {totalHabitos} hábitos.
        </p>

      </section>

      {/* Lista de hábitos */}
      <section className="space-y-4">

        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Hábitos del día
          </h2>

          <p className="text-sm text-gray-500">
            Actualiza la cantidad realizada para cada actividad.
          </p>
        </div>

        {habitosDelDia.length > 0 ? (

          <div className="space-y-4">
            {habitosDelDia.map((habit) => {
              const record = obtenerRegistro(habit.id);

              return (
                <DailyHabitItem
                  key={habit.id}
                  habit={habit}
                  record={record}
                  onUpdate={handleUpdate}
                  onReset={handleReset}
                />
              );
            })}
          </div>

        ) : (

          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <p className="text-4xl">📅</p>

            <h3 className="mt-3 font-semibold text-gray-700">
              No tienes hábitos registrados
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Primero debes crear hábitos desde la sección Mis hábitos.
            </p>
          </div>

        )}

      </section>

    </div>
  );
}

export default DailyTracking;
