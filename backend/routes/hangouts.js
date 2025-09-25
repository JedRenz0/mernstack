const express = require('express')
const Hangout = require('../models/HangoutModels')

const router = express.Router()

//get all hangouts
router.get('/', (req,res) =>{
    res.json({mssg: 'Get all hangouts'})

})

//get single hangout
router.get('/:id', (req,re)=>{
    res.json({mssg: 'Get a single hangout'})
})

//}ost a new hangout

router.post('/', async (req,res)=>{
    const{title,description,load} = req.body
    
    try {
        const hangout = await  Hangout.create({title,description,load})
        res.status(200).json(hangout)
    } catch (error) {
        res.status(400).json({error: error.message})
    }
})

//Delete a  hangout

router.delete('/:id',(req,res)=>{
    res.json({mssg: 'delete a hangout'})
})

//Delete a  hangout

router.patch('/:id',(req,res)=>{
    res.json({mssg: 'update a hangout'})
})

module.exports = router