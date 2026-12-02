import request from "@/utils/request";

// 教练的时段安排
export function arrangeTime(yearAndMonth) {
  return request({
    url: "/drivingCoachTimeSchedule/list",
    method: "get",
    params:{
        yearAndMonth
    },
  });
}