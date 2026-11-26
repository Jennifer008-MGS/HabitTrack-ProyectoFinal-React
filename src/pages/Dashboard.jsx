import StatCard from "../components/dashboard/StatCard";
import HabitCard from "../components/dashboard/HabitCard";
import useHabits from "../hooks/useHabits";

function Dashboard() {

  const { state } = useHabits();

  // Obtener la fecha local actual
  const ahora = new Date();

  const fechaHoy = [
    ahora.getFullYear(),
    String(ahora.getMonth() + 1).padStart(2, "0"), 
    String(ahora.getDate()).padStart(2, "0") 
  ].join("-");

  // Obtener los hábitos registrados
  const habitos = state.habits;

  // Obtener los registros del día actual
  const registrosHoy = state.tracking.filter(
    record => record.fecha === fechaHoy
  );

  // Calcular hábitos completados
  const completados = habitos.filter(habit => 
    registrosHoy.some( 
      record => record.habitId === habit.id && record.completado
    )
  ).length;

  const totalHabitos = habitos.length;

  const porcentaje = totalHabitos > 0 
    ? Math.round((completados / totalHabitos) * 100) 
    : 0; 

  return (
    <div className="space-y-8">

      <section>
        <h1 className="text-3xl font-bold text-gray-800">
          Bienvenido a HabitTrack
        </h1>

        <p className="mt-2 text-gray-500">
          Cada pequeño paso cuenta. Sigue construyendo buenos hábitos.
        </p>
      </section>

      {/* Estadísticas */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">

        <StatCard
          titulo="Hábitos registrados"
          valor={totalHabitos}
          descripcion="Hábitos en total"
          icono="📋"
        />

        <StatCard
          titulo="Completados hoy"
          valor={completados}
          descripcion={`De ${totalHabitos} hábitos registrados`}
          icono="✅"
        />

        <StatCard
          titulo="Progreso diario"
          valor={`${porcentaje}%`}
          descripcion="Cumplimiento de hoy"
          icono="📈"
        />

      </section>

      {/* Progreso diario */}
      <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

        <div className="mb-4 flex justify-between">
          <h2 className="font-semibold text-gray-800">
            Tu progreso de hoy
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

      {/* Listado de hábitos */}
      <section className="space-y-4">

        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Mis hábitos de hoy
          </h2>

          <p className="text-sm text-gray-500">
            Un resumen de tus actividades diarias.
          </p>
        </div>

        {habitos.length > 0 ? (

          <div className="space-y-3">
            {habitos.map(habit => {

              const registro = registrosHoy.find(
                record => record.habitId === habit.id
              );

              return (
                <HabitCard
                  key={habit.id}
                  nombre={habit.nombre}
                  categoria={habit.categoria}
                  meta={habit.meta}
                  unidad={habit.unidad}
                  completado={registro?.completado || false}
                />
              );
            })}
          </div>

        ) : (

          <div className="rounded-xl bg-white p-8 text-center shadow-sm">
            <p className="text-4xl">🌟</p>

            <h3 className="mt-3 font-semibold text-gray-700">
              Todavía no tienes hábitos
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Entra a Mis hábitos y registra tu primera actividad.
            </p>
          </div>

        )}

      </section>

    </div>
  );
}

export default Dashboard;
