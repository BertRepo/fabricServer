const { Sequelize, sequelize} = require('../dbconn')

const Hospital = sequelize.define('hospital', {
    id: {
      type: Sequelize.STRING,
      allowNull: false,
      primaryKey: true,
    },
    hospital: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    logo: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    intriduction: {
        type: Sequelize.STRING,
        allowNull: false,
    }
}, {
    freezeTableName: true, // Model tableName will be the same as the model name
    timestamps: false,
    underscored: true
})

module.exports = {
    Hospital
}

