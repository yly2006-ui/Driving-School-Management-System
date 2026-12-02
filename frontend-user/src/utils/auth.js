import Cookies from 'js-cookie'

const tokenKey = 'tokenKey'

export function setToken(token) {
    Cookies.set(tokenKey, token, { expires: 7 })
}

export function getToken() {
    return Cookies.get(tokenKey)
}

export function removeToken() {
    Cookies.remove(tokenKey)
}
