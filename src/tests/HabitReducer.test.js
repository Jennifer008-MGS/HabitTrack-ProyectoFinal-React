import HabitReducer, { initialState } from "../context/HabitReducer";

describe("Pruebas del HabitReducer", () => {

  //Prueba 1: agregar un hábito
  test("Debe agregar un nuevo hábito", () => {

    const habit = {
      id: 1,
      nombre: "Tomar agua",
      categoria: "Salud",
      meta: 8,
      unidad: "vasos"
    };

    const newState = HabitReducer(initialState, {
      type: "ADD_HABIT",
      payload: habit
    });

    expect(newState.habits).toHaveLength(1);
    expect(newState.habits[0].nombre).toBe("Tomar agua");

  });


  // Prueba 2: actualizar un hábito
  test("Debe actualizar un hábito existente", () => {

    const state = {
      habits: [
        {
          id: 1,
          nombre: "Tomar agua",
          meta: 8
        }
      ],
      tracking: []
    };

    const newState = HabitReducer(state, {
      type: "UPDATE_HABIT",
      payload: {
        id: 1,
        nombre: "Tomar más agua",
        meta: 10
      }
    });

    expect(newState.habits[0].nombre).toBe("Tomar más agua");
    expect(newState.habits[0].meta).toBe(10);

  });


  // Prueba 3: eliminar un hábito
  test("Debe eliminar un hábito y sus seguimientos", () => {

    const state = {
      habits: [
        { id: 1, nombre: "Tomar agua" },
        { id: 2, nombre: "Leer" }
      ],
      tracking: [
        { id: 1, habitId: 1, fecha: "2026-11-18" },
        { id: 2, habitId: 2, fecha: "2026-11-18" }
      ]
    };

    const newState = HabitReducer(state, {
      type: "DELETE_HABIT",
      payload: 1
    });

    expect(newState.habits).toHaveLength(1);
    expect(newState.habits[0].id).toBe(2);

    expect(newState.tracking).toHaveLength(1);
    expect(newState.tracking[0].habitId).toBe(2);

  });


  // Prueba 4: registrar seguimiento
  test("Debe registrar el cumplimiento de un hábito", () => {

    const state = {
      habits: [],
      tracking: []
    };

    const registro = {
      id: "1-2026-11-18",
      habitId: 1,
      fecha: "2026-11-18",
      valor: 8,
      completado: true
    };

    const newState = HabitReducer(state, {
      type: "REGISTER_TRACKING",
      payload: registro
    });

    expect(newState.tracking).toHaveLength(1);
    expect(newState.tracking[0].completado).toBe(true);

  });


  // Prueba 5: actualizar un seguimiento existente
  test("Debe actualizar el seguimiento sin duplicarlo", () => {

    const state = {
      habits: [],
      tracking: [
        {
          id: "1-2026-11-18",
          habitId: 1,
          fecha: "2026-11-18",
          valor: 4,
          completado: false
        }
      ]
    };

    const newState = HabitReducer(state, {
      type: "REGISTER_TRACKING",
      payload: {
        id: "1-2026-11-18",
        habitId: 1,
        fecha: "2026-11-18",
        valor: 8,
        completado: true
      }
    });

    expect(newState.tracking).toHaveLength(1);
    expect(newState.tracking[0].valor).toBe(8);
    expect(newState.tracking[0].completado).toBe(true);

  });


  // Prueba 6: eliminar un seguimiento
  test("Debe eliminar un seguimiento específico", () => {

    const state = {
      habits: [],
      tracking: [
        {
          id: 1,
          habitId: 1,
          fecha: "2026-11-18"
        },
        {
          id: 2,
          habitId: 1,
          fecha: "2026-11-19"
        }
      ]
    };

    const newState = HabitReducer(state, {
      type: "DELETE_TRACKING",
      payload: {
        habitId: 1,
        fecha: "2026-11-18"
      }
    });

    expect(newState.tracking).toHaveLength(1);
    expect(newState.tracking[0].fecha).toBe("2026-11-19");

  });

});
