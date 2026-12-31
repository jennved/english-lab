from playwright.sync_api import sync_playwright
from local_site import load

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for width in [375,1440]:
        p=browser.new_page(viewport=dict(width=width,height=900))
        p.set_default_timeout(3500)
        load(p,'frontend/index.html#tenses')
        p.click('#verbInput')
        assert p.locator('#verbHits button').count()==22
        p.keyboard.type('zzz')
        assert p.is_visible('#verbMenu p')
        p.keyboard.press('Escape')
        assert p.input_value('#verbInput')=='work'
        p.keyboard.type('wr')
        assert p.locator('#verbHits button').count()==1
        p.fill('#verbInput','written')
        p.press('#verbInput','Enter')
        assert "He has written a letter." in p.inner_text('.timeGrid')
        assert "Он уже написал письмо." in p.inner_text('.timeGrid')
        p.click('.timeTile[href="#tense12"]')
        assert "written a letter" in p.inner_text('.cols')
        p.click('#verbInput')
        p.fill('#verbInput','плавать')
        p.click('[data-choice="swim"]')
        assert "swum in the lake" in p.inner_text('.cols')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        print(width,'OK')
        for period in range(3):
            for aspect in range(4):
                route=f'tense{period}{aspect}'
                p.evaluate('id => location.hash=id',route)
                p.wait_for_function('id => current===id',arg=route)
                p.click('[data-w="write"]')
                assert p.locator('.scheme .eg .v').all_text_contents()==p.locator('.box .ex .v').evaluate_all('els=>[els[0],els[2],els[1]].map(x=>x.textContent)')
                assert 'письмо' in p.inner_text('.scheme')
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
                p.click('[data-w="work"]')
                assert 'письмо' not in p.inner_text('.scheme')
        p.close()
