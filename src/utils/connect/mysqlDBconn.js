/*
 * @Description: 连接用户指定的数据库
 * @Author: Bert
 * @Date: 2021-12-06 21:01:02
 * @LastEditors: Bert
 * @LastEditTime: 2021-12-21 19:56:57
 */


const mysql = require("mysql");
// 传参如果需要传参主机名称、账号和密码，应该需要crypto模块

/**
 * 连接数据库
 * @param {string} database
 */
function connDB(database) {
  //连接数据库
  const connection = mysql.createConnection({
    host: process.env.HOST,
    user: process.env.USER, //用户名
    password: process.env.PASSWORD, //密码
    database: database,
    port: process.env.PORT, //端口号
  });

  // 查看数据库连接是否成功
  connection.connect(function (err) {
    if (err) {
      console.log("---:" + err);
      throw err;
    }
    console.log("数据库连接succeed");
  });
  return connection;
}

/**
 * 关闭正在连接的数据库
 * @param {*} connection
 */
function closeDB(connection) {
  console.log(connection);
  //关闭数据库
  connection.end(function (err) {
    if (err) {
      console.log("---:" + err);
      throw err;
    }
    console.log("数据库关闭succeed");
  });
}


// 导出
module.exports = {
  connDB,
  closeDB,
};
