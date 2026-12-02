import request from "@/utils/request";

export function getHomeStudent(){
    return request ({
        url:'/home/student/overview',
        method:'get',
    })
}
ex