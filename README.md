# 🕒 Pomodoro Focus Tracker

A sleek, browser-based Pomodoro timer built with **HTML**, **Tailwind CSS**, and **Vanilla JavaScript**.  
Create tasks, run cycles, track progress, and store your data persistently using `localStorage`.

---

## 🖼️ UI

### Main section

![Main section UI](./screenshots/screenshot1.png "Main section UI")

---

## 🕒 Demo

**Live Demo:** [https://pomodorofocustracker.netlify.app/](https://pomodorofocustracker.netlify.app/)

---

## 🧠 Features

- 📝 **Add tasks** with:
  - Task title
  - Work duration (e.g., `25:00`)
  - Break duration (e.g., `05:00`)
  - 🔁 Number of cycles
- ▶️ **Start Pomodoro sessions** — work ➝ break ➝ repeat
- ⏸️ **Pause / Resume** any session
- 🛑 **Manually end** work or break sessions early
- 💾 **Auto-save to `localStorage`** — tasks & progress persist
- 📜 **History view** — completed tasks are moved
- ✅ **Auto cleanup** — completed tasks are removed from the table after 1 hour
- ⚠️ **Duplicate title checker** — alerts on input

---

## ⚙️ Technical Overview

### 📦 `Task` Class

```js
class Task {
  constructor(title, workTime, breakTime, totalCycles) { ... }
  static fromData(data) { ... } // Restores task from storage
  start() { ... }               // Records start date
  finishCycle() { ... }         // Updates cycle count & checks completion
  getData() { ... }             // Serializes task for storage
}
```

---

## 🧩 State Management

- All tasks are stored in the `allTasks` array.
- Each task is saved to `localStorage` using `task.getData()`.
- On page load, data is restored using `Task.fromData(...)`.

---

## 🖱️ User Interface Flow

- **Main screen** — Create and view tasks
- **Working screen** — Countdown timer during focused work
- **Break screen** — Displays a motivational message between sessions

---

## ⏳ Timer Logic

- Uses `setTimeout()` in recursive `countDown()` and `breakCountDown()` functions.
- Buttons (**Pause**, **End**) are cloned before attaching event listeners to prevent stacking.

### On task completion

- ✅ Marks task as complete
- 🗓️ Records end date
- 📜 Moves task to history
- 🚫 Disables further start attempts
- 🧼 Removes task row from main table after 1 hour

---

## 🎨 Layout & Design

- Built with **Tailwind CSS**
- Uses **flex row layout** for form and task table
- Input widths and component spacing are tightly controlled
- Responsive via `min-w` classes

---

## 🚧 Tips & Caveats

- ❗ Cloned buttons avoid duplicated listeners, but require stable `data-index` values
- 💡 Break-time parsing simplified:

```js
const [bm, bs] = task.breakTime.split(":").map(Number);
const totalBreakSec = bm * 60 + (bs || 0);
```

- ⚠️ Duplicate task titles trigger a `confirm()` message
- ⌛ Time is parsed in `mm:ss` format for both work and break sessions
- 🔕 Visibility changes or tab switching may unexpectedly pause timers

---

## ✅ How to Use

### ➕ Add Task

1. Enter a task title
2. Choose work and break durations
3. Set the number of cycles
4. Click ➕ **Add**

> 📌 The task will appear in the task table

---

### ▶️ Start & Track

- Click ▶️ **Start** next to a task
- Timer runs the work session
- After each session:
  - Switches to break mode
  - Displays a random motivational message
  - Loops until all cycles are completed

---

### ⏸️ Controls

- ⏸️ **Pause** — Freezes the timer
- ▶️ **Resume** — Continues countdown from paused state
- 🛑 **End session** — Prompts confirmation and returns to main view

---

## 📌 Developer Notes

- ✅ Task state is auto-saved on each key interaction
- 🔄 **History** button toggles between:
  - Task input + task table
  - History view
- 📦 Task data is stored in `localStorage` as JSON
- ✅ Checkbox reflects completion status visually
- ♻️ Completed task rows are auto-removed from the main table 1 hour after the final cycle

---
