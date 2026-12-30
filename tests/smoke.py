from playwright.sync_api import sync_playwright
from local_site import load

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for width in (375,1440):
        errors = []
        page = browser.new_page(viewport={'width':width,'height':900})
        page.set_default_timeout(3000)
        page.on('pageerror', lambda error: errors.append(str(error)))
        load(page)
        page.click('.catalog a[href="#parts"]')
        page.click('#swap button:last-child')
        assert 'They read' in page.inner_text('#tokens')
        page.click('#theme')
        page.click('#save')
        page.reload()
        assert page.locator('body.light #save[aria-pressed=true]').count()
        page.click('nav a[data-group="3"]')
        page.fill('#lookup','written')
        page.click('#hits button')
        assert 'wrote' in page.inner_text('#sentence')
        page.click('#hits .link')
        page.click('[data-w="write"]')
        assert 'wrote' in page.inner_text('.cols')
        page.evaluate("location.hash='be'")
        page.click('.study section:last-child button:last-child')
        assert 'Верно' in page.inner_text('#feedback')
        assert not errors, errors
        page.close()
        print(width, 'OK')
    browser.close()
