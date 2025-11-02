import React, { useState } from "react";
import {
  AiOutlineLeft,
  AiOutlineRight,
} from "react-icons/ai";

const weekDaysShort = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getWeekStart(date) {
  const day = date.getDay();
  const isoDay = day === 0 ? 7 : day;
  const diff = isoDay - 1;
  const monday = new Date(date);
  monday.setDate(date.getDate() - diff);
  return monday;
}

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasks, setTasks] = useState([
    { id: 1, text: "Complete Math Assignment", due: "2025-07-11", done: false },
    { id: 2, text: "Review History Notes", due: "2025-07-11", done: false },
    { id: 3, text: "Prepare Presentation Slides", due: "2025-07-11", done: false },
    { id: 4, text: "Attend Study Group Meeting", due: "2025-07-11", done: false },
    { id: 5, text: "Read Chapter 5 of Science Textbook", due: "2025-07-11", done: false },
  ]);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskDate, setNewTaskDate] = useState(() => selectedDate.toISOString().slice(0, 10));

  const monday = getWeekStart(selectedDate);
  const daysOfWeek = Array(7)
    .fill(null)
    .map((_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return d;
    });

  const selectedDayStr = selectedDate.toISOString().slice(0, 10);
  const todaysTasks = tasks.filter((t) => t.due === selectedDayStr);

  const completedCount = todaysTasks.filter((t) => t.done).length;
  const progress = todaysTasks.length === 0 ? 0 : Math.round((completedCount / todaysTasks.length) * 100);

  const weekRangeStr = `${formatDate(monday)} - ${formatDate(
    new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6)
  )}`;

  function prevWeek() {
    setSelectedDate((prev) => {
      const d = new Date(prev);
      d.setDate(d.getDate() - 7);
      return d;
    });
  }

  function nextWeek() {
    setSelectedDate((prev) => {
      const d = new Date(prev);
      d.setDate(d.getDate() + 7);
      return d;
    });
  }

  function toggleTaskDone(taskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
      )
    );
  }

  function handleAddTask() {
    setShowAddTask(true);
    setNewTaskText("");
    setNewTaskDate(selectedDate.toISOString().slice(0, 10));
  }

  function handleAddTaskSubmit(e) {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks((prev) => [
      ...prev,
      {
        id: prev.length ? Math.max(...prev.map(t => t.id)) + 1 : 1,
        text: newTaskText,
        due: newTaskDate,
        done: false,
      },
    ]);
    setShowAddTask(false);
    setNewTaskText("");
    setNewTaskDate(selectedDate.toISOString().slice(0, 10));
  }

  function handleAddTaskCancel() {
    setShowAddTask(false);
    setNewTaskText("");
    setNewTaskDate(selectedDate.toISOString().slice(0, 10));
  }

  return (
    <div className="max-w-4xl mx-auto pt-8 px-8">
      {/* Week selector */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <button
            aria-label="Previous Week"
            onClick={prevWeek}
            className="text-gray-400 hover:text-gray-700 p-1"
          >
            <AiOutlineLeft size={22} />
          </button>
          <div className="text-base font-semibold text-gray-700 select-none">
            {weekRangeStr}
          </div>
          <button
            aria-label="Next Week"
            onClick={nextWeek}
            className="text-gray-400 hover:text-gray-700 p-1"
          >
            <AiOutlineRight size={22} />
          </button>
        </div>
        <div className="flex gap-6 border-b border-gray-200 mb-2 text-gray-600">
          {daysOfWeek.map((day) => {
            const isSelected = day.toDateString() === selectedDate.toDateString();
            return (
              <button
                key={day.toISOString()}
                className={`flex flex-col items-center gap-1 pb-2 border-b-2 transition-all ${
                  isSelected
                    ? "border-gray-800 font-semibold text-gray-900"
                    : "border-transparent hover:text-gray-800"
                }`}
                onClick={() => setSelectedDate(day)}
                style={{ minWidth: 44 }}
              >
                <span className="text-xs font-medium">
                  {weekDaysShort[day.getDay() === 0 ? 6 : day.getDay() - 1]}
                </span>
                <span className="text-sm">{day.getDate()}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tasks header */}
      <div className="flex justify-between items-center mt-8 mb-2">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 leading-tight">Today's Tasks</h2>
          <p className="text-gray-400 text-base mt-1">{formatDate(selectedDate)}</p>
        </div>
        <button
          className="bg-gray-100 text-gray-700 px-4 py-1 rounded-full hover:bg-gray-200 transition text-sm font-medium shadow-none border border-gray-200"
          onClick={handleAddTask}
        >
          Add Task
        </button>
      </div>

      {/* Add Task Popup */}
      {showAddTask && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-20 z-50">
          <form
            className="bg-white p-6 rounded-xl shadow-xl flex flex-col gap-4 min-w-[300px] border border-gray-200"
            onSubmit={handleAddTaskSubmit}
          >
            <div>
              <label className="block text-sm font-medium mb-1">Task</label>
              <input
                type="text"
                className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-200"
                value={newTaskText}
                onChange={e => setNewTaskText(e.target.value)}
                autoFocus
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Due Date</label>
              <input
                type="date"
                className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-200"
                value={newTaskDate}
                onChange={e => setNewTaskDate(e.target.value)}
                required
              />
            </div>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 border border-gray-200"
                onClick={handleAddTaskCancel}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 rounded bg-gray-900 text-white hover:bg-gray-800"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Progress bar */}
      <div className="flex items-center mb-6 mt-6">
        <span className="text-gray-700 text-base font-medium mr-2">Tasks Completed</span>
        <div className="flex-1 h-[5px] bg-gray-100 rounded-full overflow-hidden mx-2">
          <div
            className="h-[5px] bg-indigo-300 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-gray-700 text-base font-semibold ml-2">{progress}%</span>
      </div>

      {/* Task list */}
      <ul className="space-y-6 mt-2">
        {todaysTasks.length === 0 ? (
          <li className="text-gray-400 text-center py-8">No tasks for this day.</li>
        ) : (
          todaysTasks.map((task) => (
            <li key={task.id} className="flex items-center gap-4">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTaskDone(task.id)}
                className="w-5 h-5 accent-gray-400"
              />
              <div>
                <div className="font-medium text-lg text-gray-900">{task.text}</div>
                <div className="text-xs text-gray-400 mt-1">Due: {task.due.replace(/-/g, "/")}</div>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}