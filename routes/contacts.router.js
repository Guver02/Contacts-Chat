const express = require('express')
const router = new express.Router()
const {models} = require('./../db/connec')
const sequelize = require('./../db/connec');


router.get('/my-contacts/:userId',async (req,res) =>{
    const {userId} = req.params

    const data = await models.contacts.findAll({
        where: {
            userid: userId
        }
    })
    
    res.json(data)
})
router.post('/create/:userId',async (req,res) =>{
    const {userId} = req.params
    const {number} = req.body

    const user = await models.users.findOne({
        where:{
            phone: number
        }
    })

    if (user){
        const newContact = await models.contacts.create({
                userid: userId,
                contact_image: user.contact_id,
                ...req.body,
                contactid: user.id
            })
        res.json(newContact)
    }else{
        const newContact = await models.contacts.create({
            userid: userId,
            ...req.body,
            contactid: null
        })
        res.json(newContact)
    }

    
})
module.exports = router 