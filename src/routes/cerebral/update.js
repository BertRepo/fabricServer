/*
 * @Description: 更改共享链上的数据
 * @Author: Bert
 * @Date: 2021-12-07 15:12:46
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-10 15:47:52
 */

'use strict'
// 加载连接区块链网络的模块
const fabric = require('../../utils/connect/fabricNetcon');

const channelName = 'mychannel';
const contractName = 'cerebral';

/**
 * @description: 修改链上指定样本Id的数据
 * @param {*} userId   用户ID
 * @param {*} cerebralNum 样本ID
 * @param {*} cerebralObj 需要修改或增加的属性构成的对象
 * @return {*}
 */
async function updateRow(userId, cerebralNum, cerebralObj) {
   try {

      // 加载用户池和指定用户的身份，连接通道
      const [gateway, network] = await fabric.fabricConnect(userId, channelName);

      // 调用应用通道中的cerebral链码
      const contract = network.getContract(contractName);

      // 查询样本ID是否存在
      const isExist = await contract.evaluateTransaction('queryExist', cerebralNum);
      if (isExist.toString() === 'false'){
         console.log(`${cerebralNum} dosen't exist`);
         throw new Error(`${cerebralNum} dosen't exist`);
      }

      // 添加数据至链上（传参分别为：调用的函数名、样本id以及对应的数据）
      await contract.submitTransaction('updateCereData', cerebralNum, JSON.stringify(cerebralObj));
      console.log(`Transaction about update ${cerebralNum} has been submitted`);

      // 关闭与fabric网络之间的连接
      await gateway.disconnect();

      return 0;

   } catch (error) {  // 捕捉异常
      console.log(`Failed to evaluate transaction: ${error}`);
      throw new Error(`Failed to evaluate transaction: ${error}`);
   }
}

// 导出
module.exports = {
   updateRow
}