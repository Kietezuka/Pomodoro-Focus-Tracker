class Task {
  constructor(title, workTime, breakTime, totalCycles) {
    this.title = title;
    this.workTime = workTime;
    this.breakTime = breakTime;
    this.totalCycles = Number(totalCycles);
    const [min, sec] = this.workTime.split(":").map(Number);
    this.totalWorkTime = ((min * 60 + sec) * totalCycles) / 60;
    this.currentworkTime = 0;
    this.currentTotalCycles = 0;
    this.isComplete = false;
    this.startDate = null;
    this.endDate = null;
  }

  static fromData(data) {
    const task = new Task(
      data.title,
      data.workTime,
      data.breakTime,
      data.totalCycles
    );

    task.totalWorkTime = data.totalWorkTime;
    task.currentworkTime = data.currentworkTime;
    task.currentTotalCycles = data.currentTotalCycles;
    task.isComplete = data.isComplete;
    task.startDate = data.startDate;
    task.endDate = data.endDate;
    return task;
  }

  start() {
    const startDate = new Date();
    const formatStartDate = `${startDate.getFullYear()}/${String(
      startDate.getMonth() + 1
    ).padStart(2, "0")}/${String(startDate.getDate()).padStart(2, "0")}`;
    this.startDate = formatStartDate;
    saveLocalStorage();
    return formatStartDate;
  }

  finishCycle() {
    this.currentTotalCycles += 1;
    this.currentworkTime += Number(this.workTime.split(":")[0]);

    if (this.currentTotalCycles === this.totalCycles) {
      this.isComplete = true;
      const endDate = new Date();
      const formatEndDate = `${endDate.getFullYear()}/${String(
        endDate.getMonth() + 1
      ).padStart(2, "0")}/${String(endDate.getDate()).padStart(2, "0")}`;
      this.endDate = formatEndDate;
    }
    saveLocalStorage();
    return this.isComplete;
  }

  getData() {
    return {
      title: this.title,
      workTime: this.workTime,
      breakTime: this.breakTime,
      totalCycles: this.totalCycles,

      totalWorkTime: this.totalWorkTime,
      currentworkTime: this.currentworkTime,
      currentTotalCycles: this.currentTotalCycles,
      isComplete: this.isComplete,
      startDate: this.startDate,
      endDate: this.endDate,
    };
  }
}

//each section
const mainSection = document.getElementById("main-section");
const workingSection = document.getElementById("working-section");
const breakSection = document.getElementById("break-section");

//main section
const addBtn = document.getElementById("add-btn");
const titleInput = document.getElementById("title");
const workingTimeInput = document.getElementById("working-time");
const breakTimeInput = document.getElementById("break-time");
const totalCyclesInput = document.getElementById("total-Cycles");

const taskTableEl = document.getElementById("task-table");
const taskTbody = document.getElementById("task-tbody");
const historyTableEl = document.getElementById("history-table");
const historyTbody = document.getElementById("history-tbody");
const historyBtn = document.getElementById("history-btn");
const deleteAllBtn = document.getElementById("delete-all-btn");
const inputDiv = document.getElementById("input-div");

//working section
const taskTitleEl = document.getElementById("task-title");
const timeLeftEl = document.getElementById("time-left");
let workingEndBtn = document.getElementById("working-end-btn");
let pauseStartBtn = document.getElementById("working-pause-start-btn");

//break section
let breakPauseStartBtn = document.getElementById("break-pause-start-btn");
let breakStopBtn = document.getElementById("break-stop-btn");

const breakMessage = document.getElementById("break-message");
const breakH4 = document.getElementById("break-h4");
const breakTimeLeft = document.getElementById("break-time-left");

//store all tasks in this array when user clicked add btn
const allTasks = [];

const messageInBreak = [
  "☕ Break time! Breathe, stretch, and reset.",
  "🌈 Relax. You've earned this moment of peace.",
  "🎵 Unwind and enjoy the pause — you deserve it.",
  "💤 Rest well. A sharp mind needs downtime too.",
  "🧘 Let go of tension — recharge body and soul.",
  "🐾 Take a short walk or pet your cat 🐱 — refresh!",
  "🌻 Small breaks make big productivity!",
  "📖 Grab a tea, read a page, take it slow.",
  "💡 Relax now — inspiration strikes after rest.",
  "🎮 It's okay to pause — you'll come back stronger!",
];

//Save localStorage
function saveLocalStorage() {
  const tasks = allTasks.map((task) => task.getData());
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//Load tasks from localStorage
function loadFromLocalStorage() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks"));
  if (!savedTasks) return;

  savedTasks.forEach((data, index) => {
    const task = Task.fromData(data);

    allTasks.push(task);

    renderTaskList(
      task.title,
      task.currentworkTime,
      task.totalWorkTime,
      task.currentTotalCycles,
      task.totalCycles,
      index,
      task.isComplete
    );

    if (task.isComplete) {
      renderHistoryRow(index);
    }

    startF(index);
  });
}

//load the tasks saved in localStorage when page loaded
document.addEventListener("DOMContentLoaded", loadFromLocalStorage);

//Clear all localStorage
deleteAllBtn.addEventListener("dblclick", function () {
  const confirmDeleteAllMsg = confirm(
    "Are you sure you want to delete all saved tasks?"
  );

  if (confirmDeleteAllMsg) {
    taskTbody.innerHTML = "";
    historyTbody.innerHTML = "";
    allTasks.length = 0;
    localStorage.removeItem("tasks");
  }
});

//Debounce – live-validating input task  name(e.g., checking for duplicates)
function debounce(func, delay) {
  let debounceTimer;
  return function () {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      func.apply(this, arguments);
    }, delay);
  };
}

function checkDuplicates() {
  confirm(
    "You already have a task with the same title. Are you sure you want to add it again?"
  );
}

const confirmMsg = debounce(checkDuplicates, 500);

titleInput.addEventListener("blur", function () {
  const titleValue = titleInput.value.trim();
  if (!titleValue) return;
  const hasDuplicates = allTasks.some((task) => titleValue === task.title);
  if (hasDuplicates) {
    confirmMsg();
  }
});

function getInput() {
  const title = titleInput.value;
  const workTime = workingTimeInput.value;
  const breakTime = breakTimeInput.value;
  const totalCycles = totalCyclesInput.value;

  if (title) {
    const task = new Task(title, workTime, breakTime, totalCycles);
    return task;
  }
}

addBtn.addEventListener("click", function () {
  const task = getInput();
  allTasks.push(task);
  if (task) {
    const index = allTasks.length - 1;

    renderTaskList(
      task.title,
      task.currentworkTime,
      task.totalWorkTime,
      task.currentTotalCycles,
      task.totalCycles,
      index,
      task.isComplete
    );
    //default input value
    titleInput.value = "";
    workingTimeInput.value = "25:00";
    breakTimeInput.value = "05:00";
    totalCyclesInput.value = 1;

    startF(index);
    saveLocalStorage();
  } else {
    alert("What would you like to focus on? 😊");
  }
});

//Render task table row
function renderTaskList(
  title,
  currentworkTime,
  totalWorkTime,
  currentTotalCycles,
  totalCycles,
  index,
  isComplete
) {
  taskTbody.innerHTML += `
    <tr data-index="${index}" class="taskRow">
      <td class="pl-2 border border-sky-700 text-sky-950">${title}</td>
      <td data-index="${index}" class="current-work-time-td border border-sky-700 text-center text-sky-950">${currentworkTime}/${totalWorkTime} min</td>
      <td data-index="${index}" class="current-completed-cycles-td border border-sky-700 text-center text-sky-950">${
    currentTotalCycles ? currentTotalCycles : "0"
  }/${totalCycles}</td>
      <td class="border border-sky-700 text-center">
        <button type="button" data-index=${index} class="startbtn rounded-lg m-1">
          ▶️
        </button>
      </td>
      <td class="border border-sky-700">
      <p data-index=${index} class="checkBoxP m-1 text-center" text-sky-950>${
    isComplete ? "✅" : "☐"
  }</p>
      </td>
    </tr>
  `;
}

function renderHistoryRow(index) {
  const task = allTasks[index];
  const workMin = task.workTime.split(":")[0];
  const formatMin = workMin[0] === "0" ? workMin[1] : workMin;
  if (task.isComplete) {
    historyTbody.innerHTML += `
  <tr>
    <td class="pl-2 border border-sky-700 text-sky-950">${task.title}</td>
    <td class="text-center border border-sky-700 text-sky-950">${formatMin} min</td>
    <td class="text-center border border-sky-700 text-sky-950">${task.totalCycles}</td>
    <td class="text-center text-sky-950">${task.startDate}</td>
    <td></td>
    <td class="text-center text-sky-950">${task.endDate}</td>
  </tr>
            `;
  }
}

let seeHistory = false;
historyBtn.innerText = "📜";

historyBtn.addEventListener("click", function () {
  seeHistory = !seeHistory;
  if (seeHistory) {
    historyBtn.innerText = "🔙";
    inputDiv.classList.add("hidden");
    taskTableEl.classList.add("hidden");
    historyTableEl.classList.remove("hidden");
  } else {
    historyBtn.innerText = "📜";
    historyTableEl.classList.add("hidden");
    inputDiv.classList.remove("hidden");
    taskTableEl.classList.remove("hidden");
  }
});

//When user clicked start button
function startF(index) {
  const oldBtn = document.querySelector(`.startbtn[data-index="${index}"]`);

  const newBtn = oldBtn.cloneNode(true); // clone it to clear all listeners
  oldBtn.parentNode.replaceChild(newBtn, oldBtn); // replace previouse btn to new btn

  const row = document.querySelector(`.startbtn[data-index="${index}"]`);
  row.addEventListener("click", function () {
    const task = allTasks[index];
    if (task.isComplete === false) {
      task.start();
      mainSection.classList.add("hidden");
      workingSection.classList.remove("hidden");
      taskTitleEl.innerText = task.title;
      workTimer(task, index);
    } else {
      alert("You already completed the task!");
    }
  });
}

//TIMER FUNCTIONS
function formatTime(s) {
  let min = Math.floor(s / 60)
    .toString()
    .padStart(2, "0");
  let sec = (s % 60).toString().padStart(2, "0");
  return `${min}:${sec}`;
}

function updateLeftTime(timeLeftEl, remainingSeconds) {
  timeLeftEl.innerText = formatTime(remainingSeconds);
}

//pause btn
function pauseF(btn, timerState, countDownF) {
  const clonedBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(clonedBtn, btn);

  clonedBtn.addEventListener("click", function () {
    if (!timerState.timerId) return;
    if (!timerState.isPaused) {
      clearTimeout(timerState.timerId);
      timerState.isPaused = true;
      clonedBtn.innerText = "▶️";
    } else {
      timerState.isPaused = false;
      clonedBtn.innerText = "⏸️";
      countDownF();
    }
  });
  return clonedBtn;
}

function updateTaskRow(index) {
  const task = allTasks[index];
  const currentWorkTimeTd = document.querySelector(
    `.current-work-time-td[data-index="${index}"]`
  );
  const currentCompletedCyclesTd = document.querySelector(
    `.current-completed-cycles-td[data-index="${index}"]`
  );

  currentWorkTimeTd.innerText = `${task.currentworkTime}/${task.totalWorkTime} min`;
  currentCompletedCyclesTd.innerText = `${
    task.currentTotalCycles ? task.currentTotalCycles : "0"
  }/${task.totalCycles}`;

  saveLocalStorage();
}

//end timer btn
function endTimerF(index, btn, timerState, timeLeftEl, remainingSeconds) {
  const clonedBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(clonedBtn, btn);

  clonedBtn.addEventListener("click", function () {
    const userConfirmesd = confirm(
      "Are you sure you want to end this Pomodoro session early?😭"
    );
    if (userConfirmesd) {
      updateTaskRow(index);
      clearTimeout(timerState.timerId);
      timerState.isPaused = false;
      timerState.timerId = null;
      updateLeftTime(timeLeftEl, remainingSeconds);
      mainSection.classList.remove("hidden");
      workingSection.classList.add("hidden");
      breakSection.classList.add("hidden");

      saveLocalStorage();
    }
  });
  return clonedBtn;
}

//work section
function workTimer(task, index) {
  let [mm, ss] = task.workTime.split(":").map(Number);
  let totalSeconds = mm * 60 + ss;

  let remainingSeconds = totalSeconds;
  //primitive values => to use then in another function change it to const
  // let timerId = null;
  // let isPaused = false;
  const timerState = {
    timerId: null,
    isPaused: false,
  };

  //need this function because timerState still undefined and misusing the argument before pauseF,endTimerF

  function countDown() {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      updateLeftTime(timeLeftEl, remainingSeconds);
      timerState.timerId = setTimeout(countDown, 1000);
    } else if (remainingSeconds === 0) {
      clearTimeout(timerState.timerId);
      timeLeftEl.innerText = "00:00";
      task.finishCycle();
      breakSection.classList.remove("hidden");
      workingSection.classList.add("hidden");

      breakMessage.innerText =
        messageInBreak[Math.floor(Math.random() * messageInBreak.length)];
      breakH4.innerText = `You did ${task.currentTotalCycles} ${
        task.currentTotalCycles === 1 ? "cycle" : "cycles"
      }cycles out of ${task.totalCycles} cycles! Great work!`;

      if (task.isComplete) {
        alert("🌟 All cycles complete. Fantastic work!");
        mainSection.classList.remove("hidden");
        workingSection.classList.add("hidden");
        breakSection.classList.add("hidden");

        const checkBoxP = document.querySelector(
          `.checkBoxP[data-index="${index}"]`
        );
        checkBoxP.innerText = "✅";
        updateTaskRow(index);
        renderHistoryRow(index);

        const taskRow = document.querySelector(
          `.taskRow[data-index="${index}"]`
        );
        //in case user delete all localStorage before remove the completed task row after 1 hour automatically
        if (taskRow) {
          const parent = taskRow.parentNode;
          //after 1 hour remove the completed task from the task table
          setTimeout(() => {
            //check parent is not null and checkthe task row still inside the parent (taskRow.parentNode === parent)
            if (parent && parent === taskRow.parentNode) {
              parent.removeChild(taskRow);
            }
          }, 1000 * 60 * 60);
        }
      } else {
        breakTimer(task, index);
      }
    }
  }

  updateLeftTime(timeLeftEl, remainingSeconds);
  countDown();
  pauseStartBtn = pauseF(pauseStartBtn, timerState, countDown);
  workingEndBtn = endTimerF(
    index,
    workingEndBtn,
    timerState,
    timeLeftEl,
    remainingSeconds
  );
}

//break section
function breakTimer(task, index) {
  let [bm, bs] = task.breakTime.split(":").map(Number);

  let totalBreakSeconds = bm ? bm * 60 + bs : bs;

  let remainingBreakSeconds = totalBreakSeconds;
  const breakTimerState = {
    timerId: null,
    isPaused: false,
  };

  updateLeftTime(breakTimeLeft, remainingBreakSeconds);

  function breakCountDown() {
    if (remainingBreakSeconds > 0) {
      remainingBreakSeconds--;
      updateLeftTime(breakTimeLeft, remainingBreakSeconds);
      breakTimerState.timerId = setTimeout(breakCountDown, 1000);
    } else {
      clearTimeout(breakTimerState.timerId);
      breakTimeLeft.innerText = "00:00";
      workingSection.classList.remove("hidden");
      breakSection.classList.add("hidden");
      workTimer(task, index);
    }
  }

  updateLeftTime(breakTimeLeft, remainingBreakSeconds);
  breakCountDown();
  breakPauseStartBtn = pauseF(
    breakPauseStartBtn,
    breakTimerState,
    breakCountDown
  );
  breakStopBtn = endTimerF(
    index,
    breakStopBtn,
    breakTimerState,
    breakTimeLeft,
    remainingBreakSeconds
  );
}
