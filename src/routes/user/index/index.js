const express = require('express');
const path = require('path');
const router = express.Router();
const { User } = require('../../../database/modules/user');
const jwt = require('jsonwebtoken');
const md5 = require('md5-node');
const multer = require('multer');
const fs = require('fs');

let pathAvatar = path.join(__dirname, '../../../public/upload');
const upload = multer({
    // 上传文件存放路径
    dest: pathAvatar
});



require('dotenv').config({path: path.join(__dirname, '../../../../.env')});
let secret = process.env.SECRET;



router.get('/index', async (req, res) => {
    await User.findAll().then(docs => {
        res.send(docs);
    })
})

/**
 * 上传用户头像或者修改用户头像
 */
router.post('/avatar', upload.single('avatar'), async (req, res) => {
    let {username} = req.body;

    const user = await User.findOne({
        where: {
            username: username
        }
    })
    if (!user) {
        return res.status(422).send({
            type: 'error',
            message: '用户不存在，请注册'
        })
    } else {
        try {
            
            let file  = req.file;
            fs.renameSync(`${pathAvatar}/${file.filename}`, `${pathAvatar}/${file.originalname}`);

            await user.update({
                avatar: file.originalname

            }, {
                where: {
                    username: username
                }
            })
            res.status(200).send('avatar upload success') 
        } catch(error) {
            res.status(400).send('avatar upload failed')                                                                                                                                             
        }
    }

})

/**
 * 获取用户头像
 */
router.get('/avatar/:username', async (req, res) => {

    const user = await User.findOne({
        where: {
            username: req.params.username
        }
    })
    if (!user) {
        return res.status(422).send({
            type: 'error',
            message: '用户不存在，请注册'
        })
    }
    res.sendFile(`${pathAvatar}/${user.avatar}`)

})


/**
 * 用户注册
 */
 router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({
      where: {
          username: username
      }
  })
  //判断用户是否存在
  if (user) {
      return res.status(409).send({
          type: 'error',
          message: '该用户名已经存在'
      })
  } else {
      await User.create({
          id: Number(Math.random().toString().substr(3,16) + Date.now()).toString(36),
          username: username,
          password: password
      })
          .then( docs => {
              res.status(201).send({
                  type: 'success',
                  message: '用户注册成功'
              })
          })
          .catch( error => { 
              res.status(400).send(error)
          })
  }
})

/**
* 用户登录
*/
router.post('/login', async (req, res) => {
  const user = await User.findOne({
      where: {
          username: req.body.username
      }
  })
  if (!user) {
      return res.status(422).send({
          type: 'error',
          message: '用户不存在，请注册'
      })
  }

  let hashpasswod = md5(req.body.password);
  if (hashpasswod != user.password) {
      return res.status(422).send({
          type: 'error',
          message: '密码错误，请重新输入'
      })
  }
  const { id, username } = user;
  const token = jwt.sign({id, username}, String(secret), {expiresIn: '7d'})
  res.send({
      token,
      id,
      username,
  });
})

//验证token
router.get('/vertify', async (req, res) => {
  //获取token
  console.log(req.headers.authorization)
  const token = req.headers.authorization.split(' ').pop()
  const {id, username } = jwt.verify(token, String(secret))
  console.log(id,username)
  //查询用户是否存在
  const user = await User.findOne({
      where: {
          id: id
      }
  })
  if (!user) {
      return res.status(422).send({
          type: 'error',
          message: '用户错误'
      })
  }

  if (username !== user.username) {
      res.status(422).send({
          type: 'error',
          message: '用户错误'
      })
  } else {
      res.send({
          message: "解析token成功",
          data: {
              id: id,
              username: username
          }
      })
  }
})

// 登记管理员的接口
router.post('/enrollAdmin', async (req, res) => {
    const { username } = req.body;



    
    const user = await User.findOne({
        where: {
            username: username
        }
    })
    //判断用户是否存在
    if (user) {
        return res.status(409).send({
            type: 'error',
            message: '该用户名已经存在'
        })
    } else {
        await User.create({
            id: Number(Math.random().toString().substr(3,16) + Date.now()).toString(36),
            username: username,
            password: password
        })
            .then( docs => {
                res.status(201).send({
                    type: 'success',
                    message: '用户注册成功'
                })
            })
            .catch( error => { 
                res.status(400).send(error)
            })
    }
  })


// 注册普通用户并登记的接口



module.exports = router;



