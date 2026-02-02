/*
 * @Description: 根据样本Id删除链上的数据
 * @Author: Bert
 * @Date: 2021-12-21 19:47:22
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-10 16:49:13
 */

"use strict"
const fabric = require('../../utils/connect/fabricNetcon');

const channelName = 'mychannel';
const contractName = 'cerebral';

/**
 * @description: 根据样本Id删除链上的数据
 * @param {*} userId
 * @param {*} rowId
 * @return {*}
 */
async function deleteData(userId, rowId) {
    try {

        // 加载用户池和指定用户的身份，连接通道
        const [gateway, network] = await fabric.fabricConnect(userId, channelName);

        // 在网络（通道）里获取智能合约
        const contract = network.getContract(contractName);

        // 调用智能合约cerebral的deleteCerebral函数删除样本id为rowId的数据
        await contract.submitTransaction('deleteCerebral', rowId);

        // 关闭与fabric网络的连接
        await gateway.disconnect();
        console.log(`-----------------------------删除样本${rowId}成功-----------------------------------`);
        return 0;   // 成功返回0，以此标志删除成功

    } catch(error) {    // 捕捉异常
        console.error(`Failed to evaluate transaction: ${error}`);
        throw new Error(`Failed to evaluate transaction: ${error}`);
    }
}



module.exports = {
    deleteData
}
