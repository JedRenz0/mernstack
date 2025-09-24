const express = require('express')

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

router.post('/',(req,res)=>{
    res.json({mssg: 'post a new hangout'})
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