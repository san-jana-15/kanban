import React from "react";
import { Routes, Route } from "react-router-dom";
import Board from "./components/Board";
import AddTask from "./components/AddTask";
import './index.css';


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Board />} />
      <Route path="/add-task/:columnId" element={<AddTask />} />
    </Routes>
  );
}