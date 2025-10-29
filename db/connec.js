const config = require('./../configuration/config')

const {Sequelize} = require ('sequelize');

//const setupModles= require('./models/index')
const setupModels = require('./models/index.js')

const sequelize = new Sequelize(
  config.dbName,
  config.dbUser, 
  config.dbPassword,
  {
    host: config.dbHost,
    dialect: 'mysql',
    logging: false,
    define: {
        freezeTableName: true,
        timestamps: false, 
      }
});

sequelize.authenticate().then( (e) =>{console.log('conectado con sequelize')}).catch(e=>{console.log(e)})

setupModels(sequelize);

//sequelize.sync()
//receiverid
//senderid

module.exports = sequelize;



/**
 * Users.create({
  user: 'John Doe',
  password: 'mypassword'
}).then(user => {
  console.log('El usuario se ha creado exitosamente:', user);
}).catch(err => {
  console.error('No se pudo crear el usuario:', err);
});
 */

/**
 * const {Contacts} = require('./models/contacts.model');
Contacts.create({
  contact: 'Billie',
  number: '78900367',
  userid: '27589e68-9991-4966-bd4c-8f4ac4b33fda'
}).then(user => {
  console.log('El usuario se ha creado exitosamente:', user);
}).catch(err => {
  console.error('No se pudo crear el usuario:', err);
});

 */

/**
 * const {Messages} = require('./models/message.model');
Messages.create({
  content: 'Nada en particular. ¿Quieres salir a caminar?',
  senderid: '6a683485-c973-4147-8b6c-c15e216d7aa4',
  receiverid: '27589e68-9991-4966-bd4c-8f4ac4b33fda'
}).then(user => {
  console.log('El usuario se ha creado exitosamente:', user);
}).catch(err => {
  console.error('No se pudo crear el usuario:', err);
});
 */