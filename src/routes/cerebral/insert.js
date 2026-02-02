/*
 * @Description: 上传一个样本记录至链上、批量上传样本记录
 * @Author: Bert
 * @Date: 2021-11-27 17:56:27
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-10 15:06:20
 */

 'use strict'
 // 加载模块，运行时调用
 // 加载连接区块链网络的模块
 const fabric = require('../../utils/connect/fabricNetcon');
 const couchdb = require('../../utils/connect/couchDBcon');

 const channelName = 'mychannel';
 const contractName = 'cerebral';
 const couchDBName = 'mychannel_cerebral';
 const docType = 'cerebrovascular';

 /**
  * @description: 定义增加单个样本至链上的异步函数
  * @param {string} userId 用户名称
  * @param {object} cerebralObj 单个数据记录对象
  * @return {*}
  */ 
 async function insertRow(userId, cerebralObj) {    // TODO: 不指定样本ID，另外查询CouchDB，但这种方式有逻辑漏洞
     try {

        console.log(typeof(cerebralObj));

        // 加载用户池和指定用户的身份，连接通道
        const [gateway, network] = await fabric.fabricConnect(userId, channelName);
        
        // 调用应用通道中的cerebral链码
        const contract = await network.getContract(contractName);

        // TODO: 用这种查询有问题：多用户同时操作会乱套,后面优化
        const cerebralNum = await couchdb.getRowNum(couchDBName, docType);

        // 查询样本ID是否存在
        const isExist = await contract.evaluateTransaction('queryExist', cerebralNum);
        console.log(isExist.toString());
        if (isExist.toString() == 'true'){
           throw new Error(`${cerebralNum} already exist`);
        }

        // 添加数据至链上（传参分别为：调用的函数名、样本id以及对应的数据）
        await contract.submitTransaction('createCerebral', cerebralNum, JSON.stringify(cerebralObj));
        console.log(`Transaction ${cerebralNum} has been submitted`);

        // 关闭与fabric网络之间的连接
        await gateway.disconnect();

        return 0;

     } catch (error) {  // 捕捉异常
        console.log(`Failed to submit transaction: ${error}`)
        console.log(error.message);
        throw new Error(`Failed to submit transaction: ${error}`);
     }
 }
 
 /**
  * @description: 批量上传数据样本
  * @param {string} userId 该客户端指定的用户
  * @param {object} cerebralsObj 以对象为元素的数组（对象）
  * @return {*}
  */
 async function insertDataBatch(userId, cerebralsObj) {
    try {

        // 加载用户池和指定用户的身份，连接通道
        const [gateway, network] = await fabric.fabricConnect(userId, channelName);
        
        // 调用应用通道中的指定链码
        const contract = network.getContract(contractName);

        // // 连接mysql数据库获取样本ID
        // const connection = mysql.connDB('cerebral_bc');
        // const cerebralNum = connection.query('select rows_count from cerebral_rows_count where id = 1', function(err, rs){
        //     if (err){
        //         console.log(err.message);
        //         throw new Error(err.message);
        //     }
        //     return rs[0].rows_count;
        // });

        // 利用CouchDB数据库查询样本ID
        
        const cerebralNum = await couchdb.getRowNum(couchDBName, docType);
        for (let i in cerebralsObj){
            contract.submitTransaction('createCerebral', parseInt(cerebralNum) + parseInt(i), JSON.stringify(cerebralsObj[i]));
        }

        // 添加数据至链上（传参分别为：调用的函数名、样本id以及对应的数据）
        await contract.submitTransaction('createCereBat', cerebralNum, cerebralsObj);
        console.log('All transactions has been submitted');

        // 关闭与fabric网络之间的连接
        await gateway.disconnect();

        //     // 将mysql数据库中的关于该类型的记录条数进行更新
        //     let allRow = cerebralNum + cerebralsObj;
        //     const insert_sql = `update cerebral_rows_count set rows_count = '${allRow}`;
        //     connection.query(insert_sql, function(err, rs){
        //        if (err){
        //            console.log(err.message);
        //            throw new Error(err.message);
        //        }
        //        console.info('Update cerebral_rows_count success');
        //    });
        //    mysql.closeDB(connection);
        
        return 0;

    } catch(error) {    // 捕捉异常
        console.error(`Failed to submit transaction: ${error}`);
        throw new Error(`Failed to submit transaction: ${error}`);
    }
}

// 导出
module.exports = {
    insertRow,
    insertDataBatch
 }
