import request from "@/utils/request";

// 登录 
export function login(params){
    return request ({
        url:'/student/emailLogin',
        method:'post',
        params,
        isToken: false 
    })
}
// 发送验证码
export function getCode(email){
    return request({
        url:'/student/sendEmailCode',
        method:'post',
        params:{
            email
        },
        isToken: false 
    })
}