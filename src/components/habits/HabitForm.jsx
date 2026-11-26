import { useState, useEffect } from "react";

const formularioInicial = {
  nombre: "",
  descripcion: "",
  categoria: "Salud",
  meta: 1,
  unidad: "veces",
  frecuencia: "Diaria"
};

function HabitForm({ habitToEdit, onSave, onCancel }) {

  const [formData, setFormData] = useState(formularioInicial);
  const [diasSemana, setDiasSemana] = useState( habitToEdit?.diasSemana || []);

  //Seleccionar dias si la frecuencia es "Semanal"
  const handleDayToggle = (day) => {
    setDiasSemana((prevDays) => {
      if (prevDays.includes(day)) {
        return prevDays.filter((d) => d !== day);
      }

      return [...prevDays, day];
    });
  };
  
  // Cargar los datos cuando se edita un hábito
  useEffect(() => {
    if (habitToEdit) {
      setFormData({
        nombre: habitToEdit.nombre,
        descripcion: habitToEdit.descripcion,
        categoria: habitToEdit.categoria,
        frecuencia: habitToEdit.frecuencia,
        meta: habitToEdit.meta,
        unidad: habitToEdit.unidad
      });

      setDiasSemana(habitToEdit.diasSemana || []);
    } else {
      setFormData({
        nombre: "",
        descripcion: "",
        categoria: "Salud",
        frecuencia: "Diaria",
        meta: "",
        unidad: ""
      });

      setDiasSemana([]);
    }
  }, [habitToEdit]);

  // Actualizar los valores del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Enviar los datos
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar que el nombre no esté vacío
    if (!formData.nombre.trim()) {
      alert("Debes ingresar el nombre del hábito.");
      return;
    }

    // Validar la meta
    if (!Number.isFinite(Number(formData.meta)) || Number(formData.meta) <= 0) {
      alert("La meta debe ser un número mayor que cero.");
      return;
    }

    // Validar la unidad de medida
    if (!formData.unidad.trim()) {
      alert("Debes ingresar una unidad de medida.");
      return;
    }

    if (
      formData.frecuencia === "Semanal" &&
      diasSemana.length === 0
    ) {
      alert("Debes seleccionar al menos un día de la semana.");
      return;
    }

    onSave({
      ...formData,
      nombre: formData.nombre.trim(),
      descripcion: formData.descripcion.trim(),
      unidad: formData.unidad.trim(),
      meta: Number(formData.meta),
      diasSemana:
        formData.frecuencia === "Semanal"
          ? [...diasSemana].sort((a, b) => a - b)
          : []
    });
  };


  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h2 className="text-xl font-bold text-gray-800">
          {habitToEdit ? "Editar hábito" : "Registrar nuevo hábito"}
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Completa la información de tu hábito.
        </p>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Nombre del hábito
        </label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Ej. Tomar agua"
          required
          maxLength={60}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-purple-500"
        />
      </div>

      <div>
        <label 
        htmlFor="descripcion"
        className="mb-1 block text-sm font-medium text-gray-700">
          Descripción
        </label>
        <textarea
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          placeholder="Describe brevemente tu hábito"
          rows="3"
          maxLength={200}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label 
          htmlFor="categoria"
          className="mb-1 block text-sm font-medium text-gray-700">
            Categoría
          </label>
          <select
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
          >
            <option value="Salud">Salud</option>
            <option value="Estudio">Estudio</option>
            <option value="Ejercicio">Ejercicio</option>
            <option value="Personal">Personal</option>
            <option value="Productividad">Productividad</option>
            <option value="Otros">Otros</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="frecuencia"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Frecuencia
          </label>

          <select
            id="frecuencia"
            name="frecuencia"
            value={formData.frecuencia}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
          >
            <option value="Diaria">Diaria</option>
            <option value="Semanal">Semanal</option>
          </select>
        </div>
      </div>

      {formData.frecuencia === "Semanal" && (
          <div>
            <label className="mb-2 block font-medium">
              Selecciona los días de la semana
            </label>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
              {[
                { nombre: "Domingo", valor: 0 },
                { nombre: "Lunes", valor: 1 },
                { nombre: "Martes", valor: 2 },
                { nombre: "Miércoles", valor: 3 },
                { nombre: "Jueves", valor: 4 },
                { nombre: "Viernes", valor: 5 },
                { nombre: "Sábado", valor: 6 }
              ].map((day) => (
                <label
                  key={day.valor}
                  className="flex items-center gap-2 rounded-lg border border-gray-300 p-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={diasSemana.includes(day.valor)}
                    onChange={() => handleDayToggle(day.valor)}
                  />

                  <span>{day.nombre}</span>
                </label>
              ))}
            </div>
          </div>
        )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label
            htmlFor="meta"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Meta
          </label>

          <input
            id="meta"
            type="number"
            name="meta"
            value={formData.meta}
            onChange={handleChange}
            min="1"
            step="1"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
          />
        </div>

        <div>
          <label 
          htmlFor="unidad"
          className="mb-1 block text-sm font-medium text-gray-700">
            Unidad de medida
          </label>
          <input
            type="text"
            name="unidad"
            value={formData.unidad}
            onChange={handleChange}
            placeholder="Ej. vasos, minutos, páginas"
            required
            maxLength={30}
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-5 py-2 text-gray-600 hover:bg-gray-50"
        >
          Cancelar
        </button>

        <button
          type="submit"
          className="rounded-lg bg-purple-600 px-5 py-2 font-medium text-white hover:bg-purple-700"
        >
          {habitToEdit ? "Guardar cambios" : "Registrar hábito"}
        </button>
      </div>
    </form>
  );
}

export default HabitForm;
