"""Check lessons, practice, feedback and retries without a Supabase connection."""
from playwright.sync_api import sync_playwright
from local_site import load

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    for width in (375, 1440):
        page = browser.new_page(viewport={"width":width, "height":880})
        page.set_default_timeout(5000)
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        load(page)
        if width == 1440:
            page.click("#theme")
        page.click('.catalog a[href="#nounNumber"]')
        page.get_by_role("button", name="Два", exact=True).click()
        page.get_by_role("button", name="child", exact=True).click()
        assert "Two children are asleep." in page.inner_text("#sample")
        page.click('footer a[href="#countability"]')
        assert "two coffees" in page.inner_text(".readingPair")
        assert "a piece of advice" in page.inner_text(".lessonNote")
        for lesson, drill in [
            ("countability", "nounPractice"),
            ("zeroArticle", "articlePractice"),
            ("usedTo", "constructionPractice"),
            ("wishIfOnly", "expressionPractice"),
            ("adjCompare", "adjectivePractice"),
            ("frequency", "adverbPractice"),
            ("conditionals", "conditionalPractice"),
        ]:
            page.evaluate('id => location.hash = id',lesson)
            page.click(f'.study a[href="#{drill}"]')
            page.wait_for_selector(".drill")
            page.evaluate("""id=>{
              const tasks=drills[id].tasks;
              const clickAnswer=(task,correct)=>{
                const buttons=[...document.querySelectorAll('.drill .options button')];
                const btn=buttons.find(b=>(b.textContent===task.answer)===correct);
                btn.click();
                if(!buttons.every(b=>b.disabled)||!$('#result').innerText.includes(task.explanation))throw Error('feedback');
                if(!lessons[task.lesson]||!$('#result a').href.endsWith('#'+task.lesson))throw Error('rule');
                if(document.documentElement.scrollWidth>innerWidth)throw Error('overflow');
                if($('.drill h2').textContent.includes('Без артикля'))throw Error('zero');
                $('.drill .cta').click();
              };
              tasks.forEach((task,i)=>clickAnswer(task,i!==1));
              if(!$('.drill h2').textContent.includes((tasks.length-1)+' из '+tasks.length))throw Error('score');
              $('#retry').click();
              clickAnswer(tasks[1],true);
              if($('#retry')||!$('.drill h2').textContent.includes('1 из 1'))throw Error('retry');
              $('#restart').click();
              if(!$('.drill .m').textContent.includes('1 из '+tasks.length))throw Error('restart');
            }""",drill)
        assert not errors, errors
        print(width, "OK")
        page.close()
