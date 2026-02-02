/*
 * @Description: 
 * @Author: Bert
 * @Date: 2022-02-14 16:47:08
 * @LastEditors: Bert
 * @LastEditTime: 2022-02-26 17:07:13
 */
const insert = require('../createTransfer');
const remove = require('../deleteTransfer');
const query = require('../queryTransfer');
const update = require('../updateTranser');
const { Result } = require('../../../utils/http');
var express = require('express');
var router = express.Router();


router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});


// 创建单个交易（上传交易信息至共享链）
router.post('/createTradeItem',  async (req,res) => {
    const { userId, tradeObj } = req.body;
    await insert.createTrade(userId, tradeObj)
    .then((data) => {
        res.status(200).send({ code: 0, msg: 'add ok', data: null })
    }).catch((error) => {
        console.log(error)
        res.status(400).send({ code: -1, msg: error._message, data: null })
    })
})


// 删除交易信息
router.delete('/deleteTradeItem', async (req,res) => {
    const { userId, tradeNum } = req.body;
    await remove.deleteTrade(userId, tradeNum)
    .then((data) => {
        res.status(200).send({ code: 0, msg: 'add ok', data: null })
    }).catch((error) => {
        console.log(error)
        res.status(400).send({ code: -1, msg: error._message, data: null })
    })
})


// 查询单个交易信息
router.get('/getTradeItem', async (req,res) => {
    const { userId, tradeNum } = req.query;
    await query.queryTradeItem(userId, tradeNum).then(itemData=>{
        res.status(200);
        res.json(new Result({msg:'ok', data:itemData}));
    }).catch(err=>{res.status(400).send(err)});

});

// 查询指定范围或全部交易信息
router.get('/getTradeRange',async (req,res) => {
    const {userId, startId, endId} = req.query;
    await query.queryAllTrades(userId, startId, endId).then(allData=>{
        res.status(200);
        res.json(new Result({msg:'ok', data:allData}));
    }).catch(err=>{res.status(400).send(err)});

});

// 分页查询所有交易信息
router.get('/getTradePage',async (req,res) => {
    const {userId, startId, endId, pageSize, bookMark} = req.query;
    await query.queryTradePage(userId, startId, endId, pageSize, bookMark).then(dataPage=>{
        res.status(200);
        res.json(new Result({msg:'ok', data:dataPage}));
    }).catch(err=>{res.status(400).send(err)});

});

// 富查询所有交易信息
router.get('/getTradeFiter', async (req,res) => {
    const { userId, queryObj } = req.query;
    await query.queryTradeRich(userId, queryObj).then(fiterData=>{
        console.log(fiterData);
        res.status(200).json(new Result({data:fiterData}));
    }).catch(err=>{res.status(400).send(err)});
})


// 查询某交易ID对应的交易历史状态（溯源）
router.get('/getTradeHistory', async (req,res) => {
    const { userId, tradeNum } = req.query;
    await query.queryTradeHistory(userId, tradeNum).then(historyData=>{
        res.status(200).json(new Result({msg:'ok', data:historyData}));
    }).catch(err=>{res.status(400).send(err)});
})

// 更改交易状态
router.post('/updateTradeStatus', async (req,res) => {
    const { userId, tradeNum, tradeObj } = req.body;
    await update.updateTradeItem(userId, tradeNum, tradeObj)
    .then((data) => {
        res.status(200).send({ code: 0, msg: 'add ok', data: null })
    }).catch((error) => {
        console.log(error)
        res.status(400).send({ code: -1, msg: error._message, data: null })
    })
})

// 更改交易信息
router.post('/updateTradeData', async (req,res) => {
    const { userId, tradeNum, tradeObj } = req.body;
    await update.updateTradeItem(userId, tradeNum, tradeObj)
    .then((data) => {
        res.status(200).send({ code: 0, msg: 'add ok', data: null })
    }).catch((error) => {
        console.log(error)
        res.status(400).send({ code: -1, msg: error._message, data: null })
    })
})

// 返回需求方对交易数据的评价
router.post('/updateTradeEvaluation', async (req,res) => {
    const { userId, tradeNum, tradeEvaluation } = req.body;
    await update.updateTradeEvaluation(userId, tradeNum, tradeEvaluation)
    .then((data) => {
        res.status(200).send({ code: 0, msg: 'add ok', data: null })
    }).catch((error) => {
        console.log(error)
        res.status(400).send({ code: -1, msg: error._message, data: null })
    })
})


module.exports = router;