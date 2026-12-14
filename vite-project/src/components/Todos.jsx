import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchTodos,
  removeTodo,
  updateTodo,
  clearAllTodos,
  resetTodos,
} from '../features/todoSlice';
import { logout } from '../features/authSlice';

function Todos() {
  const { items: todos, loading } = useSelector((state) => state.todos);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(resetTodos());
    dispatch(logout());
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all todos?')) {
      dispatch(clearAllTodos());
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    if (editText.trim()) {
      dispatch(updateTodo({ id: editingId, text: editText.trim() }));
    }
    setEditingId(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  return (
    <>
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-800">
        <div>
          <div className="text-white text-xl font-semibold">Your Todos</div>
          {user && (
            <div className="text-xs text-gray-400">Logged in as {user.name}</div>
          )}
        </div>
        <button
          onClick={handleLogout}
          className="bg-zinc-800 hover:bg-red-600 text-gray-200 hover:text-white text-sm font-medium py-1.5 px-3 rounded-lg transition-all duration-200"
        >
          Logout
        </button>
      </div>

      {loading ? (
        <div className="text-gray-400 text-center py-8">Loading todos...</div>
      ) : todos.length === 0 ? (
        <div className="text-gray-400 text-center py-8">
          No todos yet! Add one above. 😊
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {todos.map((todo) => (
              <li
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-zinc-700 px-4 py-3 rounded-lg shadow-md transition-all duration-300 hover:bg-zinc-600"
                key={todo._id}
              >
                {editingId === todo._id ? (
                  <>
                    <input
                      type="text"
                      className="flex-1 bg-gray-700 rounded border border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-2 px-3 leading-8 transition-all duration-300 mr-2 mb-2 sm:mb-0"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      placeholder="Edit todo..."
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={saveEdit}
                        className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-all duration-300 transform hover:scale-105"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded transition-all duration-300"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-white flex-1 text-lg break-all">{todo.text}</div>
                    <div className="flex gap-2 mt-2 sm:mt-0">
                      <button
                        onClick={() => startEdit(todo)}
                        className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-all duration-300 transform hover:scale-105 flex items-center gap-1"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => dispatch(removeTodo(todo._id))}
                        className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded transition-all duration-300 transform hover:scale-105 flex items-center gap-1"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>

          <div className="flex justify-end mt-6">
            <button
              onClick={handleClearAll}
              className="bg-red-700 hover:bg-red-800 text-white font-semibold py-2.5 px-5 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Clear All
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default Todos;