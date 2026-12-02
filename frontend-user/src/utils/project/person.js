import request from "@/utils/request";

// 个人信息
export function getPersonInfo(studentId){
    return request ({
        url:`/drivingStudent/list/${studentId}`,
        method:'get',
    })
}
// 修改个人信息
export function modifyPerson(data){
    return request({
        url:'/drivingStudent/update',
        method:'put',
        data
    })
}