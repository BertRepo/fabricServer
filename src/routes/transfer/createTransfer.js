/*
 * @Description: 把某个交易初始信息上传至共享链上
 * @Author: Bert
 * @Date: 2022-02-07 12:56:17
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-09 22:11:57
 */

'use strict'
// 加载模块，运行时调用
const couchdb = require('../../utils/connect/couchDBcon');
const fabric = require('../../utils/connect/fabricNetcon');


/**
 * @description: 创建一个交易时，上传相关交易信息至共享链上
 * @param {*} userId 用户名称
 * @param {*} tradeObj 数据交易初始相关信息
 * @return {*}
 */ 
async function createTrade(userId, tradeObj) {
   try {  

      // 加载用户池和指定用户的身份，连接通道
      const [gateway, network] = await fabric.fabricConnect(userId, 'mychannel');

      // 调用应用通道中的cerebral链码
      const contract = network.getContract('transfer');

      const tradeNum = couchdb.getRowNum();
      // 查询样本ID是否存在
      let isExist;
      await contract.evaluateTransaction('queryExist', tradeNum).then(result=>{
         isExist = result.toString();
      });
      if (isExist == 'true'){
         throw new Error(`${tradeNum} already exist`);
      }

      // 添加数据至链上（传参分别为：调用的函数名、样本id以及对应的数据）
      await contract.submitTransaction('createTrade', tradeNum, JSON.stringify(tradeObj));
      console.log('Transaction has been submitted');

      // 关闭与fabric网络之间的连接
      await gateway.disconnect();
      return 0;
   } catch (error) {  // 捕捉异常
      throw new Error(`Failed to evaluate transaction: ${error}`);
   }
}

module.exports = {
   createTrade
}