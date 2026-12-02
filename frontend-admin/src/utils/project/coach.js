import request from "@/utils/request";
// 分页查询
export function viewCoach(params) {
  return request({
    url: "/instructorManager/list",
    method: "get",
    params,
  });
}
// 时段安排
export function arrangeTime(instructorId) {
  return request({
    url: "/instructorManager/matrix/with-week",
    method: "get",
    params: {
      instructorId,
    },
  });
}
// 时段的修改
export function updateTime(params){
  return request ({
    url:'/instructorManager/updatePartialSchedule',
    method:'post',
    params
  })
}
// 修改
export function modityCoach(params) {
  return request({
    url: "/instructorManager/updateInstructor",
    method: "put",
    params,
  });
}

// 增加
export function addCoach(params){
  return request({
    url:'/instructorManager/createInstructor',
    method:'post',
    params
  })
}
// 评价
export function evaluate(params){
  return request ({
    url:'/instructorManager/getRating',
    method:'get',
    params
  })
}
// 基本信息
export function baseInfoCoach(instructorId){
  return request ({
    url:'/instructorManager/selectOne',
    method:'get',
    params:{
      instructorId
    }
  })
}
// 查询所有教练的状态
export function allCoachStatus(){
  return request ({
    url:'/instructorManager/selectAllStatus',
    method:'get'
  })
}
//用户自行搜索
export function userSearch(params){
  return request ({
    url:'/instructorManager/selectInstructor',
    method:'get',
    params
  })
}