import request from "@/utils/request";

// 分页查询
export function viewCat(params) {
  return request({
    url: "/drivingCarManager/drivingCarList",
    method: "get",
    params,
  });
}
// 保养/维修记录
export function MaintenanceRecord(params) {
  return request({
    url: "/drivingCarManager",
    method: "get",
    params,
  });
}
// 用户自行搜索
export function userSearch(params) {
  return request({
    url: "/drivingCarManager/getCarList",
    method: "get",
    params,
  });
}
// 全部车辆的状态
export function allCarStatus() {
  return request({
    url: "/drivingCarManager/getStats",
    method: "get",
   
  });
}
// 增加车辆
export function addCar(params){
  return request({
    url:'/drivingCarManager/createCar',
    method:'post',
    params 
  })
}
// 修改车辆
export function modifyCar(params){
  return request ({
    url:'/drivingCarManager',
    method:'put',
    params
  })
}