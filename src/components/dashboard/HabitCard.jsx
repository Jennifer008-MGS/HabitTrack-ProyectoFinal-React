function HabitCard({ nombre, categoria, meta, unidad, completado }) {

  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4 shadow-sm">

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-100 text-xl">
          🌱
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">
            {nombre}
          </h3>

          <p className="text-sm text-gray-500">
            {categoria} · Meta: {meta} {unidad}
          </p>
        </div>

      </div>

      <span
        className={`rounded-full px-3 py-1 text-xs font-medium ${
          completado
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}
      >
        {completado ? "Completado" : "Pendiente"}
      </span>

    </div>
  );
}

export default HabitCard;
