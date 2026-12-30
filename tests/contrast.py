"""Run with python tests/contrast.py using Playwright and Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
source = Path(__file__).resolve().parents[1] / 'prototypes/sidebar.html'
audit = """() => {
 const issues = new Set();
 function luminance(color){
   const [r,g,b]=color.match(/[0-9.]+/g).map(s=>Number(s)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
   return .2126*r+.7152*g+.0722*b;
 }
 function check(){
   for(const el of document.body.querySelectorAll('*')){
     if(!el.getClientRects().length || ![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
     let parent=el;
     while(parent && getComputedStyle(parent).backgroundColor==='rgba(0, 0, 0, 0)')parent=parent.parentElement;
     if(!parent)continue;
     const fg=getComputedStyle(el).color,bg=getComputedStyle(parent).backgroundColor;
     const [lo,hi]=[luminance(fg),luminance(bg)].sort((a,b)=>a-b);
     const ratio=(hi+.05)/(lo+.05);
     if(ratio<4.5)issues.add([el.tagName,el.className,fg,bg,ratio.toFixed(2)].join(' '));
   }
 }
 check();
 for(const field of document.querySelectorAll("input")){
   const color=getComputedStyle(field,"::placeholder").color;
   const bg=getComputedStyle(document.querySelector("aside")).backgroundColor;
   const [a,b]=[color,bg].map(luminance).sort((x,y)=>x-y);
   if((b+.05)/(a+.05)<4.5)issues.add("placeholder");
 }
 for(const id of Object.keys(titles)){
   location.hash=id;openPage();check();
   if(id==='tense10'){
     const tip=document.querySelector('.tip');
     tip.dispatchEvent(new MouseEvent('mouseover',{bubbles:true}));
     check();
     document.querySelector('#hint').hidden=true;
   }
 }
 return [Object.keys(titles).length,[...issues]];
}"""
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for width in (375,1440):
        for light in (False,True):
            page=browser.new_page(viewport=dict(width=width,height=920))
            page.set_content(source.read_text())
            if light: page.click('#theme')
            page.set_default_timeout(2500)
            page.click(".catalog a[href='#be']")
            page.click(".study .options button")
            page.hover(".study .options button")
            page.evaluate("document.querySelector('input').focus()")
            count, issues=page.evaluate(audit)
            print(width,light,count,issues)
            assert not issues
            page.close()
    browser.close()
