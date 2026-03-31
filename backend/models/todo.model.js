import mongoose from "mongoose";
import { boolean } from "zod";

const todoSchema = new mongoose.Schema({
    id:String,
    title:String,
    description:String,
    completed:boolean,
});


const Todo = mongoose.model("todo" , todoSchema);

export default Todo;
