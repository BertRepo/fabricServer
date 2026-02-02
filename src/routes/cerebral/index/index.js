/*
 * @Description: 对共享链上摘要数据的CRUD
 * @Author: Bert
 * @Date: 2022-02-21 21:20:38
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-10 15:49:11
 */

const query = require('../query');
const insert = require('../insert');
const remove = require('../delete');
const update = require('../update');
const { Result } = require('../../../utils/http');
var express = require('express');
var router = express.Router();


// router.get('/', function(req, res, next) {
//   res.send('respond with a resource');
// });

// 查询全部数据的接口
router.get('/queryAll',async (req,res) => {
    const {userId, startId, endId} = req.query;
    await query.queryAllData(userId, startId, endId).then(allData=>{
        res.status(200).json(new Result({msg:'ok', data:allData}));
    }).catch(err=>{res.status(400).send(err)});

});


// 查询单个数据的接口
router.get('/query', async (req,res) => {
    const { userId, rowId } = req.query;
    query.queryData(userId, rowId).then(itemData=>{
        res.status(200).json(new Result({msg:'ok', data:itemData}));
    }).catch(err=>{res.status(400).send(err)});

});


// 查询样本ID所有的历史数据
router.get('/queryHistory', async (req,res) => {
    const { userId, rowId } = req.query;
    query.queryHistory(userId, rowId).then(historyData=>{
        res.status(200).json(new Result({msg:'ok', data:historyData}));
    }).catch(err=>{res.status(400).send(err)});
})


// 富查询
router.get('/queryFiter', async (req,res) => {
    const { userId, queryObj } = req.query;
    query.queryRich(userId, queryObj).then(fiterData=>{
        res.status(200).json(new Result({data:fiterData}));
    }).catch(err=>{res.status(400).send(err)});
})


// 上传单条数据
router.post('/insertRow',  async (req,res) => {
    const { userId, cerebralObj } = req.body;
    console.log(userId, cerebralObj);
    insert.insertRow(userId, cerebralObj).then((data) => {
        res.status(200).json(new Result({msg: 'add ok', data: data }))
    }).catch((error) => {
        console.log(error)
        res.status(400).json(new Result({msg: error._message, data: null }))
    })
})


// 批量上传数据
router.post('/insertBatch', async (req, res) => {
    const { userId, cerebralsObj } = req.body;
    insert.insertBatch(userId, cerebralsObj).then((data) => {
        res.status(200).json(new Result({msg: 'add ok', data: data }))
    }).catch((error) => {
        console.log(error)
        res.status(400).json(new Result({msg: error._message, data: null }))
    })
})


// 删除单条数据
router.delete('/deleteRow', async (req,res) => {
    const { userId, rowId } = req.body;
    remove.deleteData(userId, rowId).then((data) => {
        res.status(200).json(new Result({msg: 'delete ok', data: data }))
    }).catch((error) => {
        console.log(error)
        res.status(400).json(new Result({msg: error._message, data: null }))
    })
})


// 修改链上某条数据
router.post('/updateRow', async (req,res) => {
    console.log(req.body);
    console.log(req.params);
    const { userId, cerebralNum, cerebralObj } = req.body;
    console.log(typeof(cerebralObj));
    update.updateRow(userId, cerebralNum, cerebralObj).then((data) => {
        res.status(200).json(new Result({msg: 'update ok', data: data }))
    }).catch((error) => {
        console.log(error)
        res.status(400).json(new Result({msg: error._message, data: null }))
    })
})

module.exports = router;
