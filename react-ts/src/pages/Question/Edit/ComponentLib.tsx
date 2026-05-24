// src/pages/Question/Edit/ComponentLib.tsx
import React, { FC, useCallback } from "react";
import { nanoid } from "nanoid";
import { Typography } from "antd";
import { useDispatch } from "react-redux";

import {
  componentConfGroup,
  ComponentConfType,
} from "../../../components/QuestionComponents";
import { addComponent } from "../../../store/componentsReducer";
import styles from "./ComponentLib.module.scss";

const { Title } = Typography;

/** ------------------- 单个组件卡片 ------------------- **/
const ComponentItem: FC<{ conf: ComponentConfType }> = ({ conf }) => {
  const dispatch = useDispatch();
  const { title, type, Component, defaultProps } = conf;

  // 点击 → 把组件实例添加到画布
  const handleClick = useCallback(() => {
    dispatch(
      addComponent({
        fe_id: nanoid(), // 前端生成唯一 id
        title,
        type,
        props: defaultProps,
      })
    );
  }, [dispatch, title, type, defaultProps]);

  return (
    <div className={styles.wrapper} onClick={handleClick}>
      <div className={styles.component}>
        <Component />
      </div>
    </div>
  );
};

/** ------------------- 组件库列表 ------------------- **/
const Lib: FC = () => (
  <>
    {componentConfGroup.map((group, index) => {
      const { groupId, groupName, components } = group;

      return (
        <div key={groupId}>
          <Title
            level={3}
            style={{
              fontSize: "16px",
              marginTop: index > 0 ? "20px" : "0",
            }}
          >
            {groupName}
          </Title>

          {/* 渲染该分组里的所有组件卡片 */}
          <div>
            {components.map((conf) => (
              <ComponentItem key={conf.type} conf={conf} />
            ))}
          </div>
        </div>
      );
    })}
  </>
);

export default Lib;
