
function Navbar() {

  const fechaActual = new Date().toLocaleDateString(
    "es-GT",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  );

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-5">

      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Mi espacio personal
        </h2>

        <p className="text-sm capitalize text-gray-500">
          {fechaActual}
        </p>
      </div>

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
          J
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-800">
            Jennifer Geronimo
          </p>

          <p className="text-xs text-gray-500">
            jennfer@gmail.com
          </p>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
