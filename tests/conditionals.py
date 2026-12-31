"""Exercise both clause orders, the linked table, and the standalone practice."""
from playwright.sync_api import sync_playwright
from local_site import load


def check_overview(page, width):
    page.set_viewport_size({"width":width, "height":880})
    page.click('.catalog a[href="#conditionals"]')
    if width == 375:
        page.click('#theme')
    modes = [
        ('Обычно', 'zeroConditional', 'I miss the bus', 'I walk home', 'иду домой'),
        ('План на сегодня', 'firstConditional', 'I miss the bus', 'I’ll walk home', 'пойду домой'),
        ('Маловероятно', 'secondConditional', 'I missed the bus', 'I would walk home', 'пошла бы'),
        ('Вчера', 'thirdConditional', 'I had missed the bus', 'I would have walked home', 'вчера')
    ]
    for label, topic, condition, result, translation in modes:
        page.get_by_role('button', name=label, exact=True).click()
        for button, line in [('Сначала условие', f'If {condition}, {result}.'),
                             ('Сначала результат', f'{result} if {condition}.')]:
            page.get_by_role('button', name=button, exact=True).click()
            assert page.inner_text('#sample .line') == line
            assert translation.lower() in page.inner_text('#sample .translation').lower()
            assert page.locator('.guideTable .selectedForm a').get_attribute('href') == '#'+topic
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.click('.selectedForm a')
    page.wait_for_function("current === 'thirdConditional'")
    page.click('footer a[href="#mixedConditionals"]')
    page.click('.selfCheck a[href="#conditionalPractice"]')
    page.wait_for_selector('.drill')
    assert '1 из 12' in page.inner_text('.drill .m')
    page.get_by_role('button',name="If it gets cold,",exact=True).click()
    assert page.inner_text('.drill h2') == "If it gets cold, we’ll go inside."
    assert 'Верно' in page.inner_text('#result')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
        for width in (375, 1440):
            page = browser.new_page()
            page.set_default_timeout(5000)
            load(page)
            check_overview(page,width)
            print(width,'OK')
            page.close()
        browser.close()
