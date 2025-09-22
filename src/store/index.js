import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './tasksSlice.js'

const store = configureStore({
  reducer: {
    tasks: tasksReducer
  }
});

// Persist to localStorage
store.subscribe(() => {
  localStorage.setItem('tasks_board', JSON.stringify(store.getState().tasks.board));
});

export default store;
