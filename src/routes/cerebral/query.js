/*
 * @Description: 查询在链上的指定样本ID的样本数据、查询链上的所有数据（或一定范围内的）
 * @Author: Bert
 * @Date: 2021-11-27 17:56:27
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-10 16:49:11
 */

"use strict"
 // 加载连接区块链网络的模块
 const fabric = require('../../utils/connect/fabricNetcon');
// 加载CouchDB查询模块
const couchdb = require('../../utils/connect/couchDBcon');

const channelName = 'mychannel';
const contractName = 'cerebral';
const couchDBName = 'mychannel_cerebral';
const docType = 'cerebrovascular';

/**
 * 定义查询指定样本id的数据
 * @param {*} userId 用户ID
 * @param {*} rowId 样本ID
 * @returns 
 */
async function queryData(userId, rowId) {
    try {
       
        // 加载用户池和指定用户的身份，连接通道
        const [gateway, network] = await fabric.fabricConnect(userId, channelName);

        // 在网络（通道）里获取智能合约
        const contract = network.getContract(contractName);

        // 调用智能合约cerebral查询指定样本ID的数据
        const result = await contract.evaluateTransaction('queryCerebral', rowId);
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
 * @description: 查询指定样本id范围的数据
 * @param {*} userId
 * @param {*} startId 
 * @param {*} endId 若为空，则查看全部范围的样本数据
 * @return {*}
 */
async function queryAllData(userId, startId, endId) {
    try {

        // // 加载用户池和指定用户的身份
        // const [wallet, identity] = await fabric.getIdentity(userId);     

        // // 连接通道
        // const [gateway, network] = await fabric.linkChannel(wallet, identity, channelName);

        const [gateway, network] = await fabric.fabricConnect(userId, channelName);

        // 在网络（通道）里获取智能合约
        const contract = await network.getContract(contractName);

        // 判断指定的样本ID范围是否为空，若为空，表示查看全部范围
        // TODO: 没有考虑数据库空的情况；判断语句多了
        if (!startId || startId.length === 0){
            startId = 'Cerebrovascular_0';
        };

        if (!endId || endId.length === 0){} {
            const cerebralNum = await couchdb.getRowNum(couchDBName, docType);
            endId = "Cerebrovascular_" + cerebralNum;
        };

        // 考虑数据库为空的情况
        if (startId > endId){
            console.log(`Database is none`);
            return;
        }

        // if (!startId || !endId){
        //     startId = "Cerebrovascular_0";
        //     const connection = mysql.connDB('cerebral_bc');
        //     const cerebralnum = await connection.query('select rows_count from cerebral_rows_count where id = 1', function(err, rs){
        //         if (err){
        //             console.log(err);
        //             return;
        //         }
        //         return rs[0].rows_count;
        //     })
        //     mysql.closeDB(connection);
        //     endId = "Cerebrovascular_" + cerebralnum;
        // }

        const result = await contract.evaluateTransaction('queryAllCerebrals', startId, endId);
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
 * @description: 根据样本ID溯源（查询历史状态）
 * @param {*} userId 用户名称
 * @param {*} rowId 样本ID
 * @return {*}
 */
async function queryHistory(userId, rowId) {
    try {
        // 加载用户池和指定用户的身份，连接通道
        const [gateway, network] = await fabric.fabricConnect(userId, channelName);

        // 在网络（通道）里获取智能合约
        const contract = network.getContract(contractName);

        // 查询数据历史记录
        const result = await contract.evaluateTransaction('queryCerebralHistory',rowId);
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
 * @description: 根据富查询条件查询样本库
 * @param {*} userId 用户
 * @param {*} queryObj 富查询条件（key/value组成的对象形式）
 * @return {*}
 */
async function queryRich(userId, queryObj) {
    try {
        // 加载用户池和指定用户的身份，连接通道
        const [gateway, network] = await fabric.fabricConnect(userId, channelName);

        // 在网络（通道）里获取智能合约
        const contract = network.getContract(contractName);

        // 调用智能合约cerebral的queryCerebralRich函数实现富查询（筛选）

        const result = await contract.evaluateTransaction('queryCerebralRich',queryObj);
        console.log(`Transaction has been evaluated, result is: ${result.toString()}`);

        await gateway.disconnect();

        return JSON.parse(result);

    } catch(error) {    // 捕捉异常
        console.error(`Failed to evaluate transaction: ${error}`);
        throw new Error(`Failed to evaluate transaction: ${error}`);
    }
}


module.exports = {
    queryData,
    queryAllData,
    queryHistory,
    queryRich
}