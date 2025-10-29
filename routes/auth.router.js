const express = require('express')
const router = new express.Router()
const {models} = require('./../db/connec')
const sequelize = require('./../db/connec');
const {sign: jwtSign} = require("jsonwebtoken")
const {privateKey} = require("../configuration/config")

router.post('/login',async (req,res) =>{
    const {user, password} = req.body

    const userData = await models.users.findOne({
        where:{
            user: user, 
            password: password
        }
    })

    const plainUser = userData.get({plain: true})
    delete plainUser.password

    const token = jwtSign(plainUser, privateKey);
    console.log(plainUser)

    if (userData){
        res.status(200).json({...plainUser, token: token})
    }else{
        res.status(400)
    }
    
})
router.get('/my-user/:id',async (req,res) =>{
    const {id} = req.params
    console.log(id)
    const userData = await models.users.findByPk(id)

    const plainUser = userData.get({plain: true})
    delete plainUser.password

    if (userData){
        res.status(200).json({...plainUser})
    }else{
        res.status(400)
    }
    
})
module.exports = router 