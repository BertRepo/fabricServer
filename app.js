const express = require('express');
const path = require('path');
const dbconn = require('./src/database/dbconn');
const logger = require('morgan');
const router = require('./src/routes/main');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

//设置跨域访问
app.all("*", function(req,res,next){
    //设置允许跨域的域名，*允许任意域名跨域
    res.header("Access-Control-Allow-Origin","*");
    res.header("Access-Control-Allow-Headers", "Content-Type,Content-Length, Authorization, Accept,X-Requested-With");
    res.header("Access-Control-Allow-Methods","DELETE,PUT,POST,GET,OPTIONS");
    res.header("Content-Type", "application/json;charset=utf-8");
    if (req.method.toLowerCase() == 'options')
        res.send(200);  //让options尝试请求快速结束
    else
        next();
});

//注册日志文件
app.use(logger('combined'));

//解析url编码数据
app.use(bodyParser.urlencoded({extended: true}));

// 解析json数据
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());

//调用路由
router(app);


module.exports = app;
