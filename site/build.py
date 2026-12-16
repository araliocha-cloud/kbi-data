# wbn-embed.js 에서 아임웹 코드 위젯 HTML을 만든다.
import re
js=open('wbn-embed.js').read()
js=re.sub(r'^/\*.*?\*/\n','',js,flags=re.S)
assert '//' not in re.sub(r'https?://','',js)
base=lambda a: '<div id="wbn-news"'+a+' data-lang="ko"></div>\n<script>\n'+js+'</script>\n'
open('wbn-widget-kbri.html','w').write(base(' data-theme="dark"'))
light=base('')
open('wbn-widget-light.html','w').write(light)
k=light.replace("acc: '#a5321e', link: '#a5321e'","acc: '#8a6a2f', link: '#8a6a2f'").replace("(dark ? '56px 24px 72px' : '0')","(dark ? '56px 24px 72px' : '28px 18px 40px')")
old="""font: '"나눔고딕",NanumGothic,"Apple SD Gothic Neo","Malgun Gothic",sans-serif' };"""
assert old in k and '#8a6a2f' in k
open('wbn-widget-kooba.html','w').write(k.replace(old,"font: 'inherit' };"))
