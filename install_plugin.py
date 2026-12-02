# -*- coding: utf-8 -*-
"""把 Mihomo 代理插件追加进 custom_head（保留原有插件，先备份）"""
import ufi, json, re, sys, io, time

# 1. 取出现有插件文本
st, txt = ufi.request("GET", "/api/get_custom_head", timeout=30)
print("GET", st)
d = json.loads(txt)
old = d.get("text") or ""
open("custom_head.bak", "w", encoding="utf-8").write(old)
print("现有插件文本 %d 字节，已备份到 custom_head.bak" % len(old.encode("utf-8")))

# 2. 读出插件本体（构建产物，已内联 device_service.sh）
plugin = open("dist/Mihomo代理1.0.js", encoding="utf-8").read().strip()

# 3. 若已存在旧版本，先摘掉（按 START/END 成对块删除）
pat = re.compile(
    r"<!--\s*\[KANO_PLUGIN_START\]\s*Mihomo代理[^\n]*?-->[\s\S]*?"
    r"<!--\s*\[KANO_PLUGIN_END\]\s*Mihomo代理[^\n]*?-->\s*",
    re.S,
)
existed = bool(pat.search(old))
old = pat.sub("", old).rstrip()

# 4. 追加
new = (old + "\n\n" + plugin + "\n") if old else (plugin + "\n")
print("旧版本存在: %s, 提交长度 %d 字节" % (existed, len(new.encode("utf-8"))))

st, txt = ufi.request("POST", "/api/set_custom_head", {"text": new}, timeout=90)
print("POST", st, txt[:300])

# 5. 回读校验
time.sleep(1)
st, txt = ufi.request("GET", "/api/get_custom_head", timeout=30)
back = json.loads(txt).get("text") or ""
print("回读长度 %d" % len(back.encode("utf-8")))
print("包含 Mihomo代理: %s" % ("KANO_PLUGIN_START] Mihomo代理" in back))
print("插件块数量: %d" % back.count("KANO_PLUGIN_START"))
