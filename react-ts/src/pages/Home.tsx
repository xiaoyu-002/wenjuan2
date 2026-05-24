import React, { FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Typography } from "antd";
import { MANAGE_INDEX_PATHNAME } from "../router";
import styles from "./Home.module.scss";
// import "../_mock/index.ts";
// import axios from "axios";

const { Title, Paragraph } = Typography;
const Home: FC = () => {
  const nav = useNavigate();

  useEffect(() => {
    fetch("/api/test")
      .then((res) => res.json())
      .then((data) => console.log("fetch data", data));
  });

  // useEffect(() => {
  //   //   fetch("/api/test")
  //   //     .then((res) => res.json())
  //   //     .then((data) => console.log("fetch data", data));
  //   //mock.js智能劫持XMLHttpRequest 不能劫持fetch
  //   console.log("进入useEffect，准备发送请求");

  //   axios.get("/api/test").then((res) => console.log("axios res", res)); // 看这里输出的路径是什么
  // }, []);

  // function clickHandler() {
  //   nav("/login");
  // }
  return (
    <div className={styles.container}>
      <div className={styles.info}>
        <Title> 问卷调查 |在线调查</Title>
        <Paragraph>已累计创建问卷xx份，发布问卷xx份，收到答卷xxx份</Paragraph>
        <div>
          <Button type="primary" onClick={() => nav(MANAGE_INDEX_PATHNAME)}>
            开始使用
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Home;
