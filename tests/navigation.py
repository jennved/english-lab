from playwright.sync_api import sync_playwright
from local_site import load

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page()
    page.set_default_timeout(4500)
    load(page)
    assert page.locator('nav a').count() == 5
    page.evaluate("storeSetting('saved',['builder','transform','saytell'])")
    page.reload()
    page.click('nav a[href="#saved"]')
    page.click('#page a[href="#voice"]')
    page.get_by_text("Пассивный", exact=True).click()
    for option, form in [('Обед','is prepared'),('Письма','are written'),('Окно','was opened')]:
        page.get_by_text(option,exact=True).click()
        assert form in page.inner_text('.study [aria-live] .line')
    page.evaluate("location.hash='order'")
    page.get_by_role("button", name="They", exact=True).click()
    page.get_by_role("button", name="Вопрос", exact=True).click()
    assert 'Do they work here?' in page.inner_text('.study [aria-live] .line')
    assert 'Они здесь работают?' in page.inner_text('.study [aria-live] .translation')
    page.click('a[href="#practice"].link')
    page.wait_for_selector('#answer')
    for old,new in [('builder','order'),('transform','voice'),('saytell','say')]:
        page.evaluate('id=>location.hash=id',old)
        page.wait_for_function('id=>current===id',arg=new)
        assert 'undefined' not in page.inner_text('#page')
    print('Navigation OK')
    browser.close()
