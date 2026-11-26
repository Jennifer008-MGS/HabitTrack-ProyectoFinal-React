function StatCard({ titulo, valor, descripcion, icono }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <p className="text-sm text-gray-500">
          {titulo}
        </p>

        <span className="text-2xl">
          {icono}
        </span>

      </div>

      <h3 className="mt-3 text-3xl font-bold text-gray-800">
        {valor}
      </h3>

      <p className="mt-2 text-xs text-gray-400">
        {descripcion}
      </p>

    </div>
  );
}

export default StatCard;
