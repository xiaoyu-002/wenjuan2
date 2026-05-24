import { useEffect, useState } from "react";
import useGetUserInfo from "./useGetUserInfo";
import { getUserInfoService } from "../services/user";
import { useRequest } from "ahooks";
import { Dispatch } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { loginReducer } from "../store/userReducer";
import { getToken } from "../utils/user-token"; // 1. 引入 getToken

function useLoadUserData() {
  const dispatch = useDispatch();
  const [waitingUserData, setWaitingUserData] = useState(true);
  //ajax加载用户信息
  //判断当前redux store是否已经存在用户信息

  const { run } = useRequest(getUserInfoService, {
    manual: true,
    onSuccess(result) {
      const { username, nickname } = result;
      //存储到redux store
      dispatch(loginReducer({ username, nickname }));
    },
    onFinally() {
      setWaitingUserData(false);
    },
  });
  const { username } = useGetUserInfo();

  useEffect(() => {
    if (username) {
      setWaitingUserData(false); //如果redux store已存在用户信息则不用重新加载
      return;
    }
    // 2. 【新增逻辑】如果没有 token，直接判定未登录，停止加载
    const token = getToken();
    if (!token) {
      setWaitingUserData(false);
      return;
    }
    run();
  }, [username]);

  return { waitingUserData };
}

export default useLoadUserData;
