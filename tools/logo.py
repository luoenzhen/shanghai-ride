"""The mark: a wheel with the Lujiazui skyline above the axle and spokes below it, like a reflection on the river.
Writes site/assets/logo.svg (mark alone), logo_icon.svg (favicon), icon-180.png / icon-512.png (home screen) through Chromium."""
import math, subprocess, os, sys
def mark(ring="url(#lg)", city="#fff4e2", spoke="#ffb347"):
    cx, cy, hy = 50, 50, 57; R = 36.5; s = []
    for k in range(9):   # spokes, from the axle to the rim
        a = math.radians(12+k*156/8); dx, dy = math.cos(a), math.sin(a); oy = hy-cy; b = oy*dy; t = -b+math.sqrt(b*b-(oy*oy-R*R)); s.append(f"M{cx+dx*7.5:.1f} {hy+dy*7.5:.1f}L{cx+dx*(t-.2):.1f} {hy+dy*(t-.2):.1f}")
    sky = ("M15.5 54.6V47h5v-4.5h5.5V54.6z"                                   # low blocks on the left
           "M75 54.6V41.5h4.6V46h5V54.6z"
           "M56 54.6l.8-29.2 1.5-2.6h1.5l.4 4.3h2.6l.4-4.3h1.4l1.4 2.6.8 29.2z"   # tower with an opening near the top
           "M69.2 54.6c-.4-13 .2-24.500 2.300-35.600 2.100-1.700 3.600-1.200 4.200.6 .2 11.200.5 23.800-.7 35z"   # twisting tower
           "M46.300 54.600V34.500l1.300-1.700v-3.200l1.300-2.100 1.300 2.100v3.200l1.300 1.700v20.100z")
    pearl = '<path d="M35.700 12.500h1.200l.9 42.100h-3z"/><circle cx="36.300" cy="23.300" r="2.500"/><circle cx="36.300" cy="31.200" r="5"/><circle cx="36.300" cy="46.200" r="6.600"/><path d="M31.900 47.500l-3.600 7.100h2.800l3-5zM40.700 47.500l3.600 7.100h-2.800l-3-5z"/>'
    return (f'<circle cx="50" cy="50" r="42.500" fill="none" stroke="{ring}" stroke-width="7.500"/>'
            f'<g fill="{city}"><path d="{sky}"/>{pearl}</g><path d="M14.200 57h71.600" stroke="{city}" stroke-width="2.200" stroke-linecap="round"/>'
            f'<g class="sp"><path d="{"".join(s)}" stroke="{spoke}" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="50" cy="57" r="5" fill="{spoke}"/></g>')
G = '<defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc65c"/><stop offset=".55" stop-color="#f4743b"/><stop offset="1" stop-color="#d8352a"/></linearGradient></defs>'
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../site/assets/")
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 3 94 94">{G}{mark()}</svg>'
small = ('<circle cx="50" cy="50" r="40" fill="none" stroke="#fff4e2" stroke-width="9"/><g fill="#fff4e2"><path d="M34.500 15h4l1.500 42h-7z"/><circle cx="36.500" cy="31" r="6.500"/><circle cx="36.500" cy="47" r="8.500"/><path d="M54 58l1.500-31 4-4h3l4 4 1.500 31zM71 58c-.5-9 0-16 2-24 3-2 5-1 6 2l1 22z"/></g>'
         '<path d="M12 60h76" stroke="#fff4e2" stroke-width="5"/><path d="M50 62L30 80M50 62v26M50 62l20 18" stroke="#ffd08a" stroke-width="5" stroke-linecap="round"/>')
bg = '<defs><linearGradient id="b" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#f58a3c"/><stop offset="1" stop-color="#c2281f"/></linearGradient></defs>'
fav = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">{bg}<rect width="100" height="100" rx="23" fill="url(#b)"/><g transform="translate(50 50) scale(.84) translate(-50 -50)">{small}</g></svg>'
app = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">{bg}<rect width="100" height="100" fill="url(#b)"/><g transform="translate(50 50) scale(.80) translate(-50 -50)">{mark("#fff4e2","#fff4e2","#ffd79a")}</g></svg>'
open(S+"logo.svg","w").write(svg); open(S+"logo_icon.svg","w").write(fav); open(S+"_app.svg","w").write(app)
js = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();for(const n of [180,512]){const p=await b.newPage({viewport:{width:n,height:n}});await p.setContent('<body style=\"margin:0\">'+require('fs').readFileSync(process.argv[1]+'_app.svg','utf8').replace('<svg','<svg style=\"display:block\" width='+n+' height='+n));await p.screenshot({path:process.argv[1]+'icon-'+n+'.png'})}await b.close()})()"
subprocess.run(["node","-e",js,S],check=True); os.remove(S+"_app.svg")
