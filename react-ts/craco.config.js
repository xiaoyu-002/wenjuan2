module.exports = {
  devServer: {
    port: 8000, //效果：启动项目后，你需要通过 http://localhost:8000 访问页面
    proxy: {
      "/api": "http://localhost:3001", //MOCK
    },
    allowedHosts: ["all"],
  },
};
