// 按内容实际高度截取 preview.html
const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const PORT = 9444
const PROFILE = path.join(__dirname, 'chrome-preview')
const PAGE = 'file:///' + path.join(__dirname, 'docs', 'preview.html').replace(/\\/g, '/')
const OUT = path.join(__dirname, 'docs', 'screenshot.png')

const wait = (ms) => new Promise(r => setTimeout(r, ms))
const proc = spawn(CHROME, [
  '--headless=new', '--remote-debugging-port=' + PORT,
  '--user-data-dir=' + PROFILE, '--no-first-run', '--no-default-browser-check',
  '--disable-gpu', '--hide-scrollbars', 'about:blank'
], { stdio: 'ignore' })

let id = 0
async function main() {
  await wait(2800)
  const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json()
  const ws = new WebSocket(t.webSocketDebuggerUrl)
  const pending = new Map()
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data)
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
  }
  await new Promise(r => { ws.onopen = r })
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id
    pending.set(i, (m) => m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result))
    ws.send(JSON.stringify({ id: i, method, params }))
  })

  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', {
    width: 766, height: 900, deviceScaleFactor: 2, mobile: false
  })
  await send('Page.navigate', { url: PAGE })
  await wait(1500)

  const h = await send('Runtime.evaluate', {
    expression: 'Math.ceil(document.body.getBoundingClientRect().height)',
    returnByValue: true
  })
  const height = h.result.value
  console.log('content height:', height)

  await send('Emulation.setDeviceMetricsOverride', {
    width: 766, height: height, deviceScaleFactor: 2, mobile: false
  })
  await wait(500)
  const shot = await send('Page.captureScreenshot', { format: 'png' })
  fs.writeFileSync(OUT, Buffer.from(shot.data, 'base64'))
  console.log('saved', OUT, fs.statSync(OUT).size)

  ws.close(); proc.kill(); process.exit(0)
}
main().catch(e => { console.error('FAIL', e.message); proc.kill(); process.exit(1) })
