/*
 * @Description: 根据交易Id删除共享链上的交易信息
 * @Author: Bert
 * @Date: 2022-02-09 16:48:33
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-09 22:12:09
 */

"use strict"
const path = require('path');
const fabric = require('../../utils/connect/fabricNetcon');

require('dotenv').config({path: path.join(__dirname, '../../.env')});

/**
 * @description: 根据样本Id删除链上的数据
 * @param {*} userId
 * @param {*} tradeNum
 * @return {*}
 */
async function deleteTrade(userId, tradeNum) {
    try {

        // 加载用户池和指定用户的身份，连接通道
        const [gateway, network] = await fabric.fabricConnect(userId, 'mychannel');
        
        // 在网络（通道）里获取智能合约
        const contract = network.getContract('transfer');

        // 调用智能合约transfer的deleteTrade函数删除样本id为tradeNum的数据
        await contract.submitTransaction('deleteTrade', tradeNum);

        // 关闭与fabric网络的连接
        await gateway.disconnect();
        return 0;

    } catch(error) {    // 捕捉异常
        console.error(`Failed to evaluate transaction: ${error}`);
        throw new Error(`Failed to evaluate transaction: ${error}`);
    }
}


// // 测试
// deleteTrade('Bert', '');

module.exports = {
    deleteTrade
}