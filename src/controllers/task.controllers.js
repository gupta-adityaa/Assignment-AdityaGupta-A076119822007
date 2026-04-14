const { all } = require("../app.js");
let task = require("../data/task.store.js");

let currId = 1;

async function createTask(req, res) {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      message: "Title or description is not present",
    });
  }

  let id = currId;
  currId++;

  let createdAt = new Date().toISOString();

  const tasks = {
    id: id,
    title: title,
    description: description,
    status: "pending",
    createdAt: createdAt,
  };

  task.push(tasks);

  res.status(201).json({
    message: "Task created successfully",
    task,
  });
}

async function getTask(req, res) {

    let allTask = [...task];

    const {status, sort} = req.query

    if(status){
        allTask = allTask.filter(t => t.status === status)
    }

    if(sort === 'createdAt'){
        allTask = allTask.sort((a,b)=>{
            return new Date(a.createdAt) - new Date(b.createdAt)
        })
    }

    res.status(200).json({
        message: "Task fetched successfully",
        allTask,
    });
}

async function getTaskById(req, res) {
  const idx = Number(req.params.id);

  const foundTask = task.find((t) => t.id === idx);

  if (!foundTask) {
    return res.status(404).json({
      message: "No task found",
    });
  }

  res.status(200).json({
    message: "Task found successfully",
    foundTask,
  });
}

async function updateTask(req, res) {
  const { title, description } = req.body;
  const idx = Number(req.params.id);

  if (!title && !description) {
    return res.status(400).json({
      message: "Atleast one field is required to update.",
    });
  }

  const foundTask = task.find((t) => t.id === idx);

  if (!foundTask) {
    return res.status(404).json({
      message: "No task found",
    });
  }

  if (title) {
    foundTask.title = title;
  }

  if (description) {
    foundTask.description = description;
  }

  res.status(200).json({
    message: "Content updated successfully",
    foundTask: foundTask,
    task: task,
  });
}

async function markTask(req, res) {
  const idx = Number(req.params.id);

  const foundTask = task.find((t) => t.id === idx);

  if (!foundTask) {
    return res.status(404).json({
      message: "No task found",
    });
  }

  if (foundTask.status != "done") {
    foundTask.status = "done";
  }

  res.status(200).json({
    message: "Marked as done successfully",
    foundTask,
  });
}

async function deleteTask(req, res) {
  const idx = Number(req.params.id);

  const foundTask = task.find((t) => t.id === idx);

  if (!foundTask) {
    return res.status(404).json({
      message: "No task found",
    });
  }

  task = task.filter((t) => t.id !== idx);

  res.status(204).send();
}

module.exports = {
  createTask,
  getTask,
  getTaskById,
  updateTask,
  markTask,
  deleteTask,
};
