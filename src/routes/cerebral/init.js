/*
 * @Description: 初始化链上的样本数据库
 * @Author: Bert
 * @Date: 2021-12-07 16:30:20
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-09 22:11:09
 */

'use strict'
// 加载模块，运行时调用
const fabric = require('../../utils/connect/fabricNetcon');

/**
 * @description: 初始化链上样本数据库
 * @param {*}
 * @return {*}
 */
async function initCere() {
    try {
        
        // 加载用户池和指定用户的身份，连接通道
        const [gateway, network] = await fabric.fabricConnect(userId, 'mychannel');

        // 调用应用通道中的fabcar链码
        const contract = network.getContract('cerebral');

        // 添加数据至链上（传参分别为：调用的函数名、样本id以及car对应的数据）
        await contract.submitTransaction('initLedger');
        console.log('Ledger has been inited');

        // 关闭与fabric网络之间的连接
        await gateway.disconnect();

        return 0;    // 返回0来显示操作成功

    } catch(error) {    // 捕捉异常
        console.error(`Failed to init ledger: ${error}`);
        throw new Error(`Failed to init ledger: ${error}`);
    }
}
 
//  // 调用执行insertData()函数
//  initCere()
 
 // 封装成restful接口，传参:用户名、组织名称、需要传入的数据（这边会有大的改动）
 
// 导出
 exports.module = {
     initCere
 }