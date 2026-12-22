#!/usr/bin/env python3
"""يبني app.js وindex.html من ملفات الأقسام في src/ بترتيب أسمائها.
عدّل ملفات src/ وحدها، ثم شغّل: python3 build.py
- app.js ناتج للمراجعة والمقارنة، وindex.html هو ما يُنشر.
- الترتيب مهم: لا تغيّر الأرقام في أول أسماء الملفات إلا بعد التأكد أن لا شيفرة تعمل عند التحميل تعتمد على ما بعدها."""
import os, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
parts = sorted(f for f in os.listdir(os.path.join(here, 'src')) if f.endswith('.js'))
app = ''.join(open(os.path.join(here, 'src', f), encoding='utf8').read() for f in parts)
open(os.path.join(here, 'app.js'), 'w', encoding='utf8').write(app)
head = open(os.path.join(here, 'head.html'), encoding='utf8').read()
open(os.path.join(here, 'index.html'), 'w', encoding='utf8').write(head + '<script>\n' + app + '\n</script></body></html>')
r = subprocess.run(['node', '-e', "new Function(require('fs').readFileSync('app.js','utf8'))"], cwd=here)
print(('OK ' if r.returncode == 0 else 'SYNTAX ERROR ') + f'{len(parts)} أقسام، {app.count(chr(10))+1} سطراً')
sys.exit(r.returncode)
