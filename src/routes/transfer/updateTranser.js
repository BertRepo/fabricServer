/*
 * @Description: 更改交易信息（初始信息的更改、交易状态的更改、返回交易评价）
 * @Author: Bert
 * @Date: 2022-02-11 16:48:20
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-09 22:12:34
 */

'use strict'
// 加载模块，运行时调用
const fabric = require('../../utils/connect/fabricNetcon');


/**
 * @description: 更改交易状态
 * @param {*} userId
 * @param {*} tradeNum
 * @param {string} tradeStatus
 * @return {*}
 */ 
async function updateTradeStatus(userId, tradeNum, tradeStatus) {
   try {
      
      // 加载用户池和指定用户的身份，连接通道
      const [gateway, network] = await fabric.fabricConnect(userId, 'mychannel');

      // 调用应用通道中的transfer链码
      const contract = network.getContract('transfer');

      // 查询样本ID是否存在；若不存在，则抛出异常
      const isExist = await contract.evaluateTransaction('queryExist', tradeNum);
      if (isExist.toString() == 'false'){
         throw new Error(`${tradeNum} dosen't exist`);
      }

      // 添加数据至链上（传参分别为：调用的函数名、交易id以及交易状态）
      await contract.submitTransaction('modifyTradeStatus', tradeNum, tradeStatus);
      console.log('Transaction has been submitted');

      // 关闭与fabric网络之间的连接
      await gateway.disconnect();

      return 0;

   } catch (error) {  // 捕捉异常
      throw new Error(`Failed to evaluate transaction: ${error}`);
   }
}


/**
 * @description: 修改共享链上指定交易Id的记录
 * @param {*} userId   用户ID
 * @param {*} tradeNum 交易ID
 * @param {*} tradeObj 需要修改或增加的属性构成的对象
 * @return {*}
 */
async function updateTradeItem(userId, tradeNum, tradeObj) {
   try {

      // 加载用户池和指定用户的身份，连接通道
      const [gateway, network] = await fabric.fabricConnect(userId, 'mychannel');

      // 调用应用通道中的transfer链码
      const contract = network.getContract('transfer');

      // 查询样本ID是否存在；若不存在，则抛出异常
      const isExist = (await contract.evaluateTransaction('queryExist', tradeNum)).toString();
      if (isExist == 'false'){
         throw new Error(`${tradeNum} dosen't exist`);
      }

      // 添加数据至链上（传参分别为：调用的函数名、样本id以及对应的数据）
      await contract.submitTransaction('updateTransferData', tradeNum, JSON.stringify(tradeObj));
      console.log('Transaction has been submitted');

      // 关闭与fabric网络之间的连接
      await gateway.disconnect();

      return 0;
      
   } catch (error) {  // 捕捉异常
      throw new Error(`Failed to evaluate transaction: ${error}`);
   }
}


/**
 * @description: 返回交易评价，同步至链上
 * @param {*} userId
 * @param {*} tradeNum
 * @param {string} tradeEvaluation
 * @return {*}
 */ 
async function updateTradeEvaluation(userId, tradeNum, tradeEvaluation) {
   try {

      // 加载用户池和指定用户的身份，连接通道
      const [gateway, network] = await fabric.fabricConnect(userId, 'mychannel');

      // 调用应用通道中的transfer链码
      const contract = network.getContract('transfer');

      // 查询样本ID是否存在；若不存在，则抛出异常
      const isExist = await contract.evaluateTransaction('queryExist', tradeNum);
      if (isExist.toString() == 'false'){
         throw new Error(`${tradeNum} dosen't exist`);
      }

      // 添加数据至链上（传参分别为：调用的函数名、样本id以及交易评价）
      await contract.submitTransaction('feedbackEvaluation', tradeNum, tradeEvaluation);
      console.log('Transaction has been submitted');

      // 关闭与fabric网络之间的连接
      await gateway.disconnect();

      return 0;
      
   } catch (error) {  // 捕捉异常
      throw new Error(`Failed to evaluate transaction: ${error}`);
   }
}


// 导出
module.exports = {
   updateTradeStatus,
   updateTradeItem,
   updateTradeEvaluation
}