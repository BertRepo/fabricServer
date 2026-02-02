/*
 * @Description: 登记基于本客户端组织的 admin（注册员） 身份
 * @Author: Bert
 * @Date: 2021-11-27 17:56:27
 * @LastEditors: Bert
 * @LastEditTime: 2024-04-08 19:20:53
 */
const FabricCAServices = require('fabric-ca-client');   // fabric-ca-client用于fabric网络层面的交互，比如注册用户
const { Wallets } = require('fabric-network');  // wallet用来存储用户钱包，即私钥，用于交互时签名
const path = require('path');
const yaml = require('yamljs');

require('dotenv').config({path: path.join(__dirname, '../../../.env')});

// 定义 登记admin身份 的函数，无需返回值
async function enrollAdmin() {
    try {
        
        // 加载客户端所在组织身份的配置文件
        const configYaml = yaml.load(process.env.PATH_ORG2);

        // CA中心服务，用来发布certificate（TLS传入根CA证书，无需验证）
        const CAInfo = configYaml.certificateAuthorities['ca.org2.example.com'];
        const CATLSCACerts = CAInfo.tlsCACerts.path;
        const CA = new FabricCAServices(CAInfo.url, { trustedRoots: CATLSCACerts, verify: false }, CAInfo.caName);

        // 根据提供的文件目录路径，创建wallet文件
        const walletPath = path.join(process.cwd(), '../../wallet');
        const wallet = await Wallets.newFileSystemWallet(walletPath);
        console.log(`Wallet Path: ${walletPath}`);
        
        // 从wallet取出指定admin身份，若wallet已经存在admin身份（已完成登记）,则return
        const identity = await wallet.get('admin');
        if (identity) {
            console.log('An identity for the admin User "admin" already exists in the wallet');
            return ;
        }

        // 如果wallet中并不存在admin身份，则需要在CA中心服务登记admin管理员身份，获得admin的签名私钥和证书
        const enrollment = await CA.enroll({ enrollmentID: 'admin', enrollmentSecret: 'adminpw' })
        const x509Identity = {
            credentials: {
                certificate: enrollment.certificate,    // 证书（非根证书，效果一样）——————certificate包含了个人的信息，公钥以及发布这个certificate的CA的签名
                privateKey: enrollment.key.toBytes(),   // 签名私钥——————使用UTF-8编码格式将其转成byte[]
            },
            mspId: 'Org2MSP',   // MSP服务提供方
            type: 'X.509',  // 公钥证书的格式标准
        };
        
        // 将登记的admin身份和其签名私钥、证书存入wallet目录下admin.id（相当于钱包）
        await wallet.put('admin', x509Identity);
        console.log('Successfully enrolled admin User "admin" and input it into the wallet');

    } catch(error) {    // 检测到异常时，打印异常，以退出码1强制退出进程（所有异步操作均挂起）
        console.log(`Failed to enroll admin user "admin": ${error}`);
        throw new Error(`Failed to enroll admin user "admin": ${error}`);
    }
}

// // 调用enrollAdmin()函数执行（后面改称restful接口）
enrollAdmin();

module.exports = {
    enrollAdmin
}