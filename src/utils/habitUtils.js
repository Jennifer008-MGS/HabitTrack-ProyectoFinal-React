export const obtenerDiaSemana = (fecha) => {
  const [year, month, day] = fecha.split("-").map(Number);

  return new Date(year, month - 1, day).getDay();
};

export const esDiaProgramado = (habit, fecha) => {
  // Los hábitos diarios están disponibles todos los días.
  if (habit.frecuencia === "Diaria") {
    return true;
  }

  // Si no tiene días programados, no está disponible.
  if (!habit.diasSemana || habit.diasSemana.length === 0) {
    return false;
  }

  const dia = obtenerDiaSemana(fecha);

  return habit.diasSemana.includes(dia);
};