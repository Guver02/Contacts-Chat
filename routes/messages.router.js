const express = require('express');
const { Op } = require('sequelize');
const router = new express.Router()
const {models} = require('./../db/connec')
const sequelize = require('./../db/connec');


router.post('/get-messages',async (req,res) =>{
    const {senderId, receiverId} = req.body
    console.log(req.body)

    const data = await models.messages.findAll({
        where: {
            [Op.or]: [
                { senderid: { [Op.eq]: senderId} },
                { senderid: {[Op.eq]: receiverId} }
            ]
        },
        order: [['createdAt', 'ASC']]
    })
    
    res.json(data)
})

router.post('/create/:userId',async (req,res) =>{
    const {userId} = req.params
    const {senderid, receiverid, content} = req.body
    console.log(req.body)

    const data = await models.messages.create({
        ...req.body,

    })
    
    res.json(data)
})

router.get('/get-all/:userId',async (req,res) =>{
    const {userId} = req.params
    

    const data = await models.messages.findAll({
        where: {
            [Op.or]: [
                { senderid: { [Op.eq]: userId} },
                { receiverid: {[Op.eq]: userId} }
            ]
        },
        order: [['createdAt', 'ASC']]
    })
    
    res.json(data)
})

module.exports = router 