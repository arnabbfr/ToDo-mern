const express = require('express');
const router = express.Router();
const ToDo = require('../models/todo');

//GET all todos

router.get('/', async(req, res) => {
    try{
        const todos = await ToDo.find();
        res.json(todos);
    }catch(err){
        res.status(500).json({message: err.message});
    }
});

//POST a new todo

router.post('/', async(req, res) => {
    const todo = new ToDo({
        text: req.body.text
    });
    try{
        const newTodo = await todo.save();
        res.status(201).json(newTodo);
    }catch(err){
        res.status(400).json({message: err.message});
    }
});

//DELETE a todo

router.delete('/:id', async(req, res) => {
    try{
        await ToDo.findByIdAndDelete(req.params.id);
        res.json({message: "todo deleted"});
    }catch(err){
        res.status(500).json({message: err.message});
    }
});

module.exports = router;