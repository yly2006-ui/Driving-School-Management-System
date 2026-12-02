import request from "@/utils/request"

// 增加
export function getDriverLicence(data){
    return request({
        url:'/drivingDriverLicenseType/create',
        method: 'post',
        data
    })
}
// 分页查询，按用户需求查询
export function viewDriverLicence(params){
    return request({
        url:'/drivingDriverLicenseType/list',
        method:'get',
        params,
    })
}
// 修改
export function modifyDriverLicence(data){
    return request({
        url:'/drivingDriverLicenseType/update',
        method:'put',
        data,
    })
}
// 删除
export function removeDriverLicence(driverLicenseId){
    return request({
        url:`/drivingDriverLicenseType/delete/${driverLicenseId}`,
        method:'delete',
    })
}
