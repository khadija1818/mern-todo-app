

// import React, { useState } from 'react'
// import { useDispatch } from 'react-redux'
// import { addTodo } from '../features/todoSlice'

// function AddTodo() {
//     const [input, setInput] = useState('')
//     const dispatch = useDispatch()

//     const addTodoHandler = (e) => {
//         e.preventDefault()
//         if (input.trim()) {  // Empty input na add ho
//             dispatch(addTodo(input))
//             setInput('')
//         }
//     }

//     return (
//         <form onSubmit={addTodoHandler} className="flex flex-col sm:flex-row gap-3 mb-6">
//             <input
//                 type="text"
//                 className="flex-1 bg-gray-800 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-3 px-4 leading-8 transition-all duration-300 ease-in-out placeholder-gray-500"
//                 placeholder="Enter a Todo..."
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//             />
//             <button
//                 type="submit"
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             >
//                 Add Todo
//             </button>
//         </form>
//     )
// }

// export default AddTodo


import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todoSlice';

function AddTodo() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (input.trim()) {
      dispatch(addTodo(input.trim()));
      setInput('');
    }
  };

  return (
    <form onSubmit={addTodoHandler} className="flex flex-col sm:flex-row gap-3 mb-6">
      <input
        type="text"
        className="flex-1 bg-gray-800 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-3 px-4 leading-8 transition-all duration-300 ease-in-out placeholder-gray-500"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        Add Todo
      </button>
    </form>
  );
}

export default AddTodo;