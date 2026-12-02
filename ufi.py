#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""UFI-TOOLS API client with kano-sign signature."""
import sys, os, json, time, hmac, hashlib, urllib.request, urllib.error, io

HOST = os.environ.get("KANO_HOST", "http://192.168.0.1:2333")

# 口令哈希（SHA256(明文口令)）。不入库，按以下顺序取：
# 1. 环境变量 KANO_AUTH
# 2. 同目录下的 .kano_auth 文件（已在 .gitignore 中忽略）
AUTH = os.environ.get("KANO_AUTH", "")
if not AUTH:
    _p = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".kano_auth")
    if os.path.exists(_p):
        AUTH = open(_p, encoding="utf-8").read().strip()
if not AUTH:
    raise SystemExit("缺少口令哈希：设置环境变量 KANO_AUTH，或在本目录创建 .kano_auth 文件")

SECRET = b"minikano_kOyXz0Ciz4V7wR0IeKmJFYFQ20jd"

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")


def sign(method, path, ts):
    raw = ("minikano" + method + path + str(ts)).encode()
    h = hmac.new(SECRET, raw, hashlib.md5).digest()
    s1 = hashlib.sha256(h[:8]).digest()
    s2 = hashlib.sha256(h[8:]).digest()
    return hashlib.sha256(s1 + s2).hexdigest()


def request(method, path, body=None, timeout=60, raw_path=None, extra_headers=None):
    ts = int(time.time() * 1000)
    headers = {
        "kano-t": str(ts),
        "kano-sign": sign(method, raw_path or path, ts),
        "authorization": AUTH,
        "Content-Type": "application/json",
    }
    if extra_headers:
        headers.update(extra_headers)
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(HOST + path, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "replace")
    except Exception as e:
        return 0, str(e)


def sh(cmd, timeout=15000):
    """Run a root shell command, return (ok, content)."""
    st, txt = request("POST", "/api/root_shell", {"command": cmd, "timeout": timeout},
                      timeout=timeout / 1000 + 30)
    try:
        d = json.loads(txt)
    except Exception:
        return False, "HTTP %s: %s" % (st, txt[:300])
    if "error" in d:
        return False, d["error"]
    return True, d.get("result", "")


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "sh":
        ok, out = sh(sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 15000)
        print("[%s]" % ("ok" if ok else "FAIL"))
        print(out)
    elif len(sys.argv) >= 2:
        m = sys.argv[1]
        p = sys.argv[2]
        b = json.loads(sys.argv[3]) if len(sys.argv) > 3 else None
        st, txt = request(m, p, b)
        print("HTTP", st)
        print(txt[:4000])
    else:
        print("usage: ufi.py sh '<cmd>' | ufi.py GET /api/version_info")
