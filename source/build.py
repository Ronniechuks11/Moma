import base64,json,os
r=lambda p:open(p,encoding='utf-8').read()
t=r('template.html')
cat=json.dumps(json.load(open('src/catalog.json')),separators=(',',':')).replace('</','<\\/')
imgs={os.path.splitext(f)[0]:base64.b64encode(open('img/'+f,'rb').read()).decode() for f in os.listdir('img')}
t=t.replace('/*CSS*/',r('src/styles.css')).replace('/*CATALOG*/',cat).replace('/*IMGDATA*/',json.dumps(imgs,separators=(',',':')))
t=t.replace('/*FX*/',r('src/fx.js').replace('</script','<\\/script')).replace('/*CORE*/',r('src/app.core.js')).replace('/*PAGES*/',r('src/app.pages.js'))
os.makedirs('dist',exist_ok=True);open('dist/index.html','w',encoding='utf-8').write(t);print(len(t))
