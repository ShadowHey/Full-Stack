import express from "express";
const app = express();
import { connectDB } from './lib/db.js';
import { TodoParser, todoIdValidator } from './types.js';
import Todo from './models/todo.model.js'
app.use(express.json());

app.post("/addtodo", async function (req, res) {
    const createPayload = req.body;
    const parsedPayload = TodoParser.safeParse(createPayload);

    if (!parsedPayload.success) {
        return res.status(501).json({
            msg: "Not a valid response! Retry"
        })
    }
    const title = req.body.title;
    const description = req.body.description;
    const newTodo = await Todo.create({
        title: title,
        description: description,
        completed: false
    })
    res.json({
        msg: "Todo created successfully",
        todo: newTodo
    });

})

app.get("/showtodos", async function (req, res) {
    const allTodos = await Todo.find({});
    res.json({
        allTodos
    })

})

app.put("/completed/:id", async function (req, res) {
    const createId = req.params.id;
    const parseId = todoIdValidator.safeParse({id:createId});
    const id = req.params.id;
    if (!parseId.success) {
        return res.status(501).json({
            msg: "Not a valid response! Retry"
        })

    }
    const UpdatedTodo = await Todo.findByIdAndUpdate(
        id,
        { completed: true },
        { new: true }
    )
    res.json({
        msg: "Updated sucessfully! Todo completed",
        UpdatedTodo: UpdatedTodo
    })



})
app.listen(5000, () => {
    console.log(`Server listening on port 5000`);
    connectDB();
})