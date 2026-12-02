<!-- [KANO_PLUGIN_START] Mihomo代理1.0.js -->
<style>
#KANO_MIHOMO .km-sec{padding:10px 12px;border-radius:12px;background:rgba(128,128,128,.07);margin-bottom:10px}
#KANO_MIHOMO .km-sec:last-child{margin-bottom:0}
#KANO_MIHOMO .km-sec-t{font-size:11px;letter-spacing:.08em;opacity:.55;font-weight:500;margin:0 0 8px;display:flex;align-items:center;gap:6px}
#KANO_MIHOMO .km-sec-t::before{content:"";width:2px;height:11px;border-radius:2px;background:currentColor;opacity:.45}
#KANO_MIHOMO .km-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
#KANO_MIHOMO .km-row+.km-row{margin-top:8px}
#KANO_MIHOMO .km-btn{margin:0!important;flex-shrink:0;white-space:nowrap}
#KANO_MIHOMO .km-btn[disabled]{opacity:.4}
#KANO_MIHOMO input[type=text]{flex:1;min-width:170px;border:none;border-bottom:1px solid rgba(128,128,128,.35);background:transparent;padding:5px 2px;font-size:13px;color:inherit;outline:none;transition:border-color .15s}
#KANO_MIHOMO input[type=text]:hover{background:rgba(128,128,128,.06)}
#KANO_MIHOMO input[type=text]:focus{border-bottom-color:currentColor}
#KANO_MIHOMO select{flex:1;min-width:140px;padding:6px 24px 6px 8px;border-radius:8px;background-color:rgba(128,128,128,.14);color:inherit;border:1px solid rgba(128,128,128,.22);outline:none;font-size:13px;appearance:none;-webkit-appearance:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23999' fill='none' stroke-width='1.4' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat:no-repeat;background-position:right 8px center}
#KANO_MIHOMO select:hover{border-color:rgba(128,128,128,.45)}
#KANO_MIHOMO textarea{width:100%;border:none;border-radius:10px;background:rgba(0,0,0,.25);font-size:11.5px;line-height:1.5;padding:8px;color:inherit;font-family:ui-monospace,monospace;white-space:pre;resize:vertical}
#KANO_MIHOMO .km-badge{font-size:11px;padding:2px 9px;border-radius:20px;font-weight:500;letter-spacing:.02em}
#KANO_MIHOMO .km-hint{font-size:11.5px;opacity:.55;line-height:1.5}
#KANO_MIHOMO .km-dot{width:6px;height:6px;border-radius:50%;background:#e0a33a;display:none;flex-shrink:0}
#KANO_MIHOMO.dirty .km-dot{display:inline-block}
#KANO_MIHOMO .km-rules{border-radius:10px;overflow:hidden;background:rgba(0,0,0,.18)}
#KANO_MIHOMO .km-rule{display:flex;align-items:center;gap:6px;padding:3px 8px;border-bottom:1px solid rgba(128,128,128,.1)}
#KANO_MIHOMO .km-rule:last-child{border-bottom:none}
#KANO_MIHOMO .km-rule:hover{background:rgba(128,128,128,.1)}
#KANO_MIHOMO .km-idx{font-size:10.5px;opacity:.35;width:16px;text-align:right;flex-shrink:0;font-variant-numeric:tabular-nums}
#KANO_MIHOMO .km-rule input{flex:1;border:none;background:transparent;color:inherit;font-size:12px;font-family:ui-monospace,monospace;padding:5px 2px;outline:none;min-width:60px;border-bottom:1px dashed transparent}
#KANO_MIHOMO .km-rule input:focus{border-bottom-color:rgba(128,128,128,.5)}
#KANO_MIHOMO .km-mini{border:none;background:transparent;color:inherit;opacity:.45;cursor:pointer;font-size:12px;padding:3px 5px;border-radius:5px;line-height:1;flex-shrink:0}
#KANO_MIHOMO .km-mini:hover{opacity:1;background:rgba(128,128,128,.22)}
#KANO_MIHOMO .km-mini.armed{opacity:1;background:rgba(190,60,60,.75);color:#fff}
#KANO_MIHOMO .km-empty{padding:14px;text-align:center;font-size:12px;opacity:.45}
#KANO_MIHOMO .km-dev{padding:5px 8px;border-bottom:1px solid rgba(128,128,128,.1)}
#KANO_MIHOMO .km-dev:last-child{border-bottom:none}
#KANO_MIHOMO .km-dev:hover{background:rgba(128,128,128,.08)}
#KANO_MIHOMO .km-dev-row{display:flex;align-items:center;gap:8px}
#KANO_MIHOMO .km-dev input{flex:1;min-width:64px;border:none;border-bottom:1px dashed rgba(128,128,128,.35);background:transparent;color:inherit;font-size:12.5px;padding:4px 2px;outline:none}
#KANO_MIHOMO .km-dev input::placeholder{opacity:.4}
#KANO_MIHOMO .km-dev input:focus{border-bottom-color:currentColor;border-bottom-style:solid}
#KANO_MIHOMO .km-dev .km-ip{font-size:11px;opacity:.5;font-family:ui-monospace,monospace;width:104px;flex-shrink:0}
#KANO_MIHOMO .km-dev select{flex:0 0 112px;min-width:0;font-size:11.5px;padding:4px 20px 4px 6px;background-position:right 5px center}
#KANO_MIHOMO .km-dev.offline{opacity:.45}
#KANO_MIHOMO .km-dev-tag{font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(128,128,128,.2);flex-shrink:0}
#KANO_MIHOMO .km-dev-hint{font-size:10.5px;opacity:.45;padding:2px 2px 0;font-family:ui-monospace,monospace;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;height:14px}
#KANO_MIHOMO .km-apply-bar{display:flex;gap:8px;align-items:center;padding:10px 12px;border-radius:12px;background:rgba(128,128,128,.1);margin-bottom:10px}
#KANO_MIHOMO.dirty .km-apply-bar{background:rgba(224,163,58,.16);box-shadow:inset 0 0 0 1px rgba(224,163,58,.35)}
</style>
<script>
(async () => {
  const DIR = '/data/kano_mihomo'
  const SVC = DIR + '/service.sh'
  const CURL = '/data/data/com.minikano.f50_sms/files/curl'
  const ZREQ = '/data/data/com.minikano.f50_sms/files/zreq'
  // 设备侧服务脚本（device_service.sh 的 base64），首次使用时自动落盘
  const SVC_B64 = '__SVC_B64__'
  const API = 'http://127.0.0.1:9099'
  const BIN_URL = 'https://github.com/MetaCubeX/mihomo/releases/download/v1.19.34/mihomo-linux-arm64-v1.19.34.gz'
  const GROUP = '节点选择'
  const GROUPS = ['节点选择', '流媒体', 'AI']

  const TPL = {
    cn: ['GEOIP,LAN,DIRECT,no-resolve', 'GEOIP,CN,DIRECT'],
    global: [],
    direct: []
  }
  const BUILTIN = ['DIRECT', 'REJECT', 'REJECT-DROP', 'PASS', 'COMPATIBLE', '自动选择'].concat(GROUPS)

  const HTML = `
  <div class="kano_function_main kano-mihomo" id="KANO_MIHOMO">
    <div class="title" style="margin:6px 0;">
      <strong>Mihomo 代理</strong>
      <span id="km_state" class="km-badge" style="margin-left:8px;background:rgba(128,128,128,.2)">未检测</span>
      <span class="km-dot" title="有未保存的改动"></span>
      <div style="display:inline-block;" id="collapse_KM_btn"></div>
    </div>
    <div class="collapse" id="collapse_KM" data-name="close">
      <div class="collapse_box">

        <div class="km-sec">
          <div class="km-sec-t">控制</div>
          <div class="km-row">
            <button class="btn km-btn" id="km_btn_start">启动</button>
            <button class="btn km-btn" id="km_btn_stop">停止</button>
            <button class="btn km-btn" id="km_btn_restart">重启</button>
            <button class="btn km-btn" id="km_btn_install">更新内核</button>
            <button class="btn km-btn" id="km_btn_boot">开机自启</button>
          </div>
          <div class="km-row"><span class="km-hint" id="km_info">检测中…</span></div>
        </div>

        <div class="km-sec">
          <div class="km-sec-t">订阅</div>
          <div class="km-row">
            <input type="text" id="km_sub" placeholder="粘贴 Clash 订阅链接" />
            <button class="btn km-btn" id="km_btn_sub">保存并更新</button>
          </div>
        </div>

        <div class="km-sec">
          <div class="km-sec-t">节点</div>
          <div class="km-row">
            <select id="km_group" style="max-width:130px"></select>
            <select id="km_node"><option>（未加载）</option></select>
            <button class="btn km-btn" id="km_btn_reload">刷新</button>
          </div>
        </div>

        <div class="km-sec">
          <div class="km-sec-t">分流规则 <span class="km-hint" id="km_rule_cnt"></span></div>
          <div class="km-row">
            <span class="km-hint" style="min-width:52px">默认出口</span>
            <select id="km_defout" style="max-width:180px"></select>
            <span class="km-hint">没匹配上任何规则的流量走这里</span>
          </div>
          <div class="km-row">
            <select id="km_tpl" style="max-width:150px">
              <option value="">套用模板…</option>
              <option value="cn">国内直连 · 其余走默认出口</option>
              <option value="global">全部走默认出口</option>
              <option value="direct">全部直连</option>
            </select>
            <input type="text" id="km_rule_new" placeholder="DOMAIN-SUFFIX,google.com,节点选择" />
            <button class="btn km-btn" id="km_btn_addrule">添加</button>
          </div>
          <div class="km-row"><div class="km-rules" id="km_rules" style="flex:1"></div></div>
        </div>

        <div class="km-sec">
          <div class="km-sec-t">设备代理 <span class="km-hint" id="km_dev_cnt"></span></div>
          <div class="km-row">
            <span class="km-hint" style="flex:1">指定的设备<b>所有流量</b>都走该出口，不再按域名分流；「跟随默认」等于走上面的默认出口</span>
          </div>
          <div class="km-row" style="margin-top:8px;"><div class="km-rules" id="km_devs" style="flex:1"></div></div>
          <div class="km-row">
            <button class="btn km-btn" id="km_btn_scan">扫描设备</button>
          </div>
        </div>

        <div class="km-apply-bar">
          <button class="btn km-btn" id="km_btn_apply">保存并应用</button>
          <button class="btn km-btn" id="km_btn_revert">放弃更改</button>
          <span class="km-hint" id="km_apply_hint">修改后需点「保存并应用」才会生效</span>
        </div>

        <div class="km-sec">
          <div class="km-sec-t">运行日志
            <button class="btn km-btn" id="km_btn_log" style="margin-left:auto!important;padding:2px 8px;font-size:11px">刷新</button>
          </div>
          <textarea id="km_log" rows="8" readonly placeholder="点击右上角刷新"></textarea>
        </div>

      </div>
    </div>
  </div>`

  const $ = (id) => document.getElementById(id)
  const sh = (cmd, t) => runShellWithRoot(cmd, t || 30000)
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const reEsc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const yq = (s) => String(s).replace(/'/g, "''")

  let rules = []        // 域名规则（不含 MATCH）
  let devices = []
  let nodeList = []
  let devHosts = {}
  let defOut = GROUP
  let dirty = false
  let armed = -1        // 二次确认删除的设备序号

  function toB64(str) {
    const bytes = new TextEncoder().encode(str)
    let bin = ''
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
    return btoa(bin)
  }

  function markDirty(v) {
    dirty = v !== false
    const card = $('KANO_MIHOMO')
    if (card) card.classList.toggle('dirty', dirty)
    const h = $('km_apply_hint')
    if (h) h.textContent = dirty ? '有未保存的改动，点左侧按钮应用后会重启内核（约 3 秒断网）' : '修改后需点「保存并应用」才会生效'
  }

  function badge(el, text, color) {
    if (!el) return
    el.textContent = text
    el.style.background = color || 'rgba(128,128,128,.2)'
    el.style.color = '#fff'
  }

  async function refresh() {
    const r = await sh('sh ' + SVC + ' status', 12000)
    const t = r.content || ''
    const running = /^RUNNING/m.test(t)
    const rulesOn = /rules_tcp=[1-9]/.test(t)
    const conns = (t.match(/conns=(\d+)/) || [])[1] || '0'
    const sub = (t.match(/sub=(\S+)/) || [])[1] || ''

    if (!running) badge($('km_state'), '已停止', 'rgba(190,60,60,.8)')
    else if (rulesOn) badge($('km_state'), '代理中 · ' + conns, 'rgba(40,155,105,.85)')
    else badge($('km_state'), '已启动·未接管', 'rgba(190,140,40,.85)')

    if (sub && !$('km_sub').value) $('km_sub').value = sub
    const info = $('km_info')
    if (info) {
      info.textContent = running
        ? (rulesOn ? '热点下游流量已接管（br0 → 7893）' : '内核在跑，但分流规则未生效，点重启')
        : '未运行，点「启动」开启'
    }
    if ($('km_btn_start')) $('km_btn_start').disabled = running
    if ($('km_btn_stop')) $('km_btn_stop').disabled = !running
    return { running, rulesOn }
  }

  async function act(label, cmd, timeout) {
    createToast(label + '…')
    const r = await sh(cmd, timeout || 60000)
    const c = (r.content || '').trim()
    if (r.success && !/失败|error/i.test(c)) createToast(label + ' 完成', 'green', 3000)
    else createToast(label + ' 失败: ' + c.slice(-140), 'red', 7000)
    await refresh()
    return r
  }

  function fillGroupSel() {
    const gs = $('km_group')
    if (!gs) return
    gs.innerHTML = GROUPS.map(g => '<option>' + esc(g) + '</option>').join('')
    gs.onchange = () => loadNodes()
  }

  function curGroup() {
    const s = $('km_group')
    return (s && s.value) || GROUP
  }

  async function loadNodes() {
    const sel = $('km_node')
    if (!sel) return
    const grp = curGroup()
    const r = await sh(CURL + ' -s --max-time 4 ' + API + '/proxies', 10000)
    try {
      const d = JSON.parse(r.content || '{}')
      const g = d.proxies && d.proxies[grp]
      if (!g || !g.all) { sel.innerHTML = '<option>（无节点，请先配置订阅）</option>'; return }
      const list = g.all.filter(n => !/剩余流量|套餐到期|过滤掉|到期|流量[:：]|官网|重置|联系客服|过期/i.test(n))
      if (!list.length) { sel.innerHTML = '<option>（该分组暂无节点）</option>'; return }
      sel.innerHTML = list.map(n => '<option' + (n === g.now ? ' selected' : '') + '>' + esc(n) + '</option>').join('')
    } catch (e) {
      sel.innerHTML = '<option>（读取失败，内核可能未运行）</option>'
    }
  }

  async function switchNode(name) {
    const grp = curGroup()
    const body = JSON.stringify({ name }).replace(/"/g, '\\"')
    await sh(CURL + ' -s -X PUT --max-time 4 -H "Content-Type: application/json" -d "' + body + '" ' +
      API + '/proxies/' + encodeURIComponent(grp), 10000)
    createToast(grp + ' → ' + name, 'green', 2500)
    await loadNodes()
  }

  async function loadNodeNames() {
    const r = await sh(CURL + ' -s --max-time 4 ' + API + '/proxies', 10000)
    try {
      const d = JSON.parse(r.content || '{}')
      const g = d.proxies && d.proxies[GROUP]
      nodeList = (g && g.all ? g.all : []).filter(n =>
        !/剩余流量|套餐到期|过滤掉|到期|流量[:：]|官网|重置|联系客服|过期/i.test(n) &&
        n.indexOf(',') === -1)
    } catch (e) { nodeList = [] }
  }

  async function loadDevHosts() {
    const r = await sh(CURL + ' -s --max-time 4 ' + API + '/connections', 10000)
    try {
      const d = JSON.parse(r.content || '{}')
      const m = {}
      ;(d.connections || []).forEach(c => {
        const md = c.metadata || {}
        if (!md.sourceIP || !md.host) return
        if (!m[md.sourceIP]) m[md.sourceIP] = []
        if (m[md.sourceIP].indexOf(md.host) === -1 && m[md.sourceIP].length < 3) m[md.sourceIP].push(md.host)
      })
      devHosts = m
    } catch (e) { devHosts = {} }
  }

  function policyOptions(cur) {
    const isGroup = GROUPS.indexOf(cur) > -1
    const isNode = !isGroup && cur !== '' && cur !== 'DIRECT'
    const o = []
    o.push('<option value=""' + (cur === '' ? ' selected' : '') + '>跟随默认</option>')
    o.push('<option value="DIRECT"' + (cur === 'DIRECT' ? ' selected' : '') + '>直连</option>')
    o.push('<optgroup label="策略组">' + GROUPS.map(g =>
      '<option value="' + esc(g) + '"' + (g === cur ? ' selected' : '') + '>' + esc(g) + '</option>').join('') + '</optgroup>')
    if (nodeList.length) {
      const extra = (isNode && nodeList.indexOf(cur) === -1)
        ? '<option value="' + esc(cur) + '" selected>' + esc(cur) + '（已失效）</option>' : ''
      o.push('<optgroup label="单独节点">' + extra + nodeList.map(n =>
        '<option value="' + esc(n) + '"' + (n === cur ? ' selected' : '') + '>' + esc(n) + '</option>').join('') + '</optgroup>')
    } else if (isNode) {
      o.push('<option value="' + esc(cur) + '" selected>' + esc(cur) + '</option>')
    }
    return o.join('')
  }

  async function scanDevices() {
    const r = await sh("ip neigh show dev br0 2>/dev/null | awk '/lladdr/ {print $1\"|\"$3}'", 10000)
    const map = {}
    ;(r.content || '').split('\n').forEach(l => {
      const p = l.trim().split('|')
      if (p.length < 2) return
      if (!/^\d+\.\d+\.\d+\.\d+$/.test(p[0])) return
      map[p[1].toLowerCase()] = p[0]
    })
    return map
  }

  // 官方后台有主机名，通过 zreq 直连 goform 接口取（自动登录 + 签名）
  async function loadStations() {
    const r = await sh(ZREQ + ' -params "cmd=station_list&multi_data=1" -json', 20000)
    try {
      const d = JSON.parse(r.content || '{}')
      const m = {}
      ;(d.station_list || []).forEach(s => {
        if (!s || !s.mac_addr) return
        m[String(s.mac_addr).toLowerCase()] = {
          host: s.hostname || '',
          ip: s.ip_addr || ''
        }
      })
      return m
    } catch (e) {
      return {}
    }
  }

  let lastConf = ''
  let lastOnline = {}
  let devLoaded = false
  let confSnapshot = ''

  function buildDeviceList(stations) {
    const list = []
    const seen = {}
    lastConf.split('\n').map(s => s.trim()).filter(Boolean).forEach(line => {
      const p = line.split('|')
      if (p.length < 4) return
      const mac = p[0].toLowerCase()
      if (seen[mac]) return
      seen[mac] = 1
      const st = stations[mac] || {}
      list.push({
        mac: mac,
        ip: lastOnline[mac] || st.ip || p[1],
        alias: p[2] || st.host || '',
        policy: p[3],
        online: !!lastOnline[mac]
      })
    })
    const allMacs = Object.keys(lastOnline)
    Object.keys(stations).forEach(m => { if (allMacs.indexOf(m) === -1) allMacs.push(m) })
    allMacs.forEach(mac => {
      if (seen[mac]) return
      const st = stations[mac] || {}
      list.push({ mac: mac, ip: lastOnline[mac] || st.ip || '', alias: st.host || '', policy: '', online: !!lastOnline[mac] })
    })
    list.sort((a, b) => {
      if (a.online !== b.online) return a.online ? -1 : 1
      const na = parseInt((a.ip || '0').split('.').pop(), 10) || 0
      const nb = parseInt((b.ip || '0').split('.').pop(), 10) || 0
      return na - nb
    })
    devices = list
    renderDevices()
  }

  async function loadDevices() {
    // 先快速渲染（ARP 即可），主机名异步补充，避免慢接口阻塞整个列表
    const [confR, online] = await Promise.all([
      sh('cat ' + DIR + '/devices.conf 2>/dev/null; echo', 8000),
      scanDevices()
    ])
    lastConf = confR.content || ''
    confSnapshot = lastConf
    lastOnline = online || {}
    if (!dirty) buildDeviceList({})
    devLoaded = true

    loadNodeNames()
    loadDevHosts()
    loadStations().then(st => {
      if (!st || !Object.keys(st).length || dirty) return
      buildDeviceList(st)
    })
  }

  function renderDevices() {
    const box = $('km_devs')
    if (!box) return
    if (!devices.length) {
      box.innerHTML = '<div class="km-empty">没检测到设备，点「扫描设备」</div>'
    } else {
      box.innerHTML = devices.map((d, i) => {
        const hosts = devHosts[d.ip] || []
        const hint = hosts.length ? hosts.map(esc).join(' · ') : '暂无流量'
        return `
        <div class="km-dev${d.online ? '' : ' offline'}">
          <div class="km-dev-row">
            <input value="${esc(d.alias)}" data-di="${i}" placeholder="点击命名 · ${esc(String(d.mac).slice(-5))}" spellcheck="false" />
            <span class="km-ip">${esc(d.ip || '—')}</span>
            <select data-di="${i}">${policyOptions(d.policy || '')}</select>
            ${d.online ? '' : '<span class="km-dev-tag">离线</span>'}
            <button class="km-mini${armed === i ? ' armed' : ''}" data-ddel="${i}" title="移除">${armed === i ? '确认?' : '✕'}</button>
          </div>
          <div class="km-dev-hint">${hint}</div>
        </div>`
      }).join('')
    }
    const c = $('km_dev_cnt')
    if (c) c.textContent = devices.length ? devices.length + ' 台' : ''
  }

  function renderRules() {
    const box = $('km_rules')
    if (!box) return
    if (!rules.length) {
      box.innerHTML = '<div class="km-empty">还没有规则，套用模板或手动添加</div>'
    } else {
      box.innerHTML = rules.map((r, i) => `
        <div class="km-rule">
          <span class="km-idx">${i + 1}</span>
          <input value="${esc(r)}" data-i="${i}" spellcheck="false" />
          <button class="km-mini" data-a="up" data-i="${i}" title="上移">↑</button>
          <button class="km-mini" data-a="down" data-i="${i}" title="下移">↓</button>
          <button class="km-mini" data-a="del" data-i="${i}" title="删除">✕</button>
        </div>`).join('')
    }
    const c = $('km_rule_cnt')
    if (c) c.textContent = rules.length ? rules.length + ' 条' : ''
  }

  function renderDefOut() {
    const s = $('km_defout')
    if (!s) return
    const opts = GROUPS.concat(['DIRECT'])
    s.innerHTML = opts.map(g => '<option value="' + esc(g) + '"' + (g === defOut ? ' selected' : '') + '>' + esc(g) + '</option>').join('')
  }

  async function loadRules() {
    const [rulesR, defR] = await Promise.all([
      sh('cat ' + DIR + '/rules.conf 2>/dev/null', 8000),
      sh('cat ' + DIR + '/default_out.txt 2>/dev/null', 8000)
    ])
    const txt = (rulesR.content || '').trim()
    let all = txt ? txt.split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith('#')) : []
    // 兼容旧文件：把 MATCH 行提取为默认出口，从规则列表移除
    const m = all.filter(r => /^MATCH\b/i.test(r))
    if (m.length) {
      const t = m[m.length - 1].split(',').slice(1).join(',').trim()
      if (t) defOut = t
    }
    rules = all.filter(r => !/^MATCH\b/i.test(r))
    const dt = (defR.content || '').trim()
    if (dt && GROUPS.concat(['DIRECT']).indexOf(dt) > -1) defOut = dt
    renderRules()
    renderDefOut()
  }

  function buildDeviceArtifacts() {
    const grpNames = GROUPS.concat(['自动选择'])
    const map = {}
    const groups = []
    const out = []
    devices.forEach(d => {
      const p = (d.policy || '').trim()
      const ip = (d.ip || '').trim()
      if (!p || !ip) return
      if (!/^\d+\.\d+\.\d+\.\d+$/.test(ip)) return
      if (p === 'DIRECT' || grpNames.indexOf(p) > -1) {
        out.push('SRC-IP-CIDR,' + ip + '/32,' + p)
      } else {
        // 单独节点：provider 节点不能在 rules 里直接引用，需映射成专属组
        if (!map[p]) {
          const name = 'dev_' + (groups.length + 1)
          map[p] = name
          groups.push({ name: name, node: p })
        }
        out.push('SRC-IP-CIDR,' + ip + '/32,' + map[p])
      }
    })
    return { groups, rules: out }
  }

  async function applyAll() {
    if (!devLoaded) return createToast('设备列表还在加载，稍等一下再保存', 'red', 5000)

    // 加载之后文件被外部改过（另一页面 / 命令行 / 另一台设备），拒绝覆盖
    const curConf = await sh('cat ' + DIR + '/devices.conf 2>/dev/null; echo', 8000)
    if ((curConf.content || '').trim() !== confSnapshot.trim()) {
      return createToast('设备配置已被外部修改，请先点「放弃更改」重新加载，再重新修改保存', 'red', 9000)
    }

    // 覆盖前先备份，误操作可回滚
    await sh('mkdir -p ' + DIR + '/backup && cp ' + DIR + '/devices.conf ' + DIR + '/backup/devices.bak 2>/dev/null; cp ' + DIR + '/dev_rules.conf ' + DIR + '/backup/dev_rules.bak 2>/dev/null; echo ok', 10000)

    const art = buildDeviceArtifacts()

    const rulesTxt = rules.filter(r => r.indexOf(',') > -1).join('\n')
    const devTxt = devices.filter(d => d.mac)
      .map(d => [d.mac, d.ip || '', String(d.alias || '').replace(/\|/g, ''), d.policy || ''].join('|'))
      .join('\n')
    const grpTxt = art.groups
      .map(g => `  - name: ${g.name}\n    type: select\n    use: [sub]\n    filter: '^${yq(reEsc(g.node))}$'`)
      .join('\n')
    const devRuleTxt = art.rules.join('\n')

    const cmds = [
      "printf '%s' '" + toB64(rulesTxt + (rulesTxt ? '\n' : '')) + "' | base64 -d > " + DIR + '/rules.conf',
      "printf '%s' '" + toB64(devTxt + (devTxt ? '\n' : '')) + "' | base64 -d > " + DIR + '/devices.conf',
      "printf '%s' '" + toB64(grpTxt + (grpTxt ? '\n' : '')) + "' | base64 -d > " + DIR + '/dev_groups.yaml',
      "printf '%s' '" + toB64(devRuleTxt + (devRuleTxt ? '\n' : '')) + "' | base64 -d > " + DIR + '/dev_rules.conf',
      "printf '%s\\n' '" + defOut + "' > " + DIR + '/default_out.txt'
    ].join(' && ')

    createToast('正在写入配置…')
    const w = await sh(cmds, 25000)
    if (!w.success) return createToast('写入失败: ' + (w.content || '').slice(-120), 'red', 7000)

    markDirty(false)
    const rs = await act('应用配置', 'sh ' + SVC + ' restart', 120000)
    await new Promise(r => setTimeout(r, 2000))
    await loadNodes()
    await loadDevices()
    if (!rs.success) {
      createToast('启动失败，已保持未接管状态，请查看日志', 'red', 9000)
      await loadLog()
    }
  }

  function applyTpl(key) {
    rules = (TPL[key] || []).slice()
    if (key === 'global') defOut = GROUP
    if (key === 'direct') defOut = 'DIRECT'
    renderRules(); renderDefOut()
    markDirty()
    createToast('已套用模板，记得点「保存并应用」', 'green', 3500)
  }

  function addRule() {
    const inp = $('km_rule_new')
    const v = (inp.value || '').trim()
    if (!v) return
    if (v.indexOf(',') === -1) return createToast('规则至少要有逗号，如 DOMAIN-SUFFIX,a.com,' + GROUP, 'red', 5000)
    const target = v.split(',').pop().trim()
    if (BUILTIN.indexOf(target) === -1) {
      createToast('策略「' + target + '」不存在，可用：' + BUILTIN.join(' / '), 'red', 8000)
      return
    }
    rules.push(v)
    inp.value = ''
    renderRules()
    markDirty()
  }

  async function loadLog() {
    const r = await sh('tail -n 60 ' + DIR + '/mihomo.log', 10000)
    const el = $('km_log')
    if (el) { el.value = r.content || '（无日志）'; el.scrollTop = el.scrollHeight }
  }

  async function ensureSvc() {
    const r = await sh('[ -x ' + SVC + ' ] && echo y || echo n', 8000)
    if ((r.content || '').indexOf('y') > -1) return true
    createToast('首次使用，正在部署服务脚本…')
    const w = await sh("mkdir -p " + DIR + '/bin && printf \'%s\' \'' + SVC_B64 +
      "' | base64 -d > " + SVC + ' && chmod 777 ' + SVC + ' && echo done', 25000)
    return w.success && (w.content || '').indexOf('done') > -1
  }

  async function ensureBin() {
    const r = await sh('[ -x ' + DIR + '/bin/mihomo ] && echo y || echo n', 8000)
    if ((r.content || '').indexOf('y') > -1) return true

    createToast('首次安装需下载 20MB 内核，网速慢可能要几分钟，请勿关闭页面…', 'green', 8000)
    // 续传 + 重试：curl -C - 接着上次下，gzip -t 校验完整后才安装
    const w = await sh(
      'mkdir -p ' + DIR + '/bin && cd ' + DIR + ' && i=0; ' +
      'while [ $i -lt 3 ]; do ' +
      'i=$((i+1)); ' +
      CURL + ' -sL -C - --connect-timeout 15 --max-time 300 ' + BIN_URL + ' -o m.gz; ' +
      'if gzip -t m.gz 2>/dev/null; then ' +
      'gzip -df m.gz && mv m ' + DIR + '/bin/mihomo && chmod 777 ' + DIR + '/bin/mihomo && echo done; break; ' +
      'fi; ' +
      'sz=$(stat -c %s m.gz 2>/dev/null || echo 0); ' +
      '[ "$sz" -gt 20000000 ] && rm -f m.gz; ' +
      'done', 900000)
    return (w.content || '').indexOf('done') > -1
  }

  function bind() {
    $('km_btn_start').onclick = async () => {
      if (!(await sh('whoami')).content.includes('root')) return createToast('请先开启高级功能', 'red')
      if (!(await ensureSvc())) return createToast('部署服务脚本失败，请确认已开启高级功能', 'red', 7000)
      if (!(await ensureBin())) return createToast('下载内核失败，检查网络后重试', 'red', 8000)
      await act('启动', 'sh ' + SVC + ' start', 90000)
      await loadNodes(); await loadLog()
    }
    $('km_btn_stop').onclick = () => act('停止', 'sh ' + SVC + ' stop', 30000)
    $('km_btn_restart').onclick = async () => {
      await act('重启', 'sh ' + SVC + ' restart', 120000)
      await loadNodes(); await loadLog()
    }
    $('km_btn_install').onclick = () => act('更新内核',
      'mkdir -p ' + DIR + '/bin && cd ' + DIR + ' && ' + CURL + ' -sL --max-time 240 ' + BIN_URL +
      ' -o m.gz && gzip -df m.gz && mv m ' + DIR + '/bin/mihomo && chmod 777 ' + DIR + '/bin/mihomo', 300000)

    const BOOTCMD = 'sh ' + SVC + ' start'
    async function refreshBoot() {
      const r = await sh('grep -qxF "' + BOOTCMD + '" /sdcard/ufi_tools_boot.sh 2>/dev/null && echo y || echo n', 8000)
      const on = (r.content || '').indexOf('y') > -1
      const b = $('km_btn_boot')
      if (b) {
        b.textContent = on ? '开机自启 ✓' : '开机自启'
        b.dataset.on = on ? '1' : '0'
      }
      return on
    }
    $('km_btn_boot').onclick = async () => {
      const on = await refreshBoot()
      if (on) {
        await sh("sed -i '\\|" + BOOTCMD + "|d' /sdcard/ufi_tools_boot.sh", 10000)
        createToast('已取消开机自启', 'green', 3000)
      } else {
        await sh('grep -qxF "' + BOOTCMD + '" /sdcard/ufi_tools_boot.sh 2>/dev/null || echo "' + BOOTCMD +
          '" >> /sdcard/ufi_tools_boot.sh', 10000)
        createToast('已设置开机自启', 'green', 3000)
      }
      refreshBoot()
    }

    $('km_btn_sub').onclick = async () => {
      const url = ($('km_sub').value || '').trim()
      if (!/^https?:\/\/[^\s'"]+$/.test(url)) return createToast('订阅链接格式不对', 'red', 4000)
      if (!(await ensureSvc())) return createToast('部署服务脚本失败，请确认已开启高级功能', 'red', 7000)
      createToast('保存订阅并生成配置…')
      const r = await sh("printf '%s\\n' '" + url + "' > " + DIR + '/sub_url.txt && sh ' + SVC + ' conf', 20000)
      if (!r.success || /失败|错误/.test(r.content || '')) return createToast('生成失败: ' + (r.content || '').slice(-100), 'red', 6000)
      await act('重启', 'sh ' + SVC + ' restart', 120000)
      await loadNodes()
    }

    fillGroupSel()
    $('km_node').onchange = (e) => switchNode(e.target.value)
    $('km_btn_reload').onclick = () => loadNodes()
    $('km_btn_log').onclick = () => loadLog()

    $('km_defout').onchange = (e) => { defOut = e.target.value; markDirty() }
    $('km_tpl').onchange = (e) => { if (e.target.value) { applyTpl(e.target.value); e.target.value = '' } }
    $('km_btn_addrule').onclick = addRule
    $('km_rule_new').onkeydown = (e) => { if (e.key === 'Enter') addRule() }

    $('km_rules').oninput = (e) => {
      const inp = e.target.closest('input[data-i]')
      if (inp) { rules[parseInt(inp.dataset.i, 10)] = inp.value; markDirty() }
    }
    $('km_rules').onclick = (e) => {
      const b = e.target.closest('button[data-a]')
      if (!b) return
      const i = parseInt(b.dataset.i, 10)
      const a = b.dataset.a
      if (a === 'del') rules.splice(i, 1)
      else if (a === 'up' && i > 0) { const t = rules[i - 1]; rules[i - 1] = rules[i]; rules[i] = t }
      else if (a === 'down' && i < rules.length - 1) { const t = rules[i + 1]; rules[i + 1] = rules[i]; rules[i] = t }
      renderRules(); markDirty()
    }

    $('km_btn_scan').onclick = () => {
      if (dirty) return createToast('有未保存的改动，请先「保存并应用」或「放弃更改」', 'red', 5000)
      loadDevices()
    }
    $('km_devs').oninput = (e) => {
      const inp = e.target
      if (inp.tagName === 'INPUT' && inp.dataset.di != null) { devices[+inp.dataset.di].alias = inp.value; markDirty() }
    }
    $('km_devs').onchange = (e) => {
      const sel = e.target
      if (sel.tagName === 'SELECT' && sel.dataset.di != null) { devices[+sel.dataset.di].policy = sel.value; markDirty() }
    }
    $('km_devs').onclick = (e) => {
      const b = e.target.closest('button[data-ddel]')
      if (!b) return
      const i = +b.dataset.ddel
      if (armed === i) { devices.splice(i, 1); armed = -1; renderDevices(); markDirty() }
      else {
        armed = i
        renderDevices()
        createToast('再点一次确认移除该设备', 'red', 3000)
        setTimeout(() => { if (armed === i) { armed = -1; renderDevices() } }, 3000)
      }
    }

    $('km_btn_apply').onclick = () => applyAll()
    $('km_btn_revert').onclick = async () => {
      armed = -1
      markDirty(false)
      await loadRules(); await loadDevices()
      createToast('已恢复为当前生效的配置', 'green', 3000)
    }

    if (typeof collapseGen === 'function') {
      collapseGen('#collapse_KM_btn', '#collapse_KM', '#collapse_KM', (v) => {
        if (v === 'open') { refresh(); loadNodes(); loadRules(); loadDevices(); loadLog() }
      })
    }
    refresh()
    setTimeout(() => { loadNodes(); loadRules(); loadDevices(); loadLog(); refreshBoot() }, 1500)
  }

  for (let i = 0; i < 60; i++) {
    const anchor = document.querySelector('.kano_function_main.func_list_container')
    if (anchor) {
      if (!document.getElementById('KANO_MIHOMO')) {
        anchor.insertAdjacentHTML('afterend', HTML)
        bind()
      }
      return
    }
    await new Promise(r => setTimeout(r, 500))
  }
  console.warn('[Mihomo] 未找到挂载点 .func_list_container')
})()
</script>
<!-- [KANO_PLUGIN_END] Mihomo代理1.0.js -->
