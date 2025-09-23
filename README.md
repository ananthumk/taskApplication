# CreativeUpaay Task Board

## Overview

This project is a simple Kanban-style task board built with React, Redux Toolkit, and Tailwind CSS.  
It allows users to add, move, and filter tasks across three sections: **To Do**, **On Progress**, and **Done**.  
The application state is managed with Redux and persisted in Local Storage for data retention across page reloads.

---

## Features

- **Add Task:**  
  Add tasks with dynamic names, descriptions, and priority to any section.

- **Move Tasks:**  
  Move tasks between sections using arrow buttons.

- **Filter Tasks:**  
  Filter tasks by priority or completion status.

- **Priority Color Coding:**  
  - High priority: **Red**
  - Low priority: **Yellow**
  - Completed: **Green**

- **State Persistence:**  
  All tasks and their states are saved in Local Storage.

- **Dummy Data:**  
  If no tasks exist, the board displays example tasks for demonstration.

---

## Approach & Assumptions

- **State Management:**  
  Used Redux Toolkit for predictable and scalable state management.

- **Persistence:**  
  Used a Redux store subscriber to sync the board state to Local Storage.

- **UI:**  
  Used Tailwind CSS for rapid and responsive UI development.

- **Assumptions:**  
  - Only three sections are used: To Do, On Progress, Done.
  - Only priority and completion status are used for filtering.
  - Drag-and-drop is not implemented, but tasks can be moved with buttons.
  - Dummy data is shown if no tasks exist in storage.

---

## How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd CreativeUpaay/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in your browser:**  
   Visit [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal).

---

## Project Structure

- `src/component/Home.jsx` — Main task board UI and logic
- `src/store/` — Redux store and slices
- `src/main.jsx` — App entry point, wraps App in Redux Provider

---

## Notes

- Make sure you have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed.
- If you want to use Git commands, install [Git](https://git-scm.com/download/win).
- For any issues, please check your terminal for error messages.

---