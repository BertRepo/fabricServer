const { Sequelize, sequelize} = require('../dbconn')
const md5 = require('md5-node')

const User = sequelize.define('user', {
    id: {
      type: Sequelize.STRING,
      allowNull: false,
      primaryKey: true,
    },
    username: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    password: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        set: function (val) {
            this.setDataValue('password', md5(val))
        }
    },
    avatar: {
        type: Sequelize.STRING,
        allowNull: false,
    }
}, {
    freezeTableName: true, // Model tableName will be the same as the model name
    timestamps: false,
    underscored: true
})

module.exports = {
    User
}

