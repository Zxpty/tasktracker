const {
  addTask,
  updateTask,
  deleteTask,
  markInProgress,
  markDone,
  listTask,
} = require("./task")

const args = process.argv.slice(2)
const command = args[0]

if(command === "add"){
    const description = args.slice(1).join(" ")
    addTask(description)
}else if(command === "update"){
    if(args.length < 3){
        console.length("For update it's needed ID and description")
        return
    }
    const id = parseInt(args[1], 10)
    if(isNaN(id)){
        console.log("Error: The ID is not valid")
        return
    }
    const description = args.slice(2).join(" ")
    updateTask(id, description)
}else if(command === "delete"){
    if(args.length < 2){
        console.log("The id was not found")
        return
    }
    const id = parseInt(args[1], 10)
    if(isNaN(id)){
        console.log("Error: The ID is not valid")
        return
    }
    deleteTask(id)
}else if(command === "mark-in-progress"){
    if(args.length < 2){
        console.log("The id was not found")
        return
    }
    const id = parseInt(args[1], 10)
    if(isNaN(id)){
        console.log("Error: The ID is not valid")
        return
    }
    markInProgress(id)
}else if(command === "mark-done"){
    if(args.length < 2){
        console.log("The id was not found")
        return
    }
    const id = parseInt(args[1], 10)
    if(isNaN(id)){
        console.log("Error: The ID is not valid")
        return
    }
    markDone(id)
}else if(command == "list"){
    const statusFilter = args[1]
    listTask(statusFilter)
}else{
    console.log("Command is invalid, please use one of the valid commands: add, update, delete, mark-in-progress, mark-done, list")
}