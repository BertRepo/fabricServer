/*
 * @Description: 查询交易信息：查询单条、分页查询、查询某范围或全部、富查询交易信息、查询某条交易的历史状态
 * @Author: Bert
 * @Date: 2022-02-09 16:47:41
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-09 22:12:19
 */

"use strict"
// 加载连接通道的模块
const fabric = require('../../utils/connect/fabricNetcon');
const couchdb = require('../../utils/connect/couchDBcon');


/**
 * @description: 查询指定交易ID的交易信息
 * @param {String} userId
 * @param {*} tradeNum
 * @return {*}
 */
async function queryTradeItem(userId, tradeNum) {
    try {
        // 加载用户池和指定用户的身份
        const [wallet, identity]= await fabric.getIdentity(userId);     

        // 连接通道
        const [gateway, network] = await fabric.linkChannel(wallet, identity, 'mychannel');

        // 在网络（通道）里获取智能合约
        const contract = network.getContract('transfer');

        // 调用智能合约transfer的queryTrade函数查询指定交易id的数据
        const result = await contract.evaluateTransaction('queryTrade', tradeNum);
        console.log(`Transaction has been evaluated, result is: ${result.toString()}`);

        // 关闭与fabric网络的连接
        await gateway.disconnect();

        return JSON.parse(result);

    } catch(error) {    // 捕捉异常
        console.error(`Failed to evaluate transaction: ${error}`);
        throw new Error(`Failed to evaluate transaction: ${error}`);
    }
}


/**
 * @description: 查询所有交易信息并分页返回
 * @param {String} userId
 * @return {*}
 */
async function queryTradePage(userId, startId, endId, pageSize, bookMark) {
    try {
        // 加载用户池和指定用户的身份
        const [wallet, identity]= await fabric.getIdentity(userId);     

        // 连接通道
        const [gateway, network] = await fabric.linkChannel(wallet, identity, 'mychannel');

        // 在网络（通道）里获取智能合约
        const contract = network.getContract('transfer');

        // 调用智能合约transfer的queryTradesPage函数查询指定范围的交易信息并进行分页
        const result = await contract.evaluateTransaction('queryTradesPage', startId, endId, pageSize, bookMark);
        console.log(`Transaction has been evaluated, result is: ${result.toString()}`);

        // 关闭与fabric网络的连接
        await gateway.disconnect();

        return JSON.parse(result);

    } catch(Error) {
        console.error(`Failed to evaluate transaction: ${error}`);
        throw new Error(`Failed to evaluate transaction: ${error}`);
    }
}

/**
 * @description: 查询指定交易范围的交易信息
 * @param {String} userId
 * @param {*} startId 
 * @param {*} endId 若为空，则查看全部范围的交易信息
 * @return {*}
 */
async function queryAllTrades(userId, startId, endId) {
    try {
        // 加载用户池和指定用户的身份
        const [wallet, identity]= await fabric.getIdentity(userId);     

        // 连接通道
        const [gateway, network] = await fabric.linkChannel(wallet, identity, 'mychannel');

        // 在网络（通道）里获取智能合约
        const contract = network.getContract('transfer');
        
        // 判断指定的样本ID范围是否为空，若为空，表示查看全部范围
        // TODO: 状态数据库中样本ID的查询待完成
        if (!startId){
            startId = 'Transaction_0';
        }
        if (!endId) {
            const tradeNum = parseInt( await couchdb.getRowNum('mychannel_transfer', 'transaction')) - 1;
            endId = "Transaction_" + tradeNum;
        }
        // 考虑数据库为空的情况
        if (startId > endId){
            return;
        }
    
        const result = await contract.evaluateTransaction('queryAllTrades', startId, endId);
        console.log(`Transaction has been evaluated, result is: ${result.toString()}`);
        
        // 关闭与fabric网络的连接
        await gateway.disconnect();

        return JSON.parse(result);

    } catch(error) {    // 捕捉异常
        console.error(`Failed to evaluate transaction: ${error}`);
        throw new Error(`Failed to evaluate transaction: ${error}`);
    }
}


/**
 * @description: 根据交易信息ID溯源（查询其历史状态）
 * @param {String} userId 用户名称
 * @param {*} tradeNum 交易ID
 * @return {*}
 */
async function queryTradeHistory (userId, tradeNum){
    try {
        // 加载用户池和指定用户的身份
        const [wallet, identity]= await fabric.getIdentity(userId);     

        // 连接通道
        const [gateway, network] = await fabric.linkChannel(wallet, identity, 'mychannel');

        // 在网络（通道）里获取智能合约
        const contract = network.getContract('transfer');
    
        const result = await contract.evaluateTransaction('queryTradeHistory', tradeNum);
        console.log(`Transaction has been evaluated, result is: ${result.toString()}`);

        // 关闭与fabric网络的连接
        await gateway.disconnect();

        return JSON.parse(result);

    } catch(error) {    // 捕捉异常
        console.error(`Failed to evaluate transaction: ${error}`);
        throw new Error(`Failed to evaluate transaction: ${error}`);
    }
}
    

/**
 * @description: 根据富查询条件查询交易账本(富查询条件需要构建)
 * @param {String} userId 用户名称
 * @param {*} queryObj 富查询条件（key/value组成的对象形式）
 * @return {*}
 */
async function queryTradeRich (userId, queryObj){
    try {
        // 加载用户池和指定用户的身份，连接通道
        const [gateway, network] = await fabric.fabricConnect(userId, 'mychannel');

        // 在网络（通道）里获取智能合约
        const contract = network.getContract('transfer');

        // 调用智能合约transfer的queryTradeRich函数实现富查询（筛选）
        const result = await contract.evaluateTransaction('queryTradeRich',queryObj);
        console.log(`Transaction has been evaluated, result is: ${result.toString()}`);

        await gateway.disconnect();

        return JSON.parse(result);

    } catch(error) {    // 捕捉异常
        console.error(`Failed to evaluate transaction: ${error}`);
        throw new Error(`Failed to evaluate transaction: ${error}`);
    }
}


module.exports = {
    queryTradeItem,
    queryTradePage,
    queryAllTrades,
    queryTradeHistory,
    queryTradeRich
}