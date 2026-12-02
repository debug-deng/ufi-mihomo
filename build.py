# -*- coding: utf-8 -*-
"""把 device_service.sh 内联进插件，产出单文件交付物 dist/Mihomo代理1.0.js"""
import base64, os

root = os.path.dirname(os.path.abspath(__file__))
tpl_p = os.path.join(root, 'plugin_mihomo.js')
svc_p = os.path.join(root, 'device_service.sh')

tpl = open(tpl_p, encoding='utf-8').read()
svc = open(svc_p, 'rb').read().replace(b'\r\n', b'\n')
b64 = base64.b64encode(svc).decode()

if '__SVC_B64__' not in tpl:
    raise SystemExit('模板里没有 __SVC_B64__ 占位符')

out = tpl.replace('__SVC_B64__', b64)

dist = os.path.join(root, 'dist')
os.makedirs(dist, exist_ok=True)
dst = os.path.join(dist, 'Mihomo代理1.0.js')
open(dst, 'w', encoding='utf-8', newline='\n').write(out)

print('built:', dst)
print('  plugin bytes:', len(out.encode('utf-8')))
print('  service.sh inline bytes:', len(b64))
