import request from "@/utils/request";

// 获取更多教练信息
export function moreCoachInfo(){
    return request ({
        url:'/student/all/instructor',
        method:'get',
    })
}