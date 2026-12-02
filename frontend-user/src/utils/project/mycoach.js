import request from "@/utils/request";

// 教练信息
export function coachInfo(studentId) {
    return request({
        url: "/myInstructor",
        method: "get",
        params: {
            studentId,
        },
    });
}
// 教练预约时段
export function appointmentTime(studentId) {
    return request({
        url: "/myInstructor/matrix/with-week",
        method: "get",
        params: {
            studentId,
        },
    });
}
