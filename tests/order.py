from playwright.sync_api import sync_playwright
from local_site import load

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for width in [375,1440]:
        page = browser.new_page(viewport={'width':width,'height':900})
        page.set_default_timeout(2500)
        load(page)
        page.click('.catalog a[href="#basicOrder"]')
        page.click('#reverse')
        assert page.inner_text('#translated') == 'Лео помогает Мии.'
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        for i in range(3):
            page.locator('#orderTasks button').nth(i).click()
            for moves, expected in [([], 'Поставьте'), ([0,1], 'Так тоже'), ([0,2], 'Верно')]:
                for pos in moves:
                    page.locator('#arrange button').nth(pos).click()
                page.click('#verify')
                assert expected in page.inner_text('#orderHint')
        page.close()
        print(width, 'OK')
    browser.close()
