<div align="center">

# UFI-Mihomo

**给随身 WiFi 装上一个会分流的透明代理 · 轻量方案**

UFI-TOOLS 插件 · 基于 [mihomo](https://github.com/MetaCubeX/mihomo) 内核

连接热点的所有设备自动走代理，支持按设备指定不同节点。

![platform](https://img.shields.io/badge/platform-Android%2013%2B%20%C2%B7%20arm64-34A853?style=flat-square&logo=android&logoColor=white)
![weight](https://img.shields.io/badge/weight-lightweight-22C55E?style=flat-square)
![core](https://img.shields.io/badge/core-mihomo%20v1.19.34-FF6B35?style=flat-square)
![plugin](https://img.shields.io/badge/plugin-UFI--TOOLS-2EA44F?style=flat-square)
![license](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

[特性](#特性) · [工作原理](#工作原理) · [兼容性](#兼容性) · [快速开始](#快速开始) · [常见问题](#常见问题) · [开发文档](docs/DEVELOPMENT.md)

</div>

> [!TIP]
> **一个文件就完成部署**
>
> 导入 `Mihomo代理1.0.txt`（**45 KB**）→ 填订阅 → 点「启动」。
> 设备自己下载 **20 MB** 内核、生成配置、接管热点，全程 3 步。
>
> 不用装客户端、不用刷机、不用电脑常开。装完占用：插件 45 KB + 内核 57 MB。

![界面预览](docs/screenshot.png)

---

## 这是什么

中兴 F50 / U30 Air 这类随身 WiFi，本质是一台 Android 13 设备。装上 [UFI-TOOLS](https://github.com/kanoqwq/UFI-TOOLS) 之后可以拿到 root，但它本身不带代理能力。

这个插件把 mihomo 内核跑在这台设备上，用 **TPROXY 透明代理**接管热点流量。效果是：

- 手机、电脑、电视连上热点就自动走代理，**不用在每台设备上装客户端、配订阅**
- 可以做**按设备分流**：电视走流媒体节点、电脑走默认节点、IoT 设备完全直连
- 设备侧零配置，换设备连上就来

和刷 OpenWrt 相比，不需要动分区表、不丢官方功能（短信、流量统计、锁频段都还在）。

## 为什么选它

能翻墙的方案很多。这个项目的定位很单一：**轻量** —— 把资源占用和配置成本压到最低。

| 对比项 | **UFI-Mihomo** | 功能完整的方案 |
|---|---|---|
| 插件体积 | **45 KB，单文件** | 需导入组件包 |
| 装完占用 | 45 KB + 内核 57 MB | 约 280 MiB |
| 安装步骤 | 导入 txt → 填订阅 → 点启动 | 下载组件包 → 导入 → 安装 → 迁移配置 |
| 接管范围 | TPROXY，仅热点下游 | TPROXY + TUN，全设备 |
| 配置入口 | 插件卡片内，全中文 | 独立 Web 面板 |

### 三个真正有用的点

**1. 装得下**

F50 这类设备的 `/data` 经常只剩几百 MB，装个 280 MiB 的组件包是有心理负担的。这里一个 45 KB 的 txt 加 57 MB 内核就完事，剩下的空间还能装别的。

**2. 每台设备可以指定到「具体节点」**

不只是「这台走不走代理」，而是「这台走香港-优化3」。

```
客厅电视  → 流媒体组       （看 Netflix）
我的电脑  → 日本JP-HY2     （直接指定节点）
iPhone    → 直连           （不走代理）
访客设备  → 默认出口       （跟随全局）
```

电视要美国 IP 看奈飞、电脑要日本 IP 跑模型，各走各的，互不干扰。

**3. 不用人肉认设备**

MAC 地址认不出是谁，但 `iPhone-15`、`MacBook-Pro`、`客厅电视` 一眼就知道。主机名从官方后台自动读出来，不用手动备注；每台设备下面还会显示它最近访问的域名（看到 `netflix.com` 就知道是哪台）。

### 它不做什么

先把边界说清楚，免得你装完才发现不够用：

- ❌ 不支持 TUN 模式
- ❌ 不支持 IPv6（设备的 IPv6 流量会绕过代理直连）
- ❌ 只支持单条订阅
- ❌ 没有内置面板（看不到节点延迟、实时流量）
- ❌ 策略组固定为四个

如果你需要上面这些，[Chunlion/ufi-mihomo](https://github.com/Chunlion/ufi-mihomo) 是更完整的选择。这个项目只想做一件事：**装完就不用管**。

## 特性

| 能力 | 说明 |
|---|---|
| **全局透明代理** | TPROXY 接管热点下游全部 TCP/UDP，无需逐台配置 |
| **按设备分流** | 每台设备独立出口：某个节点组、某个具体节点、或完全直连 |
| **设备自动识别** | 从官方后台读出主机名（`iPhone-15`、`MacBook-Pro`），并显示最近访问的域名辅助辨认 |
| **分流规则可视化** | 套用模板、逐条增删改、上下移动排序，保存后自动重启生效 |
| **订阅管理** | 粘贴订阅链接即可，节点分组切换即时生效 |
| **断网保护** | 订阅拉取失败时**主动放弃接管**，不会把全家网络搞挂 |
| **开机自启** | 一键写入启动脚本，重启后自动恢复 |
| **单文件交付** | 一个 45KB 的 txt 导入即用，设备侧脚本内核自动部署 |

## 工作原理

```mermaid
flowchart LR
    Client["下游设备<br/>192.168.0.x"] -->|WiFi| BR["br0<br/>mangle PREROUTING"]
    BR -->|"TPROXY<br/>mark 0x1"| MH["mihomo<br/>:7893"]
    BR -.->|"建立后回包<br/>DIVERT 放行"| BR

    MH --> RULE{"规则匹配"}
    RULE -->|"境外 / 指定域名"| PROXY["代理节点"]
    RULE -->|"GEOIP,CN"| DIRECT["sipa_eth8 直连"]
    RULE -->|"指定设备"| DEV["dev_N 专属组"]

    PROXY --> NET((互联网))
    DIRECT --> NET
    DEV --> NET
```

设备端只做一件事：把 `br0` 进来的包标记后丢给本地 `7893`。**分流逻辑全在 mihomo 里**，改规则不用碰 iptables。

## 兼容性

| 项 | 要求 |
|---|---|
| 设备 | 中兴随身 WiFi / 展锐 Android 设备，**arm64** |
| 系统 | Android 13 及以上 |
| UFI-TOOLS | **完整版**（装在设备本体），已开启「高级功能」（root） |
| 热点 | 必须是 `br0` 桥接网卡 |

**已验证**：ZTE F50（MU300 / Android 13）

> PE 版（装在手机上远程管理）**不支持**，因为它无法在设备上执行命令。
> 热点网卡不是 `br0` 的机型需要改 `device_service.sh` 里的 `IFACE`，暂未适配。

## 快速开始

### 1. 导入插件

下载 [Releases](../../releases/latest) 里的 `Mihomo代理1.0.txt`，然后在 UFI-TOOLS 里：

**「插件功能」→「添加插件(.txt文件)」→ 选择该文件 → 提交 → 刷新页面（Ctrl+F5）**

### 2. 填订阅

卡片「订阅」区粘贴 Clash 订阅链接 → 点「保存并更新」。

> 只支持 Clash / Clash Meta 格式。V2Ray 的 `vmess://` 订阅需先在机场后台切换格式。

### 3. 启动

点「启动」。首次会自动下载内核（约 20MB，直连 GitHub 可能较慢，**支持断点续传，失败了再点一次会接着下**），然后启动并接管流量。

状态变成 **「代理中 · N 连接」** 就成功了。最后建议点一下「开机自启」。

## 使用

### 分流规则

「默认出口」决定没匹配上的流量去向，下方列表按顺序匹配域名规则：

```
DOMAIN-SUFFIX,netflix.com,流媒体
DOMAIN-KEYWORD,openai,AI
GEOIP,CN,DIRECT
```

提供三个模板：国内直连·其余走代理 / 全部走代理 / 全部直连。规则里的策略只能填 `节点选择`、`流媒体`、`AI`、`DIRECT`，写错会直接拦下。

### 设备代理

列出所有连过的设备。每台可以设置：

- **跟随默认** —— 走默认出口和域名规则（推荐给手机、电脑）
- **直连** —— 这台设备完全不代理（IoT、打印机、摄像头）
- **指定组 / 指定节点** —— 这台设备的**所有流量**都走该出口

> 指定出口意味着这台设备访问国内站也会绕代理。适合电视盒子、游戏机这类用途固定的设备；手机不建议。

设备行下方的灰色小字是它最近访问的域名，用来认人 —— 看到 `netflix.com` 就知道是电视。

### 保存

所有修改都要点「保存并应用」才生效，会重启内核（约 3 秒断网）。有未保存改动时标题会亮起橙色圆点。

## 常见问题

<details>
<summary><b>启动失败，提示「订阅未加载到任何节点」</b></summary>

订阅链接打不开，或不是 Clash 格式。浏览器直接访问订阅链接，应该返回以 `proxies:` 开头的 YAML 文本。
</details>

<details>
<summary><b>启动失败，提示内核未监听</b></summary>

配置有问题。点「运行日志」看最后几行。**失败时不会接管流量**，所以不会影响正常上网。
</details>

<details>
<summary><b>设备能上网，但没走代理</b></summary>

热点网卡不是 `br0` 的机型不支持。看「运行日志」里有没有流量进入 —— 没有说明 TPROXY 没命中。
</details>

<details>
<summary><b>某台设备设了节点但没效果</b></summary>

检查该设备当前 IP 是否和列表一致。插件每次打开会按 MAC 自动纠正 IP，但如果你在别处改了 DHCP 而没打开过插件，规则会短暂指错人。
</details>

<details>
<summary><b>内核下载一直不动</b></summary>

直连 GitHub 被限速，常见 5-15 分钟。**再点一次「启动」会断点续传**。实在下不动就手动装：
把 [mihomo-linux-arm64](https://github.com/MetaCubeX/mihomo/releases) 放到设备的 `/data/kano_mihomo/m.gz`，然后
`cd /data/kano_mihomo && gzip -df m.gz && mkdir -p bin && mv m bin/mihomo && chmod 777 bin/mihomo`
</details>

<details>
<summary><b>想临时停掉但保留配置</b></summary>

点「停止」，规则立即清理，所有设备恢复正常直连。
</details>

## 从源码构建

```bash
python build.py           # 把 device_service.sh 内联进插件，产出 dist/
python install_plugin.py  # 推送到设备（需能访问 192.168.0.1:2333）
```

构建细节、插件加载机制、API 签名、以及十几个踩过的坑，都在 **[docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)**。

## 免责声明

本项目仅供学习与技术研究。请遵守所在地法律法规以及你所使用网络服务商的条款。

使用者需自行承担：订阅服务合规性、设备刷机风险、配置不当导致的网络中断。作者不对任何直接或间接损失负责。

**不要在未授权的网络环境中使用**，不要用于任何违法用途。

## License

[MIT](LICENSE)

## 致谢

- [mihomo](https://github.com/MetaCubeX/mihomo) —— 代理内核
- [UFI-TOOLS](https://github.com/kanoqwq/UFI-TOOLS) —— 设备管理框架、插件机制、`ufi_req` / `zreq` 工具
- [meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat) —— GEOIP 数据
