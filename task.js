const fs = require("fs")
const path = require("path")

const tasksFilePath = path.join(__dirname, "task.json")

function readTasks(){
    try{
        const data = fs.readFileSync(tasksFilePath, "utf-8")
        return JSON.parse(data)
    } catch(error){
        return []
    }
}

function writeTaks(tasks){
    try{
        fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2))
    } catch(error){
        console.error("Error writing tasks to file: ", error.message)
    }
}

function addTask(description){
    if(!description){
        console.log("Task description cannot be empty.")
        return
    }
    const tasks = readTasks()
    const n = tasks.length
    const id = n ? tasks[n - 1].id + 1 : 1
    const newTask = {
        id,
        description,
        status: "todo",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
    tasks.push(newTask)
    writeTaks(tasks)
    console.log(`Task was added with ID: ${id}`)
}

function updateTask(id, description){
    if(!description){
        console.log("Task description cannot be empty")
        return
    }
    const tasks = readTasks()
    let found = false
    for(let t of tasks){
        if(t.id == id){
            t.description = description
            t.updateAt = new Date().toISOString()
            found = true
            break
        }
    }
    if(!found){
        console.log(`Task with ID ${id} not found`)
        return
    }
    writeTaks(tasks)
    console.log(`Task with ${id} was updated succesfully`)
}

function deleteTask(id){
    let tasks = readTasks()
    let newTasks = []
    var found = false
    
    for(let t of tasks){
        if(t.id == id){
            found = true
            continue
        }
        newTasks.push(t)
    }
    
    if(!found){
        console.log(`Task with ID ${id} not found`)
        return
    }
    writeTaks(newTasks)
    console.log(`Task with ID ${id} deleted successfully.`)
}

function markInProgress(id){
    const tasks = readTasks()
    const task = tasks.find((t) => t.id == id)
    if(!task){
        return console.log(`Task with ID ${id} not found`)
    }

    task.status = "in-progress"
    task.updateAt = new Date().toISOString()
    writeTaks(tasks)
    console.log(`Task ${id} marked as in-progress.`)
}

function markDone(id){
    const tasks = readTasks()
    const task = tasks.find((t) => t.id == id)
    if(!task){
        return console.log(`Task with ID ${id} not found`)
    }

    task.status = "done"
    task.updateAt = new Date().toISOString()
    writeTaks(tasks)
    console.log(`Task ${id} marked as done.`)
}

function listTask(filterStatus = null){
    const tasks = readTasks()
    if(tasks.length === 0){
        console.log("No tasks found.")
        return
    }
    for(let t of tasks){
        if(filterStatus && t.status != filterStatus) continue
        console.log(
            `ID: ${t.id}, Description: ${t.description}
            Status: ${t.status}, Created At: ${t.createdAt}, 
            Updated At: ${t.updatedAt}`
        )
    }
}

module.exports = {
    addTask,
    updateTask,
    deleteTask,
    markDone,
    markInProgress,
    listTask
}