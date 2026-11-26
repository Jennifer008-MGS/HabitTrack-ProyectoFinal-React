import { render, screen, fireEvent } from "@testing-library/react";
import DailyHabitItem from "../components/habits/DailyHabitItem";

describe("Pruebas del seguimiento diario", () => {

  const habit = {
    id: 1,
    nombre: "Tomar agua",
    categoria: "Salud",
    meta: 8,
    unidad: "vasos"
  };

  test("Debe mostrar la información del hábito", () => {

    render(
      <DailyHabitItem
        habit={habit}
        record={null}
        onUpdate={() => {}}
        onReset={() => {}}
      />
    );

    expect(screen.getByText("Tomar agua")).toBeInTheDocument();
    expect(screen.getByText("Salud · Meta: 8 vasos")).toBeInTheDocument();
    expect(screen.getByText("Pendiente")).toBeInTheDocument();

  });


  test("Debe completar un hábito enviando su ID y la meta", () => {

    const mockOnUpdate = jest.fn();

    render(
      <DailyHabitItem
        habit={habit}
        record={null}
        onUpdate={mockOnUpdate}
        onReset={() => {}}
      />
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Completar hábito"
      })
    );

    expect(mockOnUpdate).toHaveBeenCalledWith(1, 8);

  });


  test("Debe actualizar la cantidad enviando el ID y el nuevo valor", () => {

    const mockOnUpdate = jest.fn();

    render(
      <DailyHabitItem
        habit={habit}
        record={null}
        onUpdate={mockOnUpdate}
        onReset={() => {}}
      />
    );

    const cantidadInput = screen.getByRole("spinbutton");

    fireEvent.change(cantidadInput, {
      target: { value: "5" }
    });

    expect(mockOnUpdate).toHaveBeenCalledWith(1, 5);

  });


  test("Debe desmarcar un hábito enviando valor cero", () => {

    const mockOnUpdate = jest.fn();

    const record = {
      habitId: 1,
      valor: 8,
      completado: true
    };

    render(
      <DailyHabitItem
        habit={habit}
        record={record}
        onUpdate={mockOnUpdate}
        onReset={() => {}}
      />
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Desmarcar"
      })
    );

    expect(mockOnUpdate).toHaveBeenCalledWith(1, 0);

  });


  test("Debe reiniciar el seguimiento del hábito", () => {

    const mockOnReset = jest.fn();

    const record = {
      habitId: 1,
      valor: 4,
      completado: false
    };

    render(
      <DailyHabitItem
        habit={habit}
        record={record}
        onUpdate={() => {}}
        onReset={mockOnReset}
      />
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Reiniciar"
      })
    );

    expect(mockOnReset).toHaveBeenCalledWith(1);

  });

});
