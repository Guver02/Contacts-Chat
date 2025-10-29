const {Sequelize ,DataTypes, Model} = require('sequelize')
const {USERS_TABLE} = require('./users.model')

const MESSAGES_TABLE = 'messages'

const messageSchema = {
    id: {
        allowNull: false,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
    senderid: {
        allowNull: false,
        type: DataTypes.UUID,

        references: {
            model: USERS_TABLE, 
            key: 'id'
          },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    },
    receiverid: {
        allowNull: false,
        type: DataTypes.UUID,

        references: {
            model: USERS_TABLE, 
            key: 'id'
          },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
     },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.NOW,
        allowNull: false,
    },
  }

class Messages extends Model{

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
            modelName: MESSAGES_TABLE
        }
    }
} 

module.exports = {MESSAGES_TABLE, Messages, messageSchema}