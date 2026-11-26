import { useContext } from "react";
import { HabitContext } from "../context/HabitContext";

function useHabits() {
  const context = useContext(HabitContext);

  if (!context) {
    throw new Error(
      "useHabits debe utilizarse dentro de HabitProvider"
    );
  }

  return context;
}

export default useHabits;
