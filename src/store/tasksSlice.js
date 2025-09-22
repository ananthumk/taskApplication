import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  board: JSON.parse(localStorage.getItem('tasks_board')) || {
    "To Do": [],
    "On Progress": [],
    "Done": []
  }
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const { section, title, description, priority } = action.payload;
      const id = Date.now();
      state.board[section].push({
        id, title, description, priority, comments: 0, files: 0
      });
    },
    moveTask: (state, action) => {
      const { fromSection, toSection, taskId } = action.payload;
      const idx = state.board[fromSection].findIndex(t => t.id === taskId);
      if (idx > -1) {
        const [task] = state.board[fromSection].splice(idx, 1);
        // If moving to Done, mark as completed
        if (toSection === "Done") task.status = "Completed";
        state.board[toSection].push(task);
      }
    }
  }
});

export const { addTask, moveTask } = tasksSlice.actions;
export default tasksSlice.reducer;
