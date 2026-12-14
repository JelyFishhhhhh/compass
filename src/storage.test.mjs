import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readStored, writeStored, readStoredJson, writeStoredJson } from './storage.mjs'

// localStorage 在 Node 不存在，而本模組要擋的正是「存取時就丟例外」，
// 所以每個情境都自己換一個假的 globalThis.localStorage
const withStorage = (impl, fn) => {
  const prev = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  Object.defineProperty(globalThis, 'localStorage', { value: impl, configurable: true })
  try {
    fn()
  } finally {
    if (prev) Object.defineProperty(globalThis, 'localStorage', prev)
    else delete globalThis.localStorage
  }
}

const throwing = {
  getItem() {
    throw new Error('The operation is insecure.')
  },
  setItem() {
    throw new Error('The operation is insecure.')
  },
}

const memory = (seed = {}) => {
  const box = Object.assign({}, seed)
  return {
    box,
    getItem: (k) => (k in box ? box[k] : null),
    setItem: (k, v) => {
      box[k] = String(v)
    },
  }
}

test('瀏覽器封鎖站台資料時讀寫都不拋例外（否則整站白畫面）', () => {
  withStorage(throwing, () => {
    assert.equal(readStored('compass-theme', 'light'), 'light')
    assert.equal(readStored('compass-theme'), null)
    assert.equal(writeStored('compass-theme', 'dark'), false)
    assert.deepEqual(readStoredJson('compass-favs', []), [])
    assert.equal(writeStoredJson('compass-favs', ['a']), false)
  })
})

test('key 不存在時回 fallback，存在時回實際值', () => {
  const s = memory({ 'compass-lang': 'en' })
  withStorage(s, () => {
    assert.equal(readStored('compass-lang', 'zh'), 'en')
    assert.equal(readStored('compass-theme', 'light'), 'light')
    assert.equal(writeStored('compass-theme', 'dark'), true)
    assert.equal(s.box['compass-theme'], 'dark')
  })
})

test('存進去的 JSON 壞掉時回 fallback，不讓 parse 例外往上炸', () => {
  withStorage(memory({ 'compass-favs': '{壞掉的 JSON' }), () => {
    assert.deepEqual(readStoredJson('compass-favs', []), [])
  })
})

test('JSON 往返保值', () => {
  const s = memory()
  withStorage(s, () => {
    assert.equal(writeStoredJson('compass-favs', ['ntu-0', 'nthu-12']), true)
    assert.deepEqual(readStoredJson('compass-favs', []), ['ntu-0', 'nthu-12'])
  })
})

test('存了字面 null 時仍回 fallback（?? 的邊界）', () => {
  withStorage(memory({ 'compass-favs': 'null' }), () => {
    assert.deepEqual(readStoredJson('compass-favs', []), [])
  })
})
