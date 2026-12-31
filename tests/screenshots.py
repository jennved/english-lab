"""Regenerate README screenshots from the local frontend."""
from playwright.sync_api import sync_playwright
from local_site import ROOT, load

out = ROOT / 'docs' / 'screenshots'
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for name, route, width, height, light in [
        ('grammar', 'topics', 1440, 980, False),
        ('conditionals', 'conditionals', 1440, 960, False),
        ('conditional-mobile', 'conditionals', 390, 844, True),
        ('conditional-comparison', 'inCaseIf', 1440, 900, False),
        ('used-to', 'usedTo', 1440, 960, False),
        ('wish', 'wishIfOnly', 1440, 960, False),
        ('wish-mobile', 'wishIfOnly', 375, 812, True),
        ('would-rather-mobile', 'wouldRather', 390, 844, True),
        ('get-done-mobile', 'getDone', 390, 844, True),
        ('adjective-comparison', 'adjCompare', 1440, 920, False),
        ('adverbs', 'adverbPairs', 1440, 920, False),
        ('noun-number', 'nounNumber', 1440, 900, False),
        ('countability', 'countability', 1440, 900, False),
        ('article-mobile', 'definiteArticle', 390, 844, True),
        ('noun-practice', 'nounPractice', 390, 844, False),
        ('reflexive', 'reflexive', 1440, 900, False),
        ('do-does', 'order', 1440, 900, False),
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
        if route == 'conditionals':
            page.get_by_role('button', name='План на сегодня', exact=True).click()
        if route == 'adjCompare':
            page.get_by_role('button', name='expensive', exact=True).click()
            page.get_by_role('button', name='Вся группа', exact=True).click()
        if route == 'nounNumber':
            page.get_by_role('button', name='child', exact=True).click()
            page.get_by_role('button', name='Два', exact=True).click()
        if route == 'definiteArticle':
            page.get_by_role('button', name='Тот самый', exact=True).click()
        if route == 'nounPractice':
            page.get_by_role('button', name='cafés', exact=True).click()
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
