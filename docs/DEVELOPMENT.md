# UFI-Mihomo 开发文档

面向想改代码、或想知道"为什么这么实现"的人。使用说明见 [README](../README.md)。

## 仓库结构

```
.
├── plugin_mihomo.js      # 插件模板（含 __SVC_B64__ 占位符，不能直接部署）
├── device_service.sh     # 设备侧服务脚本，构建时被内联进插件
├── build.py              # 把 service.sh 内联进模板，产出 dist/
├── install_plugin.py     # 通过 API 部署到设备（仅开发用）
├── ufi.py                # UFI-TOOLS API 客户端，含 kano-sign 签名实现
├── check_ui.js           # Chrome CDP 无头验证插件是否正常挂载
├── shot_preview.js       # 渲染 docs/screenshot.png
├── dist/                 # 构建产物（发布用）
└── docs/                 # 截图与本文档
```

## 构建

```bash
python build.py           # 产出 dist/Mihomo代理1.0.js（单文件，内联了 service.sh）
python install_plugin.py  # 部署到设备：192.168.0.1:2333
```

> 改完 `plugin_mihomo.js` 或 `device_service.sh` **必须重新 `build.py`**，否则部署出去的是带 `__SVC_B64__` 占位符的坏文件。

## 插件加载机制

UFI-TOOLS 把插件文本当 HTML 解析：

- `style` / `link` / `meta` 元素 → 复制到 `document.head`
- `script` 元素 → 提取 `textContent` 后新建 `<script>` 插入 head 执行

所以插件本质上是一段会被执行的自包含 HTML。核心能力是全局函数 `runShellWithRoot(cmd, timeout)`，它走 `POST /api/root_shell` 以 root 执行命令，返回 `{success, content}`。

UI 挂载点是 `.kano_function_main.func_list_container`（「功能列表」卡片），在它后面 `insertAdjacentHTML('afterend')` 插入一个 `div.kano_function_main`，即可获得和「设备监控」同款的卡片外观（橙色竖线、折叠方块、圆角深灰底）。

## API 签名

UFI-TOOLS 的 `/api/*` 需要三个头：

```
kano-t:   毫秒时间戳
authorization: SHA256(口令)
kano-sign: SHA256( SHA256(hmac[:8]) + SHA256(hmac[8:]) )
           hmac = HMAC_MD5("minikano" + METHOD + PATH + ts, "minikano_kOyXz0Ciz4V7wR0IeKmJFYFQ20jd")
```

`PATH` **不含 query**。`/api/proxy/{...}` 例外，用原始路径签名。

插件里不需要自己算签名——它跑在页面里，直接用 `runShellWithRoot` 即可。但设备端工具（`ufi_req` / `zreq`）也是现成的，见 UFI-TOOLS 的 `API_Doc.md` 第 4 节。

## 网络链路

```
下游设备 192.168.0.x
   ↓ WiFi
br0（mangle PREROUTING）
   ├─ TCP/UDP → TPROXY → 127.0.0.1:7893 (mihomo)
   └─ 回包 → DIVERT 链放行（-m socket 匹配已建立套接字）
        ↓ 规则匹配
   直连 sipa_eth8（蜂窝）  或  代理节点
```

## 关键实现点

1. **只接管 `br0`**
   这台设备的热点是桥接网卡，成员只有 `wlan0`。网上常见的 `ap+` / `wlan+` 写法在这里匹配不到任何流量。好处是本机流量完全不受影响。

2. **策略路由优先级**
   `ip rule add fwmark 1 lookup 100` 的优先级是 0，高于 Android 自带的
   `21000: from all iif br0 lookup sipa_eth8`。如果顺序反了，规则会被系统完全无视，表现为"规则都在但流量不动"。

3. **DIVERT 链**
   `-m socket` 匹配已经属于本地套接字的包，打标后放行。少了这一步，TPROXY 会把回包也劫持进去，导致连接建立后立刻卡死。

4. **断网保护**
   启动后先查 `providers/proxies` 的真实节点数，为 0 就立刻杀掉内核且**不加规则**。
   注意**不能看策略组**——订阅拉取失败时，组里会自动塞一个内置的 `COMPATIBLE` 节点，看起来"有节点"。

5. **停止顺序**
   先清 iptables 再杀进程。反过来的话，中间几百毫秒是全黑洞。

6. **避开 9090**
   该端口被中兴的 `com.zte.web` 占用，控制器改用 9099 且只监听 `127.0.0.1`。

7. **不开 DNS 劫持**
   靠 `sniffer` 从 TLS SNI / HTTP Host 还原域名。宁可牺牲部分 CDN 就近性，也不去动运营商的 53 端口。

8. **排除伪节点**
   机场会把「剩余流量：xx」「套餐到期」伪装成节点，被默认选中会直接断网。必须在 `proxy-groups` 的每个组上用 `exclude-filter` 正则排除——只在前端过滤不够，`url-test` 组会自己挑中延迟"最低"的伪节点。

9. **provider 节点不能在 rules 里直接引用**
   会报 `proxy [xxx] not found`：rules 在配置解析阶段就校验 target，而 provider 是**异步加载**的。
   解法是给每个被引用的节点生成一个只含它的 selector 组（`dev_N` + `filter`），规则引用这个组。组可以引用 provider（运行时解析），规则引用组（静态存在），两边都成立。

10. **`filter` 的正则方言**
    mihomo 用 Go 的 regexp2，**不支持 `\Q...\E`**，必须手动转义 `[.*+?^${}()|[\]\\]`；YAML 单引号串里的 `'` 要双写。

11. **iptables 协议名可能是数字**
    部分设备的 `iptables -L -n` 把 prot 列输出成 `6`/`17` 而不是 `tcp`/`udp`。用 `grep 'TPROXY'` 数，别用 `grep 'TPROXY.*tcp'`。

12. **保存必须是"读-改-写"全量覆盖**
    所以任何保存前都要确认读成功。`zreq` 拉主机名要 2-5 秒，如果页面加载未完成时点保存，会把空数组写进去，**清空全部设备策略**。现在有 `devLoaded` 标志拦截 + 覆盖前备份 + 文件快照比对三重保护。

## 按设备分流的设计

`devices.conf` 每行 `MAC|IP|别名|策略`，策略为空表示「跟随默认」。

采用**完全接管**语义——设备规则插在所有域名规则**之前**：

```yaml
rules:
  - SRC-IP-CIDR,192.168.0.110/32,dev_1   # 该设备所有流量走 dev_1，不看域名
  - SRC-IP-CIDR,192.168.0.137/32,DIRECT  # 该设备完全直连
  - GEOIP,CN,DIRECT
  - MATCH,节点选择                       # 未列设备走这里
```

代价是给设备指定出口后，它访问国内站也会绕代理。换来的是规则可维护——否则每台设备都要复制一份完整域名规则集。

设备身份用 **MAC**，IP 只是当前地址：打开插件时扫 `ip neigh show dev br0`，按 MAC 找到新 IP 并自动更正，避免 DHCP 漂移后规则指错人。

设备名来自官方后台：`zreq -params "cmd=station_list&multi_data=1" -json` 返回 `mac_addr / hostname / ip_addr`。dnsmasq 自己不写租约文件（`/data/misc/dhcp/` 是空的），所以这是唯一可靠来源。

## 设备侧文件

```
/data/kano_mihomo/
├── bin/mihomo        # 内核，v1.19.34 arm64
├── config.yaml       # 由 service.sh 生成，不要手改
├── country.mmdb      # GEOIP 数据
├── service.sh        # start / stop / restart / status / conf
├── sub_url.txt       # 订阅链接（单行）
├── rules.conf        # 域名规则，不含 MATCH
├── default_out.txt   # 默认出口
├── devices.conf      # 设备策略
├── dev_groups.yaml   # 单节点策略对应的 dev_N 组
├── dev_rules.conf    # 设备规则，target 已映射为 dev_N
└── backup/           # iptables / ip rule / 路由快照 + 每次保存前的配置备份
```

## 已知限制

- **只适配 `br0` 桥接热点**的机型。不同固件的热点网卡名可能不同，需要在 `service.sh` 的 `IFACE` 里改。
- **无守护进程**：内核崩溃而规则残留会导致下游断网，需手动 `service.sh stop`。
- **IPv6 不走代理**：`ipv6: false` 且只用 `iptables`，设备的 IPv6 流量完全绕过。
- 策略组固定为四个（`节点选择` / `自动选择` / `流媒体` / `AI`），不支持自定义新增。
- 只支持单条订阅。

## 回滚

```bash
sh /data/kano_mihomo/service.sh stop
iptables-restore < /data/kano_mihomo/backup/iptables.bak
```

彻底清理：`rm -rf /data/kano_mihomo`，并从「插件功能」里删除插件。
