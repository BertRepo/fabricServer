/*
 * @Description: 连接couchDB状态数据库等针对状态数据库的操作
 * @Author: Bert
 * @Date: 2022-02-22 12:28:47
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-10 14:58:21
 */

// 连接数据库（无账号与密码）
const nano = require('nano')('http://172.18.45.190:7984');


/**
 * @description: 
 * @param {string} dbName
 * @param {string} docType
 * @return {*}
 */
async function getRowNum (dbName, docType){

    // 使用mychannel通道上的cerebral链码所对应的数据库
    const connDB = nano.db.use(dbName);

    // 查询条件
    const queryObj = {
        selector: {
            docType: { "$eq": docType}    // 过滤掉初始化的数据和其他无关数据
        },
        fields: [ "_id" ],
        skip: 0
    };

    // TODO: 针对样本ID的索引未建立，后面有必要时需要添加索引，暂时未添加索引（可手动添加）
    // 查询cerebral链码对应的摘要数据的样本ID
    const rowNumTemp = (await connDB.find(queryObj)).docs;

    // 返回总的记录数
    const rowNum = rowNumTemp.length;

    // TODO: 存在问题就是CouchDB存在被本地客户端用户更改的可能
    
    // // 返回流
    // connDB.findAsStream(queryObj).on('error', (e) => console.error('error', e)).pipe(process.stdout);
    console.log(`Query data: ${rowNum}`);

    return rowNum;

}




// TODO: 查询条件的构造，结合前端筛选来做吧
function createQueryObj() {
    
}


module.exports = {
    getRowNum
};