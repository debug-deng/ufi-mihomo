// 用 Chrome CDP 验证插件是否成功挂载到 UFI-TOOLS 页面
const { spawn } = require('child_process')
const fs = require('fs')

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const PORT = 9333
const PROFILE = 'C:\\Users\\dsc\\WorkBuddy\\2026-12-02-15-54-22\\probe\\chromeprofile'
const AUTH = process.env.KANO_AUTH || ''
const URL = 'http://192.168.0.1:2333/'

const wait = (ms) => new Promise(r => setTimeout(r, ms))

const proc = spawn(CHROME, [
  '--headless=new',
  '--remote-debugging-port=' + PORT,
  '--user-data-dir=' + PROFILE,
  '--no-first-run', '--no-default-browser-check',
  '--disable-gpu', '--window-size=1280,1000',
  'about:blank'
], { stdio: 'ignore' })

let id = 0
async function main() {
  await wait(3000)
  const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json()
  const ws = new WebSocket(t.webSocketDebuggerUrl)
  const pending = new Map()

  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data)
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m)
      pending.delete(m.id)
    }
  }
  await new Promise(r => { ws.onopen = r })

  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id
    pending.set(i, (m) => m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result))
    ws.send(JSON.stringify({ id: i, method, params }))
  })

  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 1000, deviceScaleFactor: 1, mobile: false })

  // 先到同源页面写登录态
  await send('Page.navigate', { url: URL })
  await wait(2500)
  await send('Runtime.evaluate', {
    expression: `localStorage.setItem('kano_sms_token','${AUTH}');localStorage.setItem('login_method','1');'set'`,
    returnByValue: true
  })

  // 重新加载，让插件注入
  await send('Page.navigate', { url: URL })
  await wait(9000)

  // 关闭宿主的打赏弹窗，看清插件区域
  await send('Runtime.evaluate', {
    expression: `[...document.querySelectorAll('button')].filter(b=>/不再显示/.test(b.textContent)).forEach(b=>b.click());'closed'`
  })
  await wait(600)
  // 展开插件面板
  await send('Runtime.evaluate', {
    expression: `document.querySelector('#collapse_KM_btn')?.click();'expand'`
  })
  await wait(1200)

  const probe = await send('Runtime.evaluate', {
    expression: `JSON.stringify({
      hasMountPoint: !!document.querySelector('.functions-container'),
      hasPlugin: !!document.getElementById('KANO_MIHOMO'),
      title: (document.querySelector('#KANO_MIHOMO strong')||{}).textContent || null,
      state: (document.getElementById('km_state')||{}).textContent || null,
      btns: document.querySelectorAll('#KANO_MIHOMO button').length,
      errs: (window.__errs||[]).slice(0,3)
    })`,
    returnByValue: true
  })
  console.log('PROBE:', probe.result.value)

  const shot = await send('Page.captureScreenshot', { format: 'png' })
  fs.writeFileSync('shot.png', Buffer.from(shot.data, 'base64'))
  console.log('screenshot saved')

  ws.close()
  proc.kill()
  process.exit(0)
}
main().catch(e => { console.error('FAIL', e.message); proc.kill(); process.exit(1) })
