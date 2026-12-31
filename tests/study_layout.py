"""Check the article layout independently from grading and the verb database."""
from playwright.sync_api import sync_playwright
from local_site import load

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page()
    load(page)
    for width in (320, 375, 768, 1024, 1440, 1920):
        page.set_viewport_size({'width': width, 'height': 900})
        print(width, page.evaluate("""() => {
          const visualIds = [...Object.keys(guideTables), ...Object.keys(guidePatterns)];
          if (new Set(visualIds).size !== visualIds.length) throw Error('duplicate visual');
          const ids = new Set([...visualIds, ...Object.keys(lessons), 'basicOrder', 'parts', 'voice']);
          for (const id of ids) {
            location.hash = id;
            openPage();
            function check(ok, msg) { if (!ok) throw Error(id + ' ' + msg) }
            const article = document.querySelector('article');
            const body = $('.study');
            check(current === id && body, 'route');
            check(document.documentElement.scrollWidth <= innerWidth, 'overflow');
            if (innerWidth >= 1440) check(article.offsetWidth > 900 && article.offsetWidth <= 1040, 'width');
            const table = guideTables[id], pattern = guidePatterns[id];
            if (table) {
              const t = $('.guideTable');
              check(t.caption.innerText === table.title, 'caption');
              check(t.offsetWidth <= body.offsetWidth, 'table width');
              check(t.tBodies[0].rows.length === table.rows.length, 'row count');
              check([...t.rows].every(r => r.cells.length === table.columns.length), 'cell count');
              const stacked = !table.compact && body.offsetWidth <= 580;
              check(!!t.querySelector('.cellLabel').offsetWidth === stacked, 'mobile labels');
            }
            if (pattern) {
              check($('.guidePattern figcaption').innerText === pattern.title, 'pattern title');
              check(document.querySelectorAll('.patternRow').length === pattern.rows.length, 'pattern rows');
            }
            if ($('.comparison')) {
              const [a,b] = [...$('.comparison').children].map(x=>x.getBoundingClientRect());
              check(body.offsetWidth >= 720 ? a.right < b.left : a.bottom < b.top, 'comparison');
            }
            if ($('.selfCheck')) {
              const checkTop = $('.selfCheck').getBoundingClientRect().top;
              check(checkTop >= $('.selfCheck').previousElementSibling.getBoundingClientRect().bottom + 30, 'spacing');
            }
          }
          return ids.size;
        }"""))
    browser.close()
