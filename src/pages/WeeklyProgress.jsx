import { useState, useMemo } from "react";
import useHabits from "../hooks/useHabits";
import { esDiaProgramado } from "../utils/habitUtils";

function WeeklyProgress() {
  const { state } = useHabits();

  // Obtener la fecha local actual
  const obtenerFechaLocal = () => {
    const fecha = new Date();

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
  };

  // Fecha seleccionada
  const [selectedDate, setSelectedDate] = useState(obtenerFechaLocal());

  // Calcular los siete días de la semana
  const diasSemana = useMemo(() => {
    const fecha = new Date(`${selectedDate}T00:00:00`);

    // Obtener el lunes de la semana seleccionada
    const dia = fecha.getDay();
    const diferencia = dia === 0 ? -6 : 1 - dia;

    const lunes = new Date(fecha);
    lunes.setDate(fecha.getDate() + diferencia);

    // Crear los siete días
    return Array.from({ length: 7 }, (_, index) => {
      const fechaDia = new Date(lunes);
      fechaDia.setDate(lunes.getDate() + index);

      const anio = fechaDia.getFullYear();
      const mes = String(fechaDia.getMonth() + 1).padStart(2, "0");
      const diaMes = String(fechaDia.getDate()).padStart(2, "0");

      const fechaFormato = `${anio}-${mes}-${diaMes}`;

      return {
        fecha: fechaFormato,
        nombre: fechaDia.toLocaleDateString("es-GT", {
          weekday: "long"
        }),
        dia: fechaDia.getDate()
      };
    });
  }, [selectedDate]);

  const fechaHoy = obtenerFechaLocal();

  // Calcular el progreso de cada día
  const progresoDiario = useMemo(() => {
    return diasSemana.map((dia) => {

      // Obtener los hábitos programados para esta fecha
      const habitosProgramados = state.habits.filter(
        (habit) => esDiaProgramado(habit, dia.fecha)
      );

      // Obtener los registros de esa fecha
      const registrosDia = state.tracking.filter(
        (record) => record.fecha === dia.fecha
      );

      // Contar los hábitos completados
      const completados = habitosProgramados.filter((habit) => {
        const record = registrosDia.find(
          (item) => item.habitId === habit.id
        );

        return record?.completado === true;
      }).length;

      const totalHabitos = habitosProgramados.length;

      // Calcular porcentaje diario
      const porcentaje = totalHabitos > 0
        ? Math.round((completados / totalHabitos) * 100)
        : null;

      return {
        ...dia,
        totalHabitos,
        completados,
        pendientes: totalHabitos - completados,
        porcentaje
      };
    });
  }, [diasSemana, state.habits, state.tracking]);

  // Evaluar únicamente los días que ya llegaron
  // y que tienen hábitos programados
  const diasEvaluados = progresoDiario.filter(
    (dia) =>
      dia.fecha <= fechaHoy &&
      dia.totalHabitos > 0
  );

  // Total de actividades programadas en los días evaluados
  const totalProgramados = diasEvaluados.reduce(
    (total, dia) => total + dia.totalHabitos,
    0
  );

  // Total de actividades completadas
  const totalCompletados = diasEvaluados.reduce(
    (total, dia) => total + dia.completados,
    0
  );

  // Total de actividades pendientes
  const totalPendientes = totalProgramados - totalCompletados;

  // Porcentaje semanal real
  const promedioSemanal = totalProgramados > 0
    ? Math.round((totalCompletados / totalProgramados) * 100)
    : 0;

  // Promedio de los porcentajes diarios
  const promedioDiario = diasEvaluados.length > 0
    ? Math.round(
        diasEvaluados.reduce(
          (total, dia) => total + dia.porcentaje,
          0
        ) / diasEvaluados.length
      )
    : 0;

  // Encontrar el día con mejor porcentaje
  const mejorDia = diasEvaluados.length > 0
    ? diasEvaluados.reduce((mejor, dia) =>
        dia.porcentaje > mejor.porcentaje ? dia : mejor
      )
    : null;

  const hayActividad = totalCompletados > 0;

  // Formatear el rango de fechas
  const primerDia = new Date(`${diasSemana[0].fecha}T00:00:00`);
  const ultimoDia = new Date(`${diasSemana[6].fecha}T00:00:00`);

  const formatoFecha = (fecha) =>
    fecha.toLocaleDateString("es-GT", {
      day: "numeric",
      month: "short"
    });

  const rangoSemana = `${formatoFecha(primerDia)} - ${formatoFecha(ultimoDia)}`;

  return (
    <div className="space-y-7">

      {/* Encabezado */}
      <section>
        <h1 className="text-3xl font-bold text-gray-800">
          Mi progreso semanal
        </h1>

        <p className="mt-2 text-gray-500">
          Analiza tus resultados y observa cuánto has avanzado.
        </p>
      </section>

      {/* Selector de semana */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-semibold text-gray-800">
            Semana seleccionada
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {rangoSemana}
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
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

        {/* Hábitos completados */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Hábitos completados
          </p>

          <h3 className="mt-2 text-3xl font-bold text-gray-800">
            {totalCompletados}
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            De {totalProgramados} actividades programadas
          </p>
        </div>

        {/* Cumplimiento semanal */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Cumplimiento semanal
          </p>

          <h3 className="mt-2 text-3xl font-bold text-purple-700">
            {promedioSemanal}%
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            {totalPendientes} actividades pendientes
          </p>
        </div>

        {/* Promedio diario */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Promedio diario
          </p>

          <h3 className="mt-2 text-3xl font-bold text-blue-600">
            {promedioDiario}%
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            Promedio de los días evaluados
          </p>
        </div>

        {/* Mejor día */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Mejor día
          </p>

          <h3 className="mt-2 text-2xl font-bold capitalize text-green-600">
            {hayActividad && mejorDia
              ? mejorDia.nombre
              : "Sin datos"}
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            {hayActividad && mejorDia
              ? `${mejorDia.completados} de ${mejorDia.totalHabitos} hábitos completados`
              : "Aún no hay actividad"}
          </p>
        </div>

      </section>

      {/* Gráfico semanal */}
      <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800">
            Actividad de la semana
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Porcentaje de hábitos completados por día.
          </p>
        </div>

        <div className="grid grid-cols-7 gap-2 sm:gap-4">

          {progresoDiario.map((dia) => {
            const diaFuturo = dia.fecha > fechaHoy;
            const mostrarPorcentaje =
              !diaFuturo && dia.porcentaje !== null;

            return (
              <div
                key={dia.fecha}
                className="flex flex-col items-center"
              >

                <span className="mb-2 text-xs font-semibold text-gray-600">
                  {mostrarPorcentaje
                    ? `${dia.porcentaje}%`
                    : "—"}
                </span>

                <div className="flex h-48 w-full items-end justify-center rounded-lg bg-gray-50 p-1">

                  <div
                    className="w-full rounded-t-md bg-purple-500 transition-all duration-500"
                    style={{
                      height: `${
                        mostrarPorcentaje ? dia.porcentaje : 0
                      }%`,
                      minHeight:
                        mostrarPorcentaje && dia.porcentaje > 0
                          ? "4px"
                          : "0px"
                    }}
                    title={`${dia.completados} de ${dia.totalHabitos} hábitos`}
                  />

                </div>

                <span className="mt-3 text-xs font-medium capitalize text-gray-600">
                  {dia.nombre.slice(0, 3)}
                </span>

                <span className="text-xs text-gray-400">
                  {dia.dia}
                </span>

              </div>
            );
          })}

        </div>

      </section>

      {/* Detalle por día */}
      <section className="space-y-4">

        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Detalle diario
          </h2>

          <p className="text-sm text-gray-500">
            Consulta el resultado de cada día.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

          {progresoDiario.map((dia) => {
            const diaFuturo = dia.fecha > fechaHoy;
            const mostrarPorcentaje =
              !diaFuturo && dia.porcentaje !== null;

            return (
              <div
                key={dia.fecha}
                className="flex items-center justify-between gap-3 border-b border-gray-100 p-4 last:border-0"
              >

                <div>
                  <p className="font-medium capitalize text-gray-800">
                    {dia.nombre}
                  </p>

                  <p className="text-xs text-gray-500">
                    {diaFuturo
                      ? "Día pendiente"
                      : dia.totalHabitos > 0
                        ? `${dia.completados} de ${dia.totalHabitos} hábitos completados`
                        : "Sin hábitos programados"}
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  <div className="h-2 w-20 overflow-hidden rounded-full bg-gray-100 sm:w-32">
                    <div
                      className="h-full rounded-full bg-purple-500"
                      style={{
                        width: `${
                          mostrarPorcentaje ? dia.porcentaje : 0
                        }%`
                      }}
                    />
                  </div>

                  <span className="text-xs font-semibold text-gray-600">
                    {mostrarPorcentaje
                      ? `${dia.porcentaje}%`
                      : "—"}
                  </span>

                </div>

              </div>
            );
          })}

        </div>

      </section>

    </div>
  );
}

export default WeeklyProgress;

