// import { createSlice, nanoid } from '@reduxjs/toolkit';

// const initialState = {
//     todos: [{ id: 1, text: "Hello " }]
// }

// export const todoSlice = createSlice({
//     name: 'todo',
//     initialState,
//     reducers: {
//         addTodo: (state, action) => {
//             const todo = {
//                 id: nanoid(), 
//                 text: action.payload
//             }
//             state.todos.push(todo)
//             console.log(todo)
//         },
//         removeTodo: (state, action) => {
//             state.todos = state.todos.filter((todo) => todo.id !== action.payload)
//         },
//         // Yeh updateTodo ko reducers ke andar add karo
//         clearAll: (state) => {
//     state.todos = []
// },

//         updateTodo: (state, action) => {
//             const { id, text } = action.payload;  // { id, text } expect karo
//             const todo = state.todos.find((todo) => todo.id === id);
//             if (todo) {
//                 todo.text = text;  // Text update karo
//             }
//         },
//     }
// })

// // Export sab actions, including updateTodo
// // export const { addTodo, removeTodo, updateTodo } = todoSlice.actions
// export const { addTodo, removeTodo, updateTodo, clearAll } = todoSlice.actions

// export default todoSlice.reducer


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../services/api';

export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await API.get('/todos');
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load todos');
    }
  }
);

export const addTodo = createAsyncThunk(
  'todos/addTodo',
  async (text, { rejectWithValue }) => {
    try {
      const { data } = await API.post('/todos', { text });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add todo');
    }
  }
);

export const updateTodo = createAsyncThunk(
  'todos/updateTodo',
  async ({ id, text }, { rejectWithValue }) => {
    try {
      const { data } = await API.put(`/todos/${id}`, { text });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update todo');
    }
  }
);

export const removeTodo = createAsyncThunk(
  'todos/removeTodo',
  async (id, { rejectWithValue }) => {
    try {
      await API.delete(`/todos/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete todo');
    }
  }
);

export const clearAllTodos = createAsyncThunk(
  'todos/clearAllTodos',
  async (_, { rejectWithValue }) => {
    try {
      await API.delete('/todos');
      return [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to clear todos');
    }
  }
);

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    resetTodos: (state) => {
      state.items = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add
      .addCase(addTodo.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      // Update
      .addCase(updateTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Delete single
      .addCase(removeTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t._id !== action.payload);
      })
      // Clear all
      .addCase(clearAllTodos.fulfilled, (state) => {
        state.items = [];
      });
  },
});

export const { resetTodos } = todoSlice.actions;
export default todoSlice.reducer;