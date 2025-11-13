import React, { useState, useEffect } from "react";
import ScrollableDropdown from "../ScrollableDropdown/ScrollableDropdown";
import styles from './Calender.module.css'

interface CalendarProps {
  date: Date;
  onDateChange?: (newDate: Date) => void;
}

const Calender: React.FC<CalendarProps> = ({ date, onDateChange }) => {
  const [selectedDate, setSelectedDate] = useState<Date>(date);
  const [selectedMonth, setSelectedMonth] = useState<number>(date.getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(date.getFullYear());

  useEffect(() => {
    setSelectedDate(date);
    setSelectedMonth(date.getMonth());
    setSelectedYear(date.getFullYear());
  }, [date]);

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = Array.from({ length: 12 }, (_, i) =>
    new Date(0, i).toLocaleString("default", { month: "long" })
  );

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 201 }, (_, i) => (currentYear - 100 + i).toString());

  const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();

  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  // Handlers
  const handleDateClick = (day: number | null) => {
    if (!day) return;
    const newDate = new Date(selectedYear, selectedMonth, day);
    setSelectedDate(newDate);
    onDateChange?.(newDate);
  };

  const handleMonthChange = (monthIndex: number) => {
    setSelectedMonth(monthIndex);
    const newDate = new Date(selectedYear, monthIndex, selectedDate.getDate());
    setSelectedDate(newDate);
    onDateChange?.(newDate);
  };

  const handleYearChange = (yearIndex: number) => {
    const newYear = parseInt(years[yearIndex]);
    setSelectedYear(newYear);
    const newDate = new Date(newYear, selectedMonth, selectedDate.getDate());
    setSelectedDate(newDate);
    onDateChange?.(newDate);
  };

  return (
    <div className={styles.calendarCard} data-testid="calender">
      {/* Header with dropdowns */}
      <div className={styles.headerDropdowns}>
        <ScrollableDropdown
          options={months}
          selectedIndex={selectedMonth}
          onChange={handleMonthChange}
          width={150}
          optionHeight={40}
          maxHeight={200}
        />
        <ScrollableDropdown
          options={years}
          selectedIndex={years.indexOf(selectedYear.toString())}
          onChange={handleYearChange}
          width={100}
          optionHeight={40}
          maxHeight={200}
        />
      </div>

      {/* Days of week */}
      <div className={styles.daysOfWeek}>
        {daysOfWeek.map((day) => (
          <div key={day} className={styles.dayCell}>{day}</div>
        ))}
      </div>

      {/* Dates */}
      <div className={styles.datesGrid}>
        {calendarDays.map((d, i) => (
          <div
            key={i}
            onClick={() => handleDateClick(d)}
            data-testid={`calendar-cell-${i}`}
            className={`${styles.dateCell} ${d === selectedDate.getDate() ? styles.selected : ""}`}
          >
            {d ?? ""}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calender;
