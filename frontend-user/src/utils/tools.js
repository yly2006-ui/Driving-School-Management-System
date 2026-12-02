export default class Tools {
    /**
     *@param {String} second
     *@description 秒转时分秒格式
     */
    secondToDuration = (second) => {
        const hours = String(Math.floor((second % 86400) / 3600)).padStart(
            2,
            '0'
        )
        const minutes = String(
            Math.floor(((second % 86400) % 3600) / 60)
        ).padStart(2, '0')
        const seconds = String(
            Math.floor(((second % 86400) % 3600) % 60)
        ).padStart(2, '0')
        const duration = hours + ':' + minutes + ':' + seconds
        return duration
    };

    getQueryString = (name) => {
        const reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)')
        const r = decodeURI(
            window.location.search
                ? window.location.search
                : window.location.hash
        )
            .substr(1)
            .match(reg)
        if (r != null) return unescape(r[2])
        return null
    };

    forEach = (arr, fn) => {
        if (!arr.length || !fn) return
        let i = -1
        const len = arr.length
        while (++i < len) {
            const item = arr[i]
            fn(item, i, arr)
        }
    };

    /**
     * @param {Array} arr1
     * @param {Array} arr2
     * @description 得到两个数组的交集, 两个数组的元素为数值或字符串
     */
    getIntersection = (arr1, arr2) => {
        const len = Math.min(arr1.length, arr2.length)
        let i = -1
        const res = []
        while (++i < len) {
            const item = arr2[i]
            if (arr1.indexOf(item) > -1) res.push(item)
        }
        return res
    };

    /**
     * @param str
     * @description base64加密
     */
    base64Encode = (str) => {
        return btoa(
            encodeURIComponent(str).replace(
                /%([0-9A-F]{2})/g,
                function toSolidBytes(match, p1) {
                    return String.fromCharCode('0x' + p1)
                }
            )
        )
    };

    /**
     * @param str
     * @description base64解密
     */
    base64Decode = (str) => {
        if (!str) return null
        return decodeURIComponent(
            atob(str)
                .split('')
                .map(function(c) {
                    return (
                        '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
                    )
                })
                .join('')
        )
    };

    /**
     * @param {String|Number|Object|Array|Function} obj
     * @description 递归实现深拷贝
     */
    deepClone = (obj) => {
        let newObj = null
        if (typeof obj === 'object' && obj !== null) {
            newObj = obj instanceof Array ? [] : {}
            for (const i in obj) {
                newObj[i] = this.deepClone(obj[i])
            }
        } else {
            newObj = obj
        }
        return newObj
    };
}