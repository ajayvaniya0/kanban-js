let tasksData = {}

const todo = document.querySelector('#todo')
const progress = document.querySelector('#progress')
const done = document.querySelector('#done')
const columns = [todo, progress, done];
let dragElement = null;

if(localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));

    for(const col in data ) {
        const column = document.querySelector(`#${col}`)
        data[col].forEach(task => {
            const div = document.createElement("div");

            div.classList.add("task");
            div.setAttribute("draggable", "true");

            div.innerHTML = `
                <h2>${task.title}</h2>
                <p>${task.desc}</p>
                <button>Delete</button>
            `
            column.appendChild(div);

            div.addEventListener("drag", (e)=> {
                dragElement = div;
            })
        })
    }
}
 
const task = document.querySelectorAll('.task')

task.forEach(task => {
    task.addEventListener('dragstart', (e) => {
        // console.log("dragging", e);
        dragElement = task;
    });
});


// better way to do it 
function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    })

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

    column.addEventListener("drop", (e) => {
        e.preventDefault();

        column.appendChild(dragElement);
        column.classList.remove("hover-over");

        columns.forEach(col => {
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");

            tasksData[col.id] = Array.from(tasks).map(t => {
                return {
                    title : t.querySelector("h2").innerText,
                    desc : t.querySelector("p").innerText
                }
            })
            localStorage.setItem("tasks", JSON.stringify(tasksData))
            count.innerText = tasks.length;
        })
    })
}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

// this is the ugly way to do it 
// progress.addEventListener("dragenter", (e) => {
//     progress.classList.add("hover-over")
// })
// progress.addEventListener("dragleave", (e) => {
//     progress.classList.remove("hover-over")
// })
// todo.addEventListener("dragenter", (e) => {
//     todo.classList.add("hover-over")
// })
// todo.addEventListener("dragleave", (e) => {
//     todo.classList.remove("hover-over")
// })
// done.addEventListener("dragenter", (e) => {
//     done.classList.add("hover-over")
// })
// done.addEventListener("dragleave", (e) => {
//     done.classList.remove("hover-over")
// })


/* Modal related code*/
const toggleModalButton = document.querySelector('#toggle-modal');
const modal = document.querySelector('.modal');
const modalBg = document.querySelector('.modal .bg');
const addTaskButton = document.querySelector('#add-new-task');

toggleModalButton.addEventListener("click", () => {
    modal.classList.toggle("active");
})

modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
})

addTaskButton.addEventListener("click", () => {
    const taskTitle = document.querySelector("#task-title-input").value;
    const taskDesc = document.querySelector("#task-desc-input").value;

    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
        <h2>${taskTitle}</h2>
        <p>${taskDesc}</p>  
        <button>Delete</button>
    `
    todo.appendChild(div);

    
    columns.forEach(col => {
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");

            tasksData[col.id] = Array.from(tasks).map(t => {
                return {
                    title : t.querySelector("h2").innerText,
                    desc : t.querySelector("p").innerText
                }
            })
            localStorage.setItem("tasks", JSON.stringify(tasksData))
            count.innerText = tasks.length;
    })

    div.addEventListener("drag", (e) => {
        dragElement = div;
    })

    modal.classList.remove("active");
})

/* Modal related code*/