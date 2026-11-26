function HabitItem({ habit, onEdit, onDelete }) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">

      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-2xl">
          🌱
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">
            {habit.nombre}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {habit.descripcion || "Sin descripción"}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-700">
              {habit.categoria}
            </span>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700">
              Meta: {habit.meta} {habit.unidad}
            </span>

            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
              {habit.frecuencia}
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(habit)}
          className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100"
        >
          Editar
        </button>

        <button
          onClick={() => onDelete(habit.id)}
          className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
        >
          Eliminar
        </button>
      </div>

    </div>
  );
}

export default HabitItem;
