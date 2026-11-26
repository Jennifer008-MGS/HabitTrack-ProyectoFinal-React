function DailyHabitItem({ habit, record, onUpdate, onReset }) {

  const valorActual = record?.valor ?? 0;

  const completado = record?.completado ?? false;

  const porcentaje = habit.meta > 0
    ? Math.min(
        Math.round((valorActual / habit.meta) * 100),
        100
      )
    : 0;

  const handleChange = (e) => {
    const nuevoValor = Math.max(0, Number(e.target.value));

    // Enviamos el ID del hábito, no el objeto completo
    onUpdate(habit.id, nuevoValor);
  };

  const handleToggle = () => {
    const nuevoValor = completado ? 0 : habit.meta;

    // Enviamos el ID del hábito
    onUpdate(habit.id, nuevoValor);
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h3 className="font-semibold text-gray-800">
            {habit.nombre}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {habit.categoria} · Meta: {habit.meta} {habit.unidad}
          </p>
        </div>

        <span className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
          completado
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}>
          {completado ? "Completado" : "Pendiente"}
        </span>

      </div>

      <div className="mt-5">

        <div className="mb-2 flex justify-between text-sm">
          <span className="text-gray-500">
            Progreso del hábito
          </span>

          <span className="font-semibold text-purple-700">
            {porcentaje}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-purple-600 transition-all"
            style={{ width: `${porcentaje}%` }}
          />
        </div>

      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600">
            Cantidad:
          </label>

          <input
            type="number"
            min="0"
            value={valorActual}
            onChange={handleChange}
            className="w-24 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-purple-500"
          />

          <span className="text-sm text-gray-500">
            {habit.unidad}
          </span>
        </div>

        <button
          onClick={handleToggle}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            completado
              ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
              : "bg-purple-600 text-white hover:bg-purple-700"
          }`}
        >
          {completado ? "Desmarcar" : "Completar hábito"}
        </button>

        {record && (
          <button
            onClick={() => onReset(habit.id)}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
          >
            Reiniciar
          </button>
        )}

      </div>

    </div>
  );
}

export default DailyHabitItem;
