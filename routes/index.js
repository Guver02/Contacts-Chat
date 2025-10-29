//const routerInbox = require('./inbox.router')
//const routerDnotify = require('./dnotify.router')
const routerContacts = require('./contacts.router')
const routerMessages = require('./messages.router')
const routerAuth = require('./auth.router')
const express = require('express')
//const router = require('./auth.router')

function routerApi (app){
    const routerv1 = new express.Router()
    routerv1.use('/contacts',routerContacts)
    routerv1.use('/messages', routerMessages)
    routerv1.use('/auth',routerAuth)
    //routerv1.use('/dnotify',routerDnotify)


    app.use('/api/v1',routerv1)

}

module.exports = routerApi