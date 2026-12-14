// localStorage 在「封鎖所有 Cookie／網站資料」的瀏覽器、無痕模式配額用盡、
// 或頁面被放進 sandboxed iframe 時，存取本身就會丟例外。這裡統一吞掉，
// 讓偏好設定失效就好，不要讓整個 App 在 render 階段炸掉變成白畫面。
export function readStored(key, fallback = null) {
  try {
    const v = localStorage.getItem(key)
    return v === null ? fallback : v
  } catch {
    return fallback
  }
}

export function writeStored(key, value) {
  try {
    localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}

// 存 JSON 的情境還要擋「存進去的字串已經壞掉」，所以 parse 失敗也回 fallback
export function readStoredJson(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    if (v === null) return fallback
    return JSON.parse(v) ?? fallback
  } catch {
    return fallback
  }
}

export const writeStoredJson = (key, value) => writeStored(key, JSON.stringify(value))
