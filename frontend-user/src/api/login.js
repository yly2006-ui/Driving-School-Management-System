import request from '@/utils/request'

/**
 * 获取验证码
 * @returns 
 */
export function getCaptcha() {
    return request({
        url: '/captchaImage',
        method: 'get',
        isToken: false
    })
}