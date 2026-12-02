import request from "@/utils/request";

export function getHomeStudent(){
    return request ({
        url:'/home/student/overview',
        method:'get',
    })
}
export function getMyCoach(studentId){
    return request ({
        url:"/myInstructor",
        method:'get',
        params:{
            studentId
        }
    })
}