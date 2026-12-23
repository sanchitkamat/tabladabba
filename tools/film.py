"""python3 film.py stills NAME t1 t2 ... | python3 film.py render NAME   (page must be served at :8123/_film.html)"""
import sys,base64,subprocess,cv2,numpy as np,os
from playwright.sync_api import sync_playwright
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
mode,name=sys.argv[1:3]; FPS=30
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A); pg=b.new_page(); pg.goto('http://localhost:8123/_film.html'); pg.wait_for_function('window.ready||window.err',timeout=90000); e=pg.evaluate('window.err'); assert not e,e
    dur=pg.evaluate(f'open_("{name}")'); dec=lambda d:base64.b64decode(d.split(',')[1])
    if mode=='stills':
        ims=[cv2.imdecode(np.frombuffer(dec(pg.evaluate(f'go({int(float(t)*FPS)},1)')),np.uint8),1) for t in sys.argv[3:]]
        ims=[cv2.resize(i,(800,450),interpolation=cv2.INTER_AREA) for i in ims]
        while len(ims)%3: ims.append(ims[0]*0)
        cv2.imwrite(f'/tmp/t/film_{name}.jpg',np.vstack([np.hstack(ims[i:i+3]) for i in range(0,len(ims),3)]))
    else:
        N=int(dur*FPS); o=f'/tmp/t/{name}.tmp.mp4'
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',str(FPS),'-i','-','-vf','scale=in_range=full:out_range=tv,format=yuv420p','-c:v','libx264','-crf','21','-preset','medium','-tune','animation','-color_range','tv',o],stdin=subprocess.PIPE)
        for k in range(N):
            ff.stdin.write(dec(pg.evaluate(f'go({k},1)')))
            if k%150==0: print(name,k,N,flush=True)
        ff.stdin.close(); assert ff.wait()==0; os.rename(o,f'/tmp/t/{name}.v.mp4'); print('done',name)
