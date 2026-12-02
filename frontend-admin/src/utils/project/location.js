import request from "@/utils/request";

// 分页查询，用户自行查询
export function viewLocation(params) {
  return request({
    url: "/drivingLocation/list",
    method: "get",
    params,
  });
}
// 修改
export function modifyLocation(data) {
  return request({
    url: "/drivingLocation/update",
    method: "post",
    data,
  });
}
// 删除
export function removeLocation(locationId) {
  return request({
    url: `/drivingLocation/delete/${locationId}`,
    method: "delete",
  });
}
// 省市查询
export function getOneAera(level) {
  return request({
    url: `/drivingLocation/area/select/${level}`,
    method: "get",
  });
}
// 省市查询
export function getTwoAera(parentId) {
  return request({
    url: `/drivingLocation/city/select/${parentId}`,
    method: "get",
  });
}
// 区的查询
export function getThreeAera(parentId) {
  return request({
    url: `/drivingLocation/county/select/${parentId}`,
    method: "get",
  });
}
// 新增
export function addAera(data){
  return request({
    url:'/drivingLocation/create',
    method:'post',
    data
  })
}
// 删除
export function removeAera(locationId){
  return request({
    url:`/drivingLocation/delete/${locationId}`,
    method:'delete',
  })
}
