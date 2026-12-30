from playwright.sync_api import sync_playwright
from local_site import load

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for width in (375,1440):
        page = browser.new_page(viewport=dict(width=width,height=900))
        page.set_default_timeout(2500)
        load(page,'frontend/index.html#tenses')
        assert page.locator('.timeTile').count()==12
        for subject, phrase in [('I','I am working'),('she','She has worked'),('they','They work every day')]:
            page.click(f'[data-p="{subject}"]')
            assert page.locator('.timeTile > strong + div + .translation + figure').count()==12
            assert {'I':'Я работаю','she':'Она работает','they':'Они работают'}[subject] in page.locator('.translation').nth(1).inner_text()
            assert phrase in page.inner_text('.timeGrid')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.click('.timeTile[href="#tense13"]')
        page.wait_for_selector('.timeFigure .duration')
        page.wait_for_selector('[data-p="they"][aria-pressed="true"]')
        page.close()
