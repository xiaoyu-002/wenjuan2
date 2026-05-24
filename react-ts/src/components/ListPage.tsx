import React, { FC, useEffect, useState } from "react";
import { Pagination } from "antd";
import {
  LIST_PAGE_SIZE,
  LIST_PAGE_PARAM_KEY,
  LIST_PAGE_SIZE_PARAM_KEY,
  LIST_SEARCH_PARAM_KEY,
} from "../constant";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

type PropsType = {
  total: number;
};

const ListPage: FC<PropsType> = (props: PropsType) => {
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(LIST_PAGE_SIZE);
  const { total } = props;
  const [searchParams, setSearchParams] = useSearchParams();

  //从url参数中找到page pageSize并同步到Pagination组件中
  useEffect(() => {
    const pageValueFromUrl = searchParams.get(LIST_PAGE_PARAM_KEY);
    console.log("从 URL 中读取到的 page 值是:", pageValueFromUrl);

    const page = parseInt(searchParams.get(LIST_PAGE_PARAM_KEY) || "") || 1;

    setCurrent(page);

    const pageSize =
      parseInt(searchParams.get(LIST_PAGE_SIZE_PARAM_KEY) || "") ||
      LIST_PAGE_SIZE;
    setPageSize(pageSize);
  }, [searchParams]);

  const nav = useNavigate();
  const { pathname } = useLocation();

  function handlePageChange(page: number, pageSize: number) {
    searchParams.set(LIST_PAGE_PARAM_KEY, page.toString());
    searchParams.set(LIST_PAGE_SIZE_PARAM_KEY, pageSize.toString());
    nav({
      pathname,
      search: searchParams.toString(),
    });

    //ai修改版本 当用户点击分页时，用新的 page 和 pageSize 去更新 URL
    // searchParams.set(LIST_PAGE_PARAM_KEY, page.toString());
    // searchParams.set(LIST_PAGE_SIZE_PARAM_KEY, pageSize.toString());
    // setSearchParams(searchParams);
  }

  return (
    <Pagination
      current={current}
      pageSize={pageSize}
      total={total}
      onChange={handlePageChange}
    />
  );
};

export default ListPage;
