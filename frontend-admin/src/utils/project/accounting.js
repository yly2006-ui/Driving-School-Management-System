import request from "@/utils/request";

// 分页查询
export function viewAccounting(params) {
  return request({
    url: "/drivingBillRecord/list",
    method: "get",
    params,
  });
}
// 月度财务报表
export function monthDebt(yearAndMonth) {
  return request({
    url: "/drivingBillRecord/month/query",
    method: "get",
    params: {
      yearAndMonth,
    },
  });
}
// 年度财务报表
export function yearDebt(year) {
  return request({
    url: "/drivingBillRecord/year/queryAll",
    method: "get",
    params: { year },
  });
}
// 收入趋势
export function incomeTrend(year) {
  return request({
    url: "/drivingBillRecord/income/trend",
    method: "get",
    params: { year },
  });
}
// 年度报表生成
export function generateYear(year) {
  return request({
    url: "/drivingBillRecord/exportYear",
    method: "get",
    params: { year },
  });
}
// 月度报表生成
export function generateMonth(yearAndMonth) {
  return request({
    url: "/drivingBillRecord/exportMonth",
    method: "get",
    params: { yearAndMonth },
  });
}
// 总的报表
export function generateOverall(){
  return request({
    url:"/drivingBillRecord/export",
    method:'get',
  })
}
// 支付记录
export function payCount(params) {
  return request({
    url: "/drivingBillRecord/select/pay",
    method: "get",
    params,
  });
}
// 添加账单记录
export function addPayCount(payId) {
  return request({
    url: `/drivingBillRecord/save/${payId}`,
    method: "post",
  
  });
}
