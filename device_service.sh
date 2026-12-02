#!/system/bin/sh
# /data/kano_mihomo/service.sh
# mihomo 透明代理服务控制（仅接管 br0 入站，即热点下游设备）

DIR=/data/kano_mihomo
BIN=$DIR/bin/mihomo
CFG=$DIR/config.yaml
LOG=$DIR/mihomo.log
SUBF=$DIR/sub_url.txt
API=127.0.0.1:9099
TPORT=7893
REDIR=7892
MARK=1
TBL=100
IFACE=br0
CURL=/data/data/com.minikano.f50_sms/files/curl
JQ=/data/data/com.minikano.f50_sms/files/jq

is_running() {
    ps -ef 2>/dev/null | grep -v grep | grep -q "mihomo -d" && return 0
    return 1
}

port_ready() {
    ss -ltn 2>/dev/null | grep -q ":$TPORT " && return 0
    return 1
}

ensure_geo() {
    if [ -s "$DIR/country.mmdb" ] || [ -s "$DIR/geoip.dat" ]; then
        return 0
    fi
    echo "首次运行，下载地理数据..."
    "$CURL" -sL --max-time 90 \
        https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/country.mmdb \
        -o "$DIR/country.mmdb" 2>/dev/null
    if [ -s "$DIR/country.mmdb" ]; then
        echo "地理数据就绪（国内直连生效）"
    else
        rm -f "$DIR/country.mmdb"
        echo "地理数据下载失败，本次改为全量代理"
    fi
}

gen_config() {
    [ -f "$SUBF" ] || { echo "未配置订阅链接"; return 1; }
    SUBURL=$(head -n1 "$SUBF" | tr -d '\r\n')
    [ -n "$SUBURL" ] || { echo "订阅链接为空"; return 1; }

    mkdir -p "$DIR/provider"

    # 设备规则：由插件预先生成（单节点已被映射为 dev_N 组）
    # 原因：provider 里的节点无法在 rules 中直接引用，会报 proxy not found
    DEV_RULES=""
    if [ -s "$DIR/dev_rules.conf" ]; then
        DEV_RULES=$(grep -v '^[[:space:]]*$' "$DIR/dev_rules.conf" | sed 's/^[[:space:]]*/  - /')
    fi

    # 设备专用组：每个被单独引用的节点生成一个只含该节点的 selector
    DEV_GROUPS=""
    if [ -s "$DIR/dev_groups.yaml" ]; then
        DEV_GROUPS=$(cat "$DIR/dev_groups.yaml")
    fi

    # 默认出口（替代 MATCH 的手工维护）
    DEFOUT=$(head -n1 "$DIR/default_out.txt" 2>/dev/null | tr -d '\r\n')
    [ -n "$DEFOUT" ] || DEFOUT="节点选择"

    if [ -s "$DIR/rules.conf" ]; then
        # 用户自定义规则：每行一条，跳过空行与 # 注释，统一加列表前缀
        RULES=$(grep -v '^[[:space:]]*$' "$DIR/rules.conf" \
                | grep -v '^[[:space:]]*#' \
                | sed 's/^[[:space:]]*/  - /')
        [ -n "$RULES" ] || RULES='  - MATCH,节点选择'
    elif [ -s "$DIR/country.mmdb" ] || [ -s "$DIR/geoip.dat" ]; then
        RULES='  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,节点选择'
    else
        RULES='  - MATCH,节点选择'
    fi

    # 没有 MATCH 兜底就自动补上，出口取「默认出口」设置
    if ! printf '%s\n' "$RULES" | grep -qi '^[[:space:]]*-[[:space:]]*MATCH'; then
        RULES="$RULES
  - MATCH,$DEFOUT"
    fi

    if [ -n "$DEV_RULES" ]; then
        RULES="$DEV_RULES
$RULES"
    fi

    cat > "$CFG" <<EOF
log-level: info
mode: rule
ipv6: false
tproxy-port: $TPORT
allow-lan: true
bind-address: "*"
external-controller: $API
secret: ""
geodata-mode: false
geo-auto-update: false
unified-delay: true
tcp-concurrent: true
find-process-mode: "off"

profile:
  store-selected: true
  store-fake-ip: false

sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: false
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443]

dns:
  enable: false

proxy-providers:
  sub:
    type: http
    url: "$SUBURL"
    interval: 3600
    path: ./provider/sub.yaml
    header:
      User-Agent: ["clash.meta"]
    health-check:
      enable: true
      url: http://www.gstatic.com/generate_204
      interval: 300

proxy-groups:
  - name: 节点选择
    type: select
    use: [sub]
    exclude-filter: "剩余流量|套餐到期|过滤掉|到期|流量[:：]|官网|重置|联系客服"
  - name: 自动选择
    type: url-test
    use: [sub]
    exclude-filter: "剩余流量|套餐到期|过滤掉|到期|流量[:：]|官网|重置|联系客服"
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
  - name: 流媒体
    type: select
    use: [sub]
    exclude-filter: "剩余流量|套餐到期|过滤掉|到期|流量[:：]|官网|重置|联系客服"
  - name: AI
    type: select
    use: [sub]
    exclude-filter: "剩余流量|套餐到期|过滤掉|到期|流量[:：]|官网|重置|联系客服"
$DEV_GROUPS

rules:
$RULES
EOF
    return 0
}

apply_rules() {
    # 幂等：先清掉残留的同名规则，避免重复叠加
    clear_rules >/dev/null 2>&1

    ip rule add fwmark $MARK lookup $TBL 2>/dev/null
    ip route add local 0.0.0.0/0 dev lo table $TBL 2>/dev/null

    iptables -t mangle -N DIVERT 2>/dev/null
    iptables -t mangle -F DIVERT 2>/dev/null
    iptables -t mangle -A DIVERT -j MARK --set-mark $MARK
    iptables -t mangle -A DIVERT -j ACCEPT

    iptables -t mangle -A PREROUTING -p tcp -m socket -j DIVERT 2>/dev/null

    for net in 0.0.0.0/8 10.0.0.0/8 127.0.0.0/8 169.254.0.0/16 \
               172.16.0.0/12 192.168.0.0/16 224.0.0.0/4 240.0.0.0/4; do
        iptables -t mangle -A PREROUTING -d $net -j RETURN 2>/dev/null
    done

    iptables -t mangle -A PREROUTING -i $IFACE -p tcp -j TPROXY --on-port $TPORT --tproxy-mark $MARK
    iptables -t mangle -A PREROUTING -i $IFACE -p udp -j TPROXY --on-port $TPORT --tproxy-mark $MARK
    echo "规则已启用：$IFACE -> 127.0.0.1:$TPORT"
}

clear_rules() {
    # 用 while 反复删，确保重复叠加的历史规则也能清干净
    while iptables -t mangle -D PREROUTING -i $IFACE -p tcp -j TPROXY --on-port $TPORT --tproxy-mark $MARK 2>/dev/null; do :; done
    while iptables -t mangle -D PREROUTING -i $IFACE -p udp -j TPROXY --on-port $TPORT --tproxy-mark $MARK 2>/dev/null; do :; done
    while iptables -t mangle -D PREROUTING -p tcp -m socket -j DIVERT 2>/dev/null; do :; done
    for net in 0.0.0.0/8 10.0.0.0/8 127.0.0.0/8 169.254.0.0/16 \
               172.16.0.0/12 192.168.0.0/16 224.0.0.0/4 240.0.0.0/4; do
        while iptables -t mangle -D PREROUTING -d $net -j RETURN 2>/dev/null; do :; done
    done
    iptables -t mangle -F DIVERT 2>/dev/null
    iptables -t mangle -X DIVERT 2>/dev/null
    ip rule del fwmark $MARK lookup $TBL 2>/dev/null
    ip route flush table $TBL 2>/dev/null
}

start() {
    ensure_geo
    if is_running; then
        port_ready && apply_rules >/dev/null && echo "已在运行，规则已刷新" || echo "进程存在但端口未就绪"
        return 0
    fi
    gen_config || return 1

    cd "$DIR" || return 1
    nohup "$BIN" -d "$DIR" -f "$CFG" > "$LOG" 2>&1 &

    i=0
    while [ $i -lt 20 ]; do
        port_ready && break
        sleep 0.5
        i=$((i+1))
    done

    if ! port_ready; then
        echo "启动失败，内核未监听 :$TPORT"
        echo "--- 日志尾部 ---"
        tail -n 12 "$LOG" 2>/dev/null
        return 1
    fi

    # 关键保护：订阅没拉到真实节点就绝不上规则，否则下游全部断网
    # 注意不能看策略组，订阅失败时组里会有一个内置的 COMPATIBLE 节点
    cnt=""
    i=0
    while [ $i -lt 20 ]; do
        cnt=$("$CURL" -s --max-time 3 "$API/providers/proxies" 2>/dev/null | "$JQ" -r '.providers.sub.proxies|length' 2>/dev/null)
        [ -n "$cnt" ] && [ "$cnt" != "0" ] && [ "$cnt" != "null" ] && break
        sleep 1
        i=$((i+1))
    done

    if [ -z "$cnt" ] || [ "$cnt" = "0" ] || [ "$cnt" = "null" ]; then
        echo "订阅未加载到任何节点，已主动停止（避免下游设备断网）"
        echo "请检查订阅链接是否可访问、是否为 Clash 格式"
        echo "--- 日志尾部 ---"
        tail -n 12 "$LOG" 2>/dev/null
        pkill -f "mihomo -d" 2>/dev/null
        return 1
    fi

    apply_rules
    echo "已启动 (pid $(pgrep -f 'mihomo -d' | head -n1))，节点数 $cnt"
    return 0
}

stop() {
    clear_rules
    if is_running; then
        pkill -f "mihomo -d" 2>/dev/null
        sleep 1
        echo "已停止"
    else
        echo "未在运行（规则已清理）"
    fi
}

status() {
    if is_running; then
        echo "RUNNING"
    else
        echo "STOPPED"
    fi
    echo "tproxy_port=$TPORT"
    # 注意：部分 iptables 把协议显示成数字 6/17，不能用 tcp 关键字匹配
    echo "rules_tcp=$(iptables -t mangle -L PREROUTING -v -n 2>/dev/null | grep -c 'TPROXY')"
    if [ -f "$SUBF" ]; then
        echo "sub=$(head -n1 "$SUBF")"
    else
        echo "sub="
    fi
    if is_running; then
        echo "conns=$(curl -s --max-time 2 $API/connections 2>/dev/null | grep -o '\"id\"' | wc -l)"
    fi
}

case "$1" in
    start)  start ;;
    stop)   stop ;;
    restart) stop >/dev/null; sleep 1; start ;;
    status) status ;;
    conf)   gen_config && echo "配置已生成: $CFG" ;;
    *) echo "usage: $0 start|stop|restart|status|conf" ;;
esac
