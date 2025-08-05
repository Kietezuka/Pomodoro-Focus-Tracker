# Pomodoro Focus Tracker Notes

## 🧱 Task Class Overview

The `Task` class represents a Pomodoro task.

### Constructor

```js
constructor(title, workTime, breakTime, totalCycles);
```

- `title`, `workTime`, `breakTime`, `totalCycles`: user inputs
- `workTime`: string format `"mm:ss"`, converted into minutes and seconds
- `totalWorkTime`: total time for all cycles (in minutes)
- Other fields like `currentworkTime`, `isComplete`, `startDate` are initialized with default values.

### `fromData()` Method

- LocalStorage only saves plain JSON, not class instances.
- `Task.fromData(data)` restores the saved plain object into a full Task object with methods.
- `static` allows calling it without creating a Task instance.

### `start()` Method

- Sets `startDate` in `yyyy/mm/dd` format.
- Calls `saveLocalStorage()` to save updated state.

### `finishCycle()` Method

- Increments `currentTotalCycles` and `currentworkTime`
- If all cycles complete, sets `isComplete = true` and saves `endDate`.
- Calls `saveLocalStorage()`.

### `getData()` Method

- Returns a plain object with all task fields for saving in LocalStorage.

---

## 🧩 DOM Elements Overview

### Main Section

- Form inputs: `title`, `workTime`, `breakTime`, `totalCycles`
- Buttons: `addBtn`, `historyBtn`, `deleteAllBtn`
- Tables: `taskTableEl`, `historyTableEl`

### Working Section

- Displays task title, time left
- Buttons: `pauseStartBtn`, `workingEndBtn`

### Break Section

- Displays motivational message, break countdown
- Buttons: `breakPauseStartBtn`, `breakStopBtn`

---

## 📦 Data Storage

### `saveLocalStorage()`

- Converts `allTasks` (Task instances) to plain objects via `task.getData()`
- Saves to LocalStorage as JSON string

### `loadFromLocalStorage()`

- Reads saved tasks from LocalStorage
- Rebuilds Task instances using `Task.fromData(data)`
- Re-renders UI and restarts any active timers

### `deleteAllBtn`

- Double-click to delete all tasks and history from both UI and LocalStorage

---

## 🧠 Input Validation & Debouncing

- `debounce()` prevents duplicate confirmation prompts on rapid input
- Checks for task title duplication before adding a new task

---

## 🕹 Task Creation Flow

1. User clicks "Add"
2. Inputs collected → new `Task` created and pushed to `allTasks`
3. Task row rendered in table
4. Task starts with `startF(index)`:
   - Replaces old start button to avoid multiple event listeners
   - Starts timer if task is not complete

---

## ⏲ Work Timer Logic

### `workTimer(task, index)`

- Countdown from `workTime`
- On completion:
  - Calls `finishCycle()`
  - If complete → shows success message, updates row, hides UI
  - Else → starts `breakTimer()`

### `pauseF(btn, timerState, countDownF)`

- Clones the pause button to reset event listeners
- Toggles `pause/resume`

### `endTimerF(index, btn, timerState, timeLeftEl, remainingSeconds)`

- Confirms with user
- Ends session early
- Restores main section

---

## 💤 Break Timer Logic

### `breakTimer(task, index)`

- Countdown from `breakTime`
- On completion:
  - Hides break UI, returns to `workTimer()`
  - Pausable and stoppable like `workTimer`

---

## 📜 History View

- Toggled by `historyBtn`
- Shows all completed tasks with:
  - Title, duration, total cycles, start and end date
- Updates upon task completion

---

## 📝 Misc

- Task rows auto-remove after 1 hour if complete
- `formatTime()` used to format seconds into `mm:ss`
- All user-visible messages customizable
