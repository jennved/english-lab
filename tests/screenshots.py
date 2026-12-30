"""Regenerate README screenshots from the local frontend."""
from playwright.sync_api import sync_playwright
from local_site import ROOT, load

out = ROOT / 'docs' / 'screenshots'
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for name, route, width, height, light in [
        ('grammar', 'topics', 1440, 980, False),
        ('reflexive', 'reflexive', 1440, 900, False),
        ('voice-mobile', 'voice', 390, 844, True),
        ('pronouns', 'personal', 1440, 900, False),
        ('pronouns-mobile', 'possessives', 390, 844, True),
        ('word-order', 'basicOrder', 1440, 900, False),
        ('word-order-mobile', 'basicOrder', 390, 844, True),
        ('overview', 'tenses', 1440, 1000, False),
        ('overview-mobile', 'tenses', 375, 840, True),
        ('tenses', 'tense10', 1440, 1000, False),
        ('sentence', 'parts', 390, 844, False),
        ('lesson', 'ability', 390, 844, True),
    ]:
        page = browser.new_page(viewport={'width': width, 'height': height})
        page.set_default_timeout(4000)
        load(page, 'frontend/index.html#' + route)
        page.wait_for_function('id => current === id', arg=route)
        if light:
            page.click('#theme')
        if route == 'voice':
            page.get_by_text('Письма', exact=True).click()
            page.get_by_text('Пассивный', exact=True).click()
        if route == 'parts':
            page.click('#swap button:last-child')
        if route == 'ability':
            page.click('.study section:first-child button:nth-child(2)')
            page.click('.study section:last-child button:nth-child(2)')
        page.mouse.move(0, 0)
        page.evaluate('window.scrollTo(0,0)')
        page.screenshot(path=out / (name + '.png'), animations='disabled', full_page=True)
        page.close()
    browser.close()
