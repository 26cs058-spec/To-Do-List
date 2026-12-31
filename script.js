// SLIDE NAVIGATION

function showPage(pageNumber) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + pageNumber)
        .classList.add("active");

    window.scrollTo(0, 0);
}


// TASK MANAGEMENT

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function addTask() {

    let input = document.getElementById("taskInput");

    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onchange = () => {

            tasks[index].completed = checkbox.checked;

            saveTasks();
            displayTasks();
        };

        let span = document.createElement("span");
        span.textContent = task.name;

        if (task.completed) {
            span.classList.add("completed");
        }

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";

        deleteButton.onclick = () => {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();
        };

        li.append(checkbox, span, deleteButton);

        list.appendChild(li);

    });

    updateProgress();
}


// PROGRESS TRACKER

function updateProgress() {

    let total = tasks.length;

    let completed = tasks.filter(
        task => task.completed
    ).length;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% Completed";
}


// STUDY NOTES

document.getElementById("studyNotes").value =
    localStorage.getItem("studyNotes") || "";

function saveNotes() {

    let notes = document.getElementById("studyNotes").value;

    localStorage.setItem("studyNotes", notes);

    alert("Your notes have been saved!");
}


// FOCUS TIMER

let time = 25 * 60;

let timerInterval = null;

function updateTimer() {

    let minutes = Math.floor(time / 60);

    let seconds = time % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {

    if (timerInterval !== null) return;

    if (time <= 0) return;

    timerInterval = setInterval(() => {

        time--;

        updateTimer();

        if (time <= 0) {

            clearInterval(timerInterval);

            timerInterval = null;

            alert("Congratulations! Study session completed! 🎉");
        }

    }, 1000);
}

function pauseTimer() {

    clearInterval(timerInterval);

    timerInterval = null;
}

function resetTimer() {

    pauseTimer();

    time = 25 * 60;

    updateTimer();
}


// INITIAL DISPLAY

displayTasks();

updateTimer();