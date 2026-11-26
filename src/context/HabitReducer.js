export const initialState = { // Estado inicial
  habits: [],
  tracking: []
};

function HabitReducer(state, action) {
  switch (action.type) {

    // Agregar un nuevo hábito
    case "ADD_HABIT":
      return {
        ...state, 
        habits: [...state.habits, action.payload]
      };

    // Actualizar un hábito existente
    case "UPDATE_HABIT":
      return {
        ...state,
        habits: state.habits.map(habit => 
          habit.id === action.payload.id 
            ? action.payload 
            : habit 
        )
      };

    // Eliminar un habito y sus seguimientos
    case "DELETE_HABIT":
      return {
        ...state,
        habits: state.habits.filter( 
          habit => habit.id !== action.payload
        ),
        tracking: state.tracking.filter(
          record => record.habitId !== action.payload
        )
      };

    // Registrar o actualizar el cumplimieto diario
    case "REGISTER_TRACKING": {
      const existingRecord = state.tracking.find( 
        record =>
          record.habitId === action.payload.habitId && 
          record.fecha === action.payload.fecha 
        
        );

      if (existingRecord) { 
        return {
          ...state,
          tracking: state.tracking.map(record => 
            record.habitId === action.payload.habitId &&
            record.fecha === action.payload.fecha
              ? action.payload 
              : record 
          )
        };
      }

      return {
        ...state, 
        tracking: [...state.tracking, action.payload] 
      };
    }

    // Eliminar registro de seguimiento especifico
    case "DELETE_TRACKING": 
      return {
        ...state, 
        tracking: state.tracking.filter( 
          record =>
            !( 
              record.habitId === action.payload.habitId && 
              record.fecha === action.payload.fecha 
            )
        )
      };

    default:
      return state;
  }
}

export default HabitReducer;
