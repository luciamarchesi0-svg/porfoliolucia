#!/usr/bin/env python3
"""Generates the static HTML shells, sitemap and robots. Run: python3 build.py
Content lives in assets/js/*.js (catalog.js, translations.js, site.js) — pages render from it in the browser."""
import json, subprocess, os, textwrap
ORIGIN="https://luciamarchesi.com"
projects=json.loads(subprocess.check_output(["node","-e",'global.window={};require("./assets/js/catalog.js");console.log(JSON.stringify(window.LM_PROJECTS))'],text=True))
SCRIPTS=["site","translations","catalog","images","checkout-adapter","core","commerce","pages","boot"]
CSS=["design-tokens","base","layout","components","editorial","commerce","pages","responsive"]
def shell(path,root,page,title,desc,canon,extra="",img="images/duet/hero-desktop.webp"):
    css="\n".join(f'<link rel="stylesheet" href="{root}assets/css/{c}.css">' for c in CSS)
    js="\n".join(f'<script src="{root}assets/js/{s}.js"></script>' for s in SCRIPTS)
    html=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{ORIGIN}{canon}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Lucía Marchesi">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:url" content="{ORIGIN}{canon}"><meta property="og:image" content="{ORIGIN}/{img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#641E2C">
<link rel="icon" href="{root}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="{root}assets/fonts/newsreader-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{root}assets/fonts/inter-tight-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
{css}
{extra}
</head>
<body data-root="{root}" data-page="{page}"{{attrs}}>
<div id="app"></div>
<noscript><p style="padding:24px"><a href="{root}work/">Work</a> · <a href="{root}objects/">Objects</a> · <a href="{root}studies/">Studies</a> · <a href="{root}info/">Info</a> — JavaScript is needed to view this portfolio. <a href="mailto:luciamarchesi0@gmail.com">luciamarchesi0@gmail.com</a></p></noscript>
{js}
</body>
</html>
'''
    return html
def write(path,html):
    os.makedirs(os.path.dirname(path) or ".",exist_ok=True); open(path,"w").write(html)
urls=[]
def page(path,root,page,title,desc,canon,attrs="",pri="0.7"):
    write(path,shell(path,root,page,title,desc,canon).replace("{attrs}",attrs)); urls.append((canon,pri))
page("index.html","","home","Lucía Marchesi — Industrial & Product Design, Madrid","Independent industrial and product design practice in Madrid: objects, lighting and material exploration.","/","","1.0")
page("work/index.html","../","work","Work — Lucía Marchesi","Selected projects between brands, research and people.","/work/","","0.9")
page("work/project/index.html","../../","project","Project — Lucía Marchesi","Project case study.","/work/",' data-project=""',"0.1"); urls.pop()
page("objects/index.html","../","objects","Objects — Lucía Marchesi","Independent objects in development: DUET and GIRO.","/objects/","","0.9")
for o,d in (("duet","DUET — magnetic wooden objects for everyday gestures. In development."),("giro","GIRO — a wooden lamp that turns on with a gesture. In development.")):
    page(f"objects/{o}/index.html","../../","object",f"{o.upper()} — Objects — Lucía Marchesi",d,f"/objects/{o}/",f' data-object="{o}"',"0.8")
page("studies/index.html","../","studies","Studies — Lucía Marchesi","Material explorations: wood, additive manufacturing, composites and goldsmithing.","/studies/","","0.7")
page("info/index.html","../","info","Info — Lucía Marchesi","About, experience, education and contact — industrial and product designer in Madrid.","/info/","","0.7")
for p in projects:
    page(f"projects/{p['id']}.html","../","project",f"{p['title']} — Lucía Marchesi",(p['line'] or {}).get('en') or p['title'],f"/projects/{p['id']}.html",f' data-project="{p["id"]}"',"0.8")
# legacy URLs preserved as redirects to the new canonical routes
for old,new in (("studies.html","studies/"),("info.html","info/")):
    write(old,f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Lucía Marchesi</title><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="{ORIGIN}/{new}"><meta http-equiv="refresh" content="0;url={new}"><meta name="robots" content="noindex"></head><body><p><a href="{new}">Continue / Continuar →</a></p></body></html>\n')
write("404.html",shell("404.html","/","info","Page not found — Lucía Marchesi","Page not found.","/404.html").replace("{attrs}","").replace('data-page="info"','data-page="home"'))
sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.w3.org/2001/sitemap/0.9">\n'+"".join(f"<url><loc>{ORIGIN}{u}</loc><priority>{p}</priority></url>\n" for u,p in urls)+"</urlset>\n"
write("sitemap.xml",sm); write("robots.txt",f"User-agent: *\nAllow: /\nSitemap: {ORIGIN}/sitemap.xml\n")
print(len(urls),"pages")
