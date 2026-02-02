const Sequelize = require('sequelize');
const path = require('path');
require('dotenv').config({path: path.join(__dirname, '../../.env')});

const conf = {
    host: '172.18.45.190',
    dialect: 'mysql',
    port: '3306'
};

const sequelize = new Sequelize('bitblock', 'root', '123456', conf);

//测试实例
sequelize
    .authenticate()
    .then( () => {
        console.log('数据库连接成功!');
    })
    .catch( err => {
        console.log('连接失败' + '错误信息:' + err)
    });

module.exports = {
    Sequelize,
    sequelize
};