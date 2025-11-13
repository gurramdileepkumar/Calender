// Calendar.test.tsx
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Calender from "./Calender"

describe("Calendar Component", () => {
  const testDate = new Date(2025, 10, 13); // Nov 13, 2025

  test("renders calendar with correct month, year, and selected date", () => {
    render(<Calender date={testDate} />);

    // Calender container
    expect(screen.getByTestId("calender")).toBeInTheDocument();

    // Selected month in dropdown
    expect(screen.getByText("November")).toBeInTheDocument();

    // Selected year in dropdown
    expect(screen.getByText("2025")).toBeInTheDocument();

    // Selected date highlighted
    const selectedCell = screen.getByText("13");
    expect(selectedCell).toHaveClass("dateCell");
  });

  test("calls onDateChange when a date is clicked", () => {
    const handleDateChange = jest.fn();
    render(<Calender date={testDate} onDateChange={handleDateChange} />);

    const dateCell = screen.getByText("15");
    fireEvent.click(dateCell);

    expect(handleDateChange).toHaveBeenCalledTimes(1);
    expect(handleDateChange).toHaveBeenCalledWith(expect.any(Date));
    expect((handleDateChange.mock.calls[0][0] as Date).getDate()).toBe(15);
  });

  test("changes month using dropdown", () => {
    render(<Calender date={testDate} />);

    // Open month dropdown
    const monthSelected = screen.getByText("November");
    fireEvent.click(monthSelected);

    // Click February (index 1)
    const febOption = screen.getByText("February");
    fireEvent.click(febOption);

    // Calender now shows February
    expect(screen.getByText("February")).toBeInTheDocument();
  });

  test("changes year using dropdown", () => {
    render(<Calender date={testDate} />);

    // Open year dropdown
    const yearSelected = screen.getByText("2025");
    fireEvent.click(yearSelected);

    // Click 2030
    const yearOption = screen.getByText("2030");
    fireEvent.click(yearOption);

    expect(screen.getByText("2030")).toBeInTheDocument();
  });

  test("renders all days of week", () => {
    render(<Calender date={testDate} />);
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    days.forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });
});
