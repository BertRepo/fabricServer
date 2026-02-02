/*
 * @Description: 
 * @Author: Bert
 * @Date: 2022-03-09 21:12:48
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-09 21:37:56
 */

'use strict';

const fs = require('fs');
const path = require('path');


/**
 * @description: 加载配置文件
 * @param {*}
 * @return {*}
 */
function buildCCPOrgan(){

    // 配置文件的路径
    // TODO: 文件路径还没写
    const ccpPath = path.reslove();

    // 文件路径是否存在
    const fileExists = fs.existsSync(ccpPath);
    if (!fileExists) {
            throw new Error(`no sunch file or directory: ${ccpPath}`);
    }

    // 存在就读文件
    const contents = fs.readFileSync(ccpPath, 'utf8');

    // 转成对象格式
    const ccp = JSON.parse(contents);
    console.log(`Loaded the network configuration located at ${ccpPath}`);

    return ccp;
}

/**
 * @description: 根据配置文件创建一个可用的ca客户端
 * @param {*} FabricCAServices
 * @param {*} ccp
 * @param {*} caHostName
 * @return {*}
 */
function buildCaClient(FabricCAServices, ccp, caHostName){

    const caInfo = ccp.certificateAuthorities[caHostName];

    const CATLSCACerts = CAInfo.tlsCACerts.pem;

    const caClient = new FabricCAServices(caInfo.url, { trustedRoots: CATLSCACerts, verify: false }, caInfo.caName);

    console.log(`Built a ca client named ${caInfo.caName}`);

    return caClient;

}


module.exports = {
    buildCCPOrgan,
    buildCaClient
}