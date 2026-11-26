import {obtenerDiaSemana, esDiaProgramado} from "../utils/habitUtils";

describe("Pruebas de las funciones de habitUtils", () => {

  // Prueba 1: obtener el día de la semana
  test("Debe obtener correctamente el día de la semana de una fecha", () => {

    // 23 de noviembre de 2026 es lunes
    const dia = obtenerDiaSemana("2026-11-23");

    expect(dia).toBe(1);

  });


  // Prueba 2: identificar un hábito diario
  test("Un hábito diario debe estar programado todos los días", () => {

    const habit = {
      id: 1,
      nombre: "Tomar agua",
      frecuencia: "Diaria"
    };

    expect(esDiaProgramado(habit, "2026-11-23")).toBe(true);
    expect(esDiaProgramado(habit, "2026-11-24")).toBe(true);

  });


  // Prueba 3: identificar un día programado de un hábito semanal
  test("Debe identificar cuando un hábito semanal está programado", () => {

    const habit = {
      id: 2,
      nombre: "Hacer ejercicio",
      frecuencia: "Semanal",
      diasSemana: [1, 3, 5]
    };

    // Lunes
    expect(esDiaProgramado(habit, "2026-11-23")).toBe(true);

    // Miércoles
    expect(esDiaProgramado(habit, "2026-11-25")).toBe(true);

    // Viernes
    expect(esDiaProgramado(habit, "2026-11-27")).toBe(true);

  });


  // Prueba 4: identificar un día no programado
  test("Debe identificar cuando un hábito semanal no está programado", () => {

    const habit = {
      id: 2,
      nombre: "Hacer ejercicio",
      frecuencia: "Semanal",
      diasSemana: [1, 3, 5]
    };

    // Martes
    expect(esDiaProgramado(habit, "2026-11-24")).toBe(false);

    // Jueves
    expect(esDiaProgramado(habit, "2026-11-26")).toBe(false);

  });


  // Prueba 5: hábito semanal sin días seleccionados
  test("Un hábito semanal sin días seleccionados no debe estar programado", () => {

    const habit = {
      id: 3,
      nombre: "Leer",
      frecuencia: "Semanal",
      diasSemana: []
    };

    expect(esDiaProgramado(habit, "2026-11-23")).toBe(false);

  });


  // Prueba 6: hábito semanal sin propiedad diasSemana
  test("Debe devolver false si el hábito semanal no tiene días registrados", () => {

    const habit = {
      id: 4,
      nombre: "Meditar",
      frecuencia: "Semanal"
    };

    expect(esDiaProgramado(habit, "2026-11-23")).toBe(false);

  });


  // Prueba 7: comprobar el domingo
  test("Debe identificar correctamente el domingo como día 0", () => {

    const habit = {
      id: 5,
      nombre: "Descansar",
      frecuencia: "Semanal",
      diasSemana: [0]
    };

    expect(esDiaProgramado(habit, "2026-11-29")).toBe(true);

  });

});
