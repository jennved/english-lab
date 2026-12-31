from playwright.sync_api import sync_playwright
from local_site import load

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for width in [375,1440]:
        p=browser.new_page(viewport=dict(width=width,height=900))
        p.set_default_timeout(3500)
        load(p,'frontend/index.html#tenses')
        p.click('.verbToggle')
        assert p.locator('#verbHits button').count()==22
        p.fill('#verbMenu input','written')
        p.press('#verbMenu input','Enter')
        assert "He has written a letter." in p.inner_text('.timeGrid')
        assert "Он уже написал письмо." in p.inner_text('.timeGrid')
        p.click('.timeTile[href="#tense12"]')
        assert "written a letter" in p.inner_text('.cols')
        p.click('.verbToggle')
        p.fill('#verbMenu input','плавать')
        p.click('[data-choice="swim"]')
        assert "swum in the lake" in p.inner_text('.cols')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        print(width,'OK')
