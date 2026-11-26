import { createContext, useReducer, useEffect } from "react";
import HabitReducer, { initialState } from "./HabitReducer";

export const HabitContext = createContext();

function HabitProvider({ children }) {

  const [state, dispatch] = useReducer( 
    HabitReducer, 
    initialState, 
    (initial) => { 
      const savedData = localStorage.getItem("habitTrackData"); 

      return savedData ? JSON.parse(savedData) : initial; 
      
    }
  );

  // Guardar los cambios en localStorage
  useEffect(() => {
    localStorage.setItem("habitTrackData", JSON.stringify(state)); 
  }, [state]); 

  return (
    <HabitContext.Provider value={{ state, dispatch }}>
      {children}
    </HabitContext.Provider>
  );
}

export default HabitProvider;
