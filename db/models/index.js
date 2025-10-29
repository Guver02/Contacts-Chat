//EXPORTACION DENUESTROS MODELOS
//const { Todoe, schemaTodoSeq } = require('./todoModel')
//const { Notify, schemaNotifySeq} = require('./notifyModel')
const {Contacts, contactSchema} = require('./contacts.model')
const {Messages, messageSchema} = require('./message.model')
const {Users, userSchema} = require('./users.model')
const {Sockets, socketSchema} = require('./sockets.model')
// INICIACION DE MODELOS PARA EXPORTAR
function setupModels(sequelize) {
    Contacts.init(contactSchema,Contacts.config(sequelize) )
    Messages.init(messageSchema,Messages.config(sequelize) )
    Users.init(userSchema,Users.config(sequelize) )
    Sockets.init(socketSchema,Sockets.config(sequelize) )

    Users.associate(sequelize.models)
    //Notify.associate(sequelize.models)

}


module.exports = setupModels