/*
 * @Description: 路由结果封装
 * @Author: Bert
 * @Date: 2022-01-15 01:43:48
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-22 15:32:56
 */

/**
 * @description: 封装返回结果
 * @param {string} code
 * @param {string} msg
 * @param {object} data
 * @return {*}
 */
function Result ({code = '', msg = '', data = {}}){
    this.code = code;
    this.msg = msg;
    this.data = data;
}

module.exports = {
    Result
}