import request from "@/utils/request";

// 课程列表
export function courseInfo(name) {
    return request({
        url: "/drivingCourseAttribute/list",
        method: "get",
        params: {
            name,
        },
    });
}
// 课程，章节详情
export function courseDetail(attributeId) {
    return request({
        url: `/drivingCourseAttribute/Dtl/${attributeId}`,
        method: "get",
    });
}
// 小节详情
export function sectionDetail(contentId) {
    return request({
        url: `/drivingCourseAttribute/selectContent/${contentId}`,
        method: "get",
    });
}
