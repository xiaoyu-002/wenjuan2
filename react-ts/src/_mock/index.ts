import Mock from "mockjs";
console.log("mock 配置已加载，开始拦截请求");
Mock.mock("/api/test", "get", () => {
  return {
    errno: 0,
    data: {
      name: `mouyu${Date.now()}`,
    },
  };
});
