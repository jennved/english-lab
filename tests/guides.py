"""Check the lesson registry, rendering and grading in Chromium."""
from playwright.sync_api import sync_playwright
from local_site import load

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for width in (375, 1440):
        page = browser.new_page(viewport={'width':width,'height':900})
        page.set_default_timeout(4000)
        errors = []
        page.on('pageerror', lambda err: errors.append(str(err)))
        load(page)
        page.click('.catalog a[href="#personal"]')
        page.click('#page footer a.link')
        page.wait_for_selector('a[href="#reflexive"].link')
        print(width, page.evaluate("""()=>{
          const ids = new Set();
          const paths = groups.flatMap(group => Object.values(group[2]).flat());
          for(const g of guideRecords){
            const check=(ok,msg)=>{if(!ok)throw Error(g.id+' '+msg)};
            check(/^[a-z][a-zA-Z0-9]*$/.test(g.id)&&!ids.has(g.id),'id');
            ids.add(g.id);
            check(['draft','published'].includes(g.status),'status');
            if(g.status==='draft'){check(!paths.includes(g.id),'visible draft');continue}
            check(paths.filter(id=>id===g.id).length===1 && titles[g.id]===g.title,'menu');
            check(paths.includes(g.next),'next');
            check(g.review==='pending'||(g.review==='rule-checked'&&g.source),'review');
            check(!g.source||new URL(g.source).protocol==='https:','source');
            check(g.intro && g.title && g.examples.length>=2,'content');
            if(Object.keys(groups[1][2]).includes(g.section))check(g.card?.question&&g.card?.example,'catalog');
            const q=g.quiz;
            check(q.prompt.includes('___') && q.explanation && q.choices.length>=2 &&
              q.choices.includes(q.answer) && new Set(q.choices).size===q.choices.length,'quiz');
            route=g.id;lesson();
            const body = $('.study section:first-child'), quiz = $('.selfCheck');
            check(quiz === body.nextElementSibling && quiz.getBoundingClientRect().top >= body.getBoundingClientRect().bottom, 'quiz position');
            if(g.rule) check(body.textContent.includes(g.rule.text),'rule');
            if(g.source) check(document.querySelector('footer a[target="_blank"]')?.href===g.source,'source link');
            if(g.note) check($('.lessonNote').textContent.includes(g.note[3]),'note');
            if(g.note?.[4]) check($('.lessonNote a').href===g.note[4],'note link');
            for(const [i,e] of g.examples.entries()){
              check(e.label && e.line && e.translation && e.explanation,'example');
              if(g.reading){
                const pair = document.querySelectorAll(".readingPair")[i];
                check(pair.textContent.includes(e.translation),"reading");
                if(e.before) check(pair.textContent.includes(e.before),"story");
                if(g.headings) check(pair.querySelector('h2')?.textContent===e.label,'heading');
                if(e.contrast) check(pair.textContent.includes(e.contrast.translation),"pair");
              }else{
                selectVariant(i);
                check($('#sample').textContent.includes(e.translation),'translation');
                if(g.contexts){
                  selectContext(1);
                  check($("#sample").textContent.includes(e.contrast.translation),"contrast");
                  selectContext(0);
                }
              }
              check(document.documentElement.scrollWidth<=innerWidth,'overflow');
            }
            q.choices.forEach((v,i)=>{
              grade(i);
              if(v!==q.answer) check($('.question').textContent===q.prompt,'incorrect example');
              check($('#feedback').textContent.startsWith('Верно.')===(v===q.answer),'feedback');
            });
          }
          return ids.size;
        }"""))
        assert not errors, errors
        page.close()
    browser.close()
