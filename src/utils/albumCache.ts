const KEY_DATA = "album_v2"
const KEY_TIME = "time"
const CACHE_DURATION: number = 1000 * 60 * 60 // 1 heure

export function getCache(): Record<string, any>[] | null {
    let data = localStorage.getItem(KEY_DATA);
    let time = localStorage.getItem(KEY_TIME);

    if (!data || !time)
        return null

    if (Date.now() - parseInt(time) > CACHE_DURATION)
        return null

    return JSON.parse(data)
}

export function setCache(rows: Record<string, any>[]) {
    localStorage.setItem(KEY_DATA, JSON.stringify(rows))
    localStorage.setItem(KEY_TIME, Date.now().toString())
}