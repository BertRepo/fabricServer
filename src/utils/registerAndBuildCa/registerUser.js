/*
 * @Description: 注册并登记基于本客户端组织的 普通用户 身份（该身份可用于查询、交易）
 * @Author: Bert
 * @Date: 2021-11-27 17:56:27
 * @LastEditors: Bert
 * @LastEditTime: 2022-03-14 09:27:41
 */

// 加载模块，运行时调用
const { Wallets } = require('fabric-network');
const FabricCAServices = require('fabric-ca-client');
const fs = require('fs');
const path = require('path');
const yaml = require('yamljs');

require('dotenv').config({path: path.join(__dirname, '../../../.env')});

// 定义 注册、登记普通用户 的async函数
async function registerUser(userId) {
    try {
        // 加载客户端所在组织的配置文件
        const configYaml = yaml.load(process.env.PATH_ORG2);

        // 在配置文件中定位组织org2的CA中心服务的url
        const caURL = configYaml.certificateAuthorities['ca.org2.example.com'].url;
        const ca = new FabricCAServices(caURL);

        const walletPath = path.join(process.cwd(), '../../wallet');
        const wallet = await Wallets.newFileSystemWallet(walletPath);       
        console.log(`Wallet path: ${walletPath}`);

        const userIdentity = await wallet.get(userId);
        if (userIdentity) {
            console.log(`An identity for the user ${userId} already exists in the wallet`);
            throw new Error(`An identity for the user ${userId} already exists`);
        }

        // 获取管理员身份
        const adminIdentity = await wallet.get('admin');
        if (!adminIdentity) {
            console.log('An identity for the admin user "admin" does not exist in the wallet');
            console.log('Run the enrollAdmin.js application before retrying');
            throw new Error('An identity for the admin user "admin" does not exist');
        }

        const provider = wallet.getProviderRegistry().getProvider(adminIdentity.type);
        const adminUser = await provider.getUserContext(adminIdentity, 'admin');

        const secret = await ca.register({     
            enrollmentID: userId,
            affiliation: 'org2.department1',
            // enrollmentSecret: '123321',
            // attrs: [{
            //     name: 'role',
            //     value: 'member',
            //     ecert: true
            // },{
            //     name: 'client',
            //     value: 'admin',
            //     ecert: true
            // }]
        }, adminUser);
        const enrollment = await ca.enroll({
            enrollmentID: userId,
            enrollmentSecret: secret
        });
        const x509Identity = {
            credentials: {
                certificate: enrollment.certificate,
                privateKey: enrollment.key.toBytes(),
            },
            mspId: 'Org2MSP',
            type: 'X.509',
            // attributes: {
            //     name: 'adminUser',
            //     value: 'write',
            //     ecert: true
            // }
        };
        await wallet.put(userId, x509Identity);
        console.log(`Successfully registered and enrolled admin user ${userId} and imported it into the wallet`);
        return 0;   // 返回0，表示已经普通用户注册登记成功

    } catch(error) {    // 捕捉异常，有则抛出异常
        throw new Error(`Failed to register user: ${error}`);
    }
}

// // 执行主函数（后面改称restful接口，传参为用户名（锚节点的所在组织应该不用））
// registerUser('bert')

module.exports = {
    registerUser
}




/****************************************************************
'use strict';

const { FileSystemWallet, Gateway, X509WalletMixin } = require('fabric-network');
const path = require('path');

const ccpPath = path.resolve(__dirname, '..', '..', 'first-network', 'connection-org1.json');

async function main() {
    try {

        // Create a new file system based wallet for managing identities.
        const walletPath = path.join(process.cwd(), 'wallet');
        const wallet = new FileSystemWallet(walletPath);
        console.log(`Wallet path: ${walletPath}`);

	const user = process.argv[2];

        // Check to see if we've already enrolled the user.
        const userExists = await wallet.exists(user);
        if (userExists) {
            console.log('An identity for the user ' + user + ' already exists in the wallet');
            return;
        }

        // Check to see if we've already enrolled the admin user.
        const adminExists = await wallet.exists('admin');
        if (!adminExists) {
            console.log('An identity for the admin user "admin" does not exist in the wallet');
            console.log('Run the enrollAdmin.js application before retrying');
            return;
        }

        // Create a new gateway for connecting to our peer node.
        const gateway = new Gateway();
        await gateway.connect(ccpPath, { wallet, identity: 'admin', discovery: { enabled: true, asLocalhost: true } });

        // Get the CA client object from the gateway for interacting with the CA.
        const ca = gateway.getClient().getCertificateAuthority();
        const adminIdentity = gateway.getCurrentIdentity();

        // Register the user, enroll the user, and import the new identity into the wallet.
        const secret = await ca.register({ affiliation: 'org1.department1', enrollmentID: user, role: 'client' }, adminIdentity);
        console.log('Successfully registered user ' + user + ' and the secret is ' + secret );

    } catch (error) {
        console.error(`Failed to register user ${user}: ${error}`);
        process.exit(1);
    }
}

main();
**/