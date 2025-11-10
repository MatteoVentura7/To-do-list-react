import { useState } from "react";
import FakeDb from "../data/FakeDb";

const ToDoListItem = () => {
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [taskText, setTaskText] = useState("");

  const handleEditClick = (id, text) => {
    setEditingTaskId(id);
    setTaskText(text);
  };

  const handleSaveClick = () => {
    setEditingTaskId(null);
  };

  return (
    <ul>
      {FakeDb.tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center justify-between bg-white p-4 rounded-lg shadow-md mb-2"
        >
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              defaultChecked={task.completed}
            />
            {editingTaskId === task.id ? (
              <input
                type="text"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                className="text-gray-800 border border-gray-300 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <span className="text-gray-800">{task.text}</span>
            )}
          </div>
          <div className="flex gap-2">
            {editingTaskId === task.id ? (
              <>
                <button
                  onClick={handleSaveClick}
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingTaskId(null)}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleEditClick(task.id, task.text)}
                  className="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                  Delete
                </button>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ToDoListItem;

