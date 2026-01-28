import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export const DateRange = () => {
  const [selectedDate, setStartDate] = useState(new Date("2025/12/01"));
  const [endDate, setEndDate] = useState(new Date("2025/12/02"));

  return (
    <div>
      <p>Fecha inicial: </p>
      <DatePicker
        selected={selectedDate}
        onChange={(date) => setStartDate(date)}
        selectsStart
        startDate={selectedDate}
        endDate={endDate}
      />
      <p>Fecha final: </p>
      <DatePicker
        selected={endDate}
        onChange={(date) => setEndDate(date)}
        selectsEnd
        startDate={selectedDate}
        endDate={endDate}
        minDate={selectedDate || undefined}
      />
    </div>
  );
};