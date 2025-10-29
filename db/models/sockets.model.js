const {Sequelize ,DataTypes, Model} = require('sequelize')

const SOCKETS_TABLE = 'sockets'

const socketSchema = {
    id: {
        allowNull: false,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
    userid: {
        allowNull: false,
        type: DataTypes.UUID,
      },
    socketid: {
        type: DataTypes.STRING,
        allowNull: false
     },
  }

class Sockets extends Model{

    static associate(models)
    {

    }

    static config(sequelize){
        return{
            sequelize,
            modelName: SOCKETS_TABLE
        }
    }
} 

module.exports = {SOCKETS_TABLE, Sockets, socketSchema}