# from 构建镜像的基础源镜像 该镜像文件继承官方的node image
# 打包镜像 docker build -t name .
FROM node:12.16

# 在容器中创建一个目录
RUN mkdir -p /home/bert/bitserver/fabricServer

# 定位到容器的工作目录
WORKDIR /home/bert/bitserver/fabricServer

# # 将当前目录下的所有文件拷贝 Image 的 /home/service 目录下
# COPY package*.json ./
# RUN npm i -g pnpm@6.14.4
# # 安装依赖包
# RUN pnpm install

# 捆绑应用程序源
#COPY . .

# 将容器内部的端口导出 供外部访问
#EXPOSE 3000
#CMD ["node", "app.js"]

# RUN/COPY是分层的，package.json 提前，只要没修改就不会重新安装包
COPY package*.json ./
RUN npm cache clean --force
RUN npm install -g pnpm@4.0.0
RUN pnpm install

# 捆绑应用程序源
COPY . .

EXPOSE 3000
CMD ["node", "./bin/www"]
