import React, { useState } from 'react';
import './App.css';
import Calendar from './components/Calender/Calender';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  return (
    <div className="App">
      <Calendar date={selectedDate} onDateChange={setSelectedDate}/>
      <p>Selected Date: {selectedDate.toDateString()}</p>
    </div>
  );
}

export default App;
