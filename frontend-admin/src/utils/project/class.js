import request from "@/utils/request";

// 总数据
// 进行中
export function courseProgress() {
  return request({
    url: "/drivingCourse/ingCourses/count",
    method: "get",
  });
}
// 理论课程
export function courseTheory(){
  return request ({
    url:'/drivingCourse/theoreticalCourses/count',
    method:'get'
  })
}
// 实操课程
export function courseHondsOn(){
   return request ({
    url:'/drivingCourse/practicalCourses/count',
    method:'get'
  })
}
// 已结束
export function courseEnded(){
  return request ({
    url:'/drivingCourse/overCourses/count',
    method:'get'
  })
}
// 分页，用户自行查询
export function viewClass(params){
  return request({
    url:'/drivingCourse/list',
    method:'get',
    params
  })
}
// 课程详情
export function classDetail(courseId){
  return request({
    url:`/drivingCourse/dtl/${courseId}`,
    method:'get'
  })
}
// 课程的增加
export function classAdd(data){
  return request({
    url:'/drivingCourse/createCourse',
    method:'post',
    data
  })
}
// 新增章
export function chapterAdd(data){
  return request ({
    url:'/drivingCourse/createChapter',
    method:'post',
    data
  })
}
// 新增节
export function sectionAdd(data){
  return request ({
    url:'/drivingCourse/createSection',
    method:'post',
    data
  })
}
// 删除课程
export function courseDelete(courseId){
  return request({
    url:`/drivingCourse/deleteCourseId/${courseId}`,
    method:'delete'
  })
}
// 删除章
export function chapterDelete(chapterId){
  return request({
    url:`/drivingCourse/deleteChapterId/${chapterId}`,
    method:'delete'
  })
}
// 删除节
export function sectionDelete(sectionId){
  return request({
    url:`/drivingCourse/deleteSectionId/${sectionId}`,
    method:"delete"
  })
}
// 修改章
export function chapterEdit(data){
  return request({
    url:'/drivingCourse/updateChapter',
    method:'put',
    data
  })
}
// 修改小节
export function sectionEdit(data){
  return request({
    url:'/drivingCourse/updateSection',
    method:'post',
    data
  })
}