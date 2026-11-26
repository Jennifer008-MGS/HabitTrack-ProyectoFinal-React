import { render, screen, fireEvent } from "@testing-library/react";
import HabitForm from "../components/habits/HabitForm";

describe("Pruebas del formulario de hábitos", () => {

  // Prueba 1: mostrar los campos del formulario
  test("Debe mostrar los campos del formulario", () => {

    render(
      <HabitForm
        habitToEdit={null}
        onSave={() => {}}
        onCancel={() => {}}
      />
    );

    expect(
      screen.getByPlaceholderText("Ej. Tomar agua")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Describe brevemente tu hábito")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Registrar hábito"
      })
    ).toBeInTheDocument();

  });


  // Prueba 2: registrar un hábito diario
  test("Debe enviar los datos al registrar un hábito", () => {

    const mockOnSave = jest.fn();

    render(
      <HabitForm
        habitToEdit={null}
        onSave={mockOnSave}
        onCancel={() => {}}
      />
    );

    fireEvent.change(
      screen.getByPlaceholderText("Ej. Tomar agua"),
      {
        target: { value: "Tomar agua" }
      }
    );

    fireEvent.change(
      screen.getByPlaceholderText("Ej. vasos, minutos, páginas"),
      {
        target: { value: "vasos" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Meta"),
      {
        target: { value: "8" }
      }
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Registrar hábito"
      })
    );

    expect(mockOnSave).toHaveBeenCalledWith(
      expect.objectContaining({
        nombre: "Tomar agua",
        unidad: "vasos",
        meta: 8,
        frecuencia: "Diaria",
        diasSemana: []
      })
    );

  });


  // Prueba 3: registrar un hábito semanal
  test("Debe registrar un hábito semanal con los días seleccionados", () => {

    const mockOnSave = jest.fn();

    render(
      <HabitForm
        habitToEdit={null}
        onSave={mockOnSave}
        onCancel={() => {}}
      />
    );

    fireEvent.change(
      screen.getByPlaceholderText("Ej. Tomar agua"),
      {
        target: { value: "Hacer ejercicio" }
      }
    );

    fireEvent.change(
      screen.getByPlaceholderText("Ej. vasos, minutos, páginas"),
      {
        target: { value: "minutos" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Meta"),
      {
        target: { value: "30" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Frecuencia"),
      {
        target: { value: "Semanal" }
      }
    );

    fireEvent.click(
      screen.getByLabelText("Lunes")
    );

    fireEvent.click(
      screen.getByLabelText("Miércoles")
    );

    fireEvent.click(
      screen.getByLabelText("Viernes")
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Registrar hábito"
      })
    );

    expect(mockOnSave).toHaveBeenCalledWith(
      expect.objectContaining({
        nombre: "Hacer ejercicio",
        meta: 30,
        unidad: "minutos",
        frecuencia: "Semanal",
        diasSemana: [1, 3, 5]
      })
    );

  });


  // Prueba 4: impedir un hábito semanal sin días seleccionados
  test("No debe registrar un hábito semanal si no se seleccionan días", () => {

    const mockOnSave = jest.fn();
    const alertOriginal = window.alert;

    window.alert = jest.fn();

    render(
      <HabitForm
        habitToEdit={null}
        onSave={mockOnSave}
        onCancel={() => {}}
      />
    );

    fireEvent.change(
      screen.getByPlaceholderText("Ej. Tomar agua"),
      {
        target: { value: "Leer" }
      }
    );

    fireEvent.change(
      screen.getByPlaceholderText("Ej. vasos, minutos, páginas"),
      {
        target: { value: "páginas" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Meta"),
      {
        target: { value: "10" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Frecuencia"),
      {
        target: { value: "Semanal" }
      }
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Registrar hábito"
      })
    );

    expect(window.alert).toHaveBeenCalledWith(
      "Debes seleccionar al menos un día de la semana."
    );

    expect(mockOnSave).not.toHaveBeenCalled();

    window.alert = alertOriginal;

  });

});
