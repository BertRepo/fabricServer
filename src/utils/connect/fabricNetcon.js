/*
 * @Description: 加载用户、连接通道
 * @Author: QinZheng
 * @Date: 2022-02-21 21:20:38
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-10 16:49:21
 */

const { Gateway, Wallets } = require('fabric-network'); // 网关模块
const FabricCAServices = require('fabric-ca-client');
const path = require('path');
const yaml = require('yamljs');
const dotenv = require('dotenv');

require('dotenv').config({path: path.join(__dirname, '../../../.env')});

/**
 * @description: 加载用户池和用户身份
 * @param {*} userId
 * @return {*}
 */
async function getIdentity(userId) {
    
    // 路径序列解析为绝对路径
    const walletPath = path.resolve(__dirname, '../../wallet');

    // 加载wallet目录文件
    const wallet = await Wallets.newFileSystemWallet(walletPath);

    // 从wallet目录中获取指定用户的身份信息
    const identity = await wallet.get(userId);
    if (!identity) {
        console.log(`An identity for the user ${userId} does not exist in the wallet`);
        throw new Error(`An identity for the user ${userId} does not exist in the wallet`);
    }
    return [wallet, identity];
}


/**
 * @description: 连接通道
 * @param {*} wallet 用户池
 * @param {*} identity 根据指定用户取到的用户身份
 * @param {*} channelName
 * @return {*} 
 */
async function linkChannel(wallet, identity, channelName) {

    // 定义所在组织身份的配置文件路径变量，然后加载配置文件
    // await dotenv.config({path: path.resolve(__dirname, '../../../.env')});
    // const configYaml = await yaml.load(process.env.PATH_ORG2);

    const configYaml = await yaml.load('/home/bert/bitserver/fabricServer/sdkConfig/org2_config.yaml');

    // 初始化一个网关
    const gateway = new Gateway();

    // 利用bert身份和身份验证信息
    await gateway.connect(configYaml, {wallet: wallet, identity, discovery: {enabled: false, asLocalhost: false}});

    // 通过网关连接网络中指定通道名称的通道
    const network = await gateway.getNetwork(channelName);

    return [gateway, network];
}


/**
 * @description: 连接fabric网络
 * @param {*} userId
 * @param {*} channelName
 * @return {*}
 */
async function fabricConnect(userId, channelName) {

    // 路径序列解析为绝对路径
    const walletPath = path.resolve(__dirname, '../../wallet');

    // const configYaml = yaml.load(process.env.PATH_ORG2);
    const configYaml = yaml.load('/home/bert/bitserver/fabricServer/sdkConfig/org2_config.yaml');

    // 加载wallet目录文件
    const wallet = await Wallets.newFileSystemWallet(walletPath);

    // 从wallet目录中获取指定用户的身份信息
    const identity = await wallet.get(userId);
    if (!identity) {
        console.log(`An identity for the user ${userId} does not exist in the wallet`);
        throw new Error(`An identity for the user ${userId} does not exist in the wallet`);
    }

    // // 定义所在组织身份的配置文件路径变量，然后加载配置文件
    // await dotenv.config({path: path.resolve(__dirname, '../../../.env')});

    // 初始化一个网关
    const gateway = new Gateway();

    // 利用bert身份和身份验证信息
    await gateway.connect(configYaml, { identity, wallet, discovery: { enabled: false, asLocalhost: false } });

    // 通过网关连接网络中指定通道名称的通道
    const network = await gateway.getNetwork(channelName);

    return [gateway, network];

}


module.exports = {
    linkChannel,
    getIdentity,
    fabricConnect
}