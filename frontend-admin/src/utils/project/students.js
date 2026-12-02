import request from "@/utils/request"

// 分页查询
export function viewStudent(params){
    return request({
        url:'/studentManager/list',
        method: 'get',
        params
    })
}
// 删除
export function deleteStudent(studentId){
    return request ({
        url:'/studentManager/studentId',
        method:'delete',
        params:{studentId}
    })
}
// 修改
export function modifyStudent(params){
    return request ({
        url:'/studentManager/updateStudent',
        method:'put',
        params
    })
}
// 增加
export function addStudent(params){
    return request ({
        url:'/studentManager/createStudent',
        method:'post',
        params
    })
}
// 用户自行查询 
export function userSearch(params){
    return request({
        url:'/studentManager/selectOne',
        method:'get',
        params
    })
}