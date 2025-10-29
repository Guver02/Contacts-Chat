const { Sequelize, DataTypes, Model } = require('sequelize')

const USERS_TABLE = 'users'

const userSchema = {
    id: {
        allowNull: false,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    user: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    profile_image: {
        type: DataTypes.STRING(512),
        allowNull: true,             
    },

}

class Users extends Model {

    static associate(models) {

        this.hasMany(models.contacts, {
            foreignKey: 'userid',
            as: 'myContacts'
        })
    }

    static config(sequelize) {
        return {
            sequelize,
            modelName: USERS_TABLE
        }
    }
}

module.exports = { USERS_TABLE, Users, userSchema }