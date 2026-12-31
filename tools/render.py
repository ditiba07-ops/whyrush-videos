import os,json,sys,subprocess,base64,concurrent.futures as cf
from playwright.sync_api import sync_playwright
TL=json.load(open('tl.json'));N=int(TL['end']*30)
def page(p):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page()
    pg.goto('file://'+os.path.abspath('page.html')+'');pg.evaluate("t=>{TL=t}",TL);pg.evaluate("document.fonts.load('800 50px Poppins')");return b,pg
G="t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.94)}"
def grab(pg,t):return base64.b64decode(pg.evaluate(G,t).split(',')[1])
def part(a):
    i,s,e=a
    with sync_playwright() as p:
        b,pg=page(p);f=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 20 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 p{i}.mp4'.split(),stdin=subprocess.PIPE)
        for n in range(s,e):f.stdin.write(grab(pg,n/30))
        f.stdin.close();assert f.wait()==0;b.close()
if __name__=='__main__':
    if sys.argv[1]=='t':
        from PIL import Image;import io
        ts=[float(x) for x in sys.argv[2:]]
        with sync_playwright() as p:
            b,pg=page(p);im=[Image.open(io.BytesIO(grab(pg,t))).resize((432,768)) for t in ts];c=(len(im)+1)//2
            o=Image.new('RGB',(432*c,1536));[o.paste(x,((k%c)*432,(k//c)*768)) for k,x in enumerate(im)];o.save('sheet.jpg')
    else:
        h=N//2
        with cf.ProcessPoolExecutor(2) as x:list(x.map(part,[(0,0,h),(1,h,N)]))
        open('l.txt','w').write("file 'p0.mp4'\nfile 'p1.mp4'\n");subprocess.check_call('ffmpeg -y -loglevel error -f concat -i l.txt -c copy silent.mp4',shell=True)
