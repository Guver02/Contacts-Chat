const {Sequelize ,DataTypes, Model} = require('sequelize')
const {USERS_TABLE} = require('./users.model')

const CONTACTS_TABLE = 'contacts'

const contactSchema = {
    id: {
        allowNull: false,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
    userid: {
        allowNull: false,
        type: DataTypes.UUID,

        references: {
            model: USERS_TABLE, 
            key: 'id'
          },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    },
    contactid: {
 
        type: DataTypes.UUID,

        /*references: {
            model: USERS_TABLE, 
            key: 'id'
          },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'*/
    },
    contact: {
        type: DataTypes.STRING,
        allowNull: false,

      },
    number: {
        type: DataTypes.STRING,
        allowNull: false
     },
    email:{
        type: DataTypes.STRING,
        allowNull: true,
    },
    address:{
        type: DataTypes.STRING,
        allowNull: true,
    },
    note:{
        type: DataTypes.STRING,
        allowNull: true,
    },
    contact_image: {
        type: DataTypes.STRING(512),
        allowNull: true,             
    },
  }

class Contacts extends Model{

    static associate(models)
    {
        
        /*this.hasMany(models.todo,{
            foreignKey: 'userid',
            as: 'usertodo'
        })*/
    }

    static config(sequelize){
        return{
            sequelize,
            modelName: CONTACTS_TABLE
        }
    }
} 

module.exports = {CONTACTS_TABLE, Contacts, contactSchema}