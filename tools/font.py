import re
from fontTools import subset
from fontTools.ttLib import TTCollection
s=open('/home/claude/shanghai-ride/src/text.js').read(); ch=''.join(sorted(set(re.findall(r'[\u3000-\u9fff\uff00-\uffef]',s))))+'0123456789·骑行上海'
c=TTCollection('/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc'); f=c.fonts[2]; o=subset.Options(); o.flavor='woff2'; q=subset.Subsetter(o); q.populate(text=ch); q.subset(f); f.flavor='woff2'; f.save('/home/claude/shanghai-ride/site/assets/font/zh.woff2')
