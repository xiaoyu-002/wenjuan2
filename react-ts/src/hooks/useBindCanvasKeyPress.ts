import { useKeyPress } from "ahooks";
import { useDispatch, useSelector } from "react-redux";
import { ActionCreators as UndoActionCreators } from "redux-undo";
import {
  removeSelectedComponent,
  copySelectedComponent,
  pasteCopiedComponent,
  selectPrevComponent,
  selectNextComponent,
  pasteComponentFromClipboard,
} from "../store/componentsReducer";
import { message } from "antd";
import useGetComponentInfo from "./useGetComponentInfo";

/**
 * 判断 activeElem 是否合法
 */
function isActiveElementValid() {
  const activeElem = document.activeElement;

  // // 没有增加 dnd-kit 之前
  // if (activeElem === document.body) return true // 光标没有 focus 到 input

  // 增加了 dnd-kit 以后
  if (activeElem === document.body) return true;
  if (activeElem?.matches('div[role="button"]')) return true;

  return false;
}
// 🌟 定义一个“魔法标识符”，用来区分普通文本和我们的组件数据
const CLIPBOARD_SIGN = "__WENJUAN_COMPONENT_DATA__";

function useBindCanvasKeyPress() {
  const dispatch = useDispatch();
  // 🌟 修改这里：直接用你封装好的 Hook 拿数据，它底层已经处理好了 redux-undo 的 present 逻辑
  const { componentList, selectedId } = useGetComponentInfo();

  // 删除组件
  useKeyPress(["backspace", "delete"], () => {
    if (!isActiveElementValid()) return;
    dispatch(removeSelectedComponent());
  });

  // 📋 升级版复制 (Ctrl+C)
  useKeyPress(["ctrl.c", "meta.c"], async () => {
    if (!isActiveElementValid()) return;

    // 1. 找出当前被选中的组件数据
    const selectedComponent = componentList.find(
      (c: any) => c.fe_id === selectedId
    );
    if (!selectedComponent) return;

    try {
      // 2. 包装数据：加上我们的魔法标识符
      const copyData = {
        sign: CLIPBOARD_SIGN,
        data: selectedComponent,
      };

      // 3. 序列化并写入操作系统剪贴板！
      await navigator.clipboard.writeText(JSON.stringify(copyData));
      message.success("已复制到系统剪贴板，可跨页面粘贴！");
    } catch (error) {
      console.error("复制失败", error);
      message.error("复制失败，请检查浏览器剪贴板权限");
    }
  });

  useKeyPress(["ctrl.v", "meta.v"], async () => {
    if (!isActiveElementValid()) return;

    try {
      // 1. 从操作系统剪贴板读取文本内容
      const text = await navigator.clipboard.readText();
      if (!text) return;

      // 2. 尝试解析 JSON
      const copyData = JSON.parse(text);

      // 3. 核心防御：校验这到底是不是我们系统复制的组件？
      // 如果用户刚才在外面复制了一段普通聊天记录，这里就不会执行，防止报错
      if (copyData.sign === CLIPBOARD_SIGN && copyData.data) {
        // 4. 是合法组件！派发给我们刚写的 Reducer 处理
        dispatch(pasteComponentFromClipboard(copyData.data));
      }
    } catch (error) {
      // 解析 JSON 失败，说明剪贴板里是一段普通的纯文本，直接静默忽略即可，不需要报错
      // 因为用户可能真的只是想在某个输入框里粘贴一段文字
    }
  });

  // 选中上一个
  useKeyPress("uparrow", () => {
    if (!isActiveElementValid()) return;
    dispatch(selectPrevComponent());
  });

  // 选中下一个
  useKeyPress("downarrow", () => {
    if (!isActiveElementValid()) return;
    dispatch(selectNextComponent());
  });

  // 撤销
  useKeyPress(
    ["ctrl.z", "meta.z"],
    () => {
      if (!isActiveElementValid()) return;
      dispatch(UndoActionCreators.undo());
    },
    {
      exactMatch: true, // 严格匹配
    }
  );

  // 重做
  useKeyPress(["ctrl.shift.z", "meta.shift.z"], () => {
    if (!isActiveElementValid()) return;
    dispatch(UndoActionCreators.redo());
  });
}

export default useBindCanvasKeyPress;
