import request from "@/utils/request";

// 总数据
// 待审核
export function pendingReview() {
  return request({
    url: "/home/awaiting/approval",
    method: "get",
  });
}
// 已确认
export function confirmReview(){
    return request({
        url:'/home/confirm/approval',
        method:'get'
    })
}
// 今日完成
export function finishReview(){
    return request({
        url:'/home/completed/approval',
        method:"get"
    })
}
// 已取消
export function cancelReview(){
    return request({
        url:'/home/cancel/approval',
        method:'get'
    })
}
// ai分析
export function aiAnalysis(){
    return request({
        url:'/home/smart/analysis',
        method:'post'
    })
}
// 列表
export function viewReview(params){
    return request({
        url:'/home/all/approval',
        method:'get',
        params
    })
}