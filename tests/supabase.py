"""Run against simulated REST responses without a Supabase account."""
from playwright.sync_api import sync_playwright
from local_site import load

sample = dict(base="jump", third_person="jumps", past="jumped", participle="jumped",
              gerund="jumping", ru="прыгать", tail="high", present_ru="прыгает высоко",
              past_ru="прыгала высоко", future_ru="будет прыгать высоко")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    for status in (200, 503):
        page = browser.new_page()
        page.set_default_timeout(4000)
        page.route("https://demo.supabase.co/**", lambda route: route.fulfill(
            status=status, headers={"Access-Control-Allow-Origin": "*"},
            json=[sample, dict(sample, base="bad", ru="<b>bad</b>")]))
        load(page, "frontend/index.html#words")
        page.route("**/data/supabase.js", lambda route: route.fulfill(
            content_type="application/javascript",
            body='const labDatabase={url:"https://demo.supabase.co",publishableKey:"sb_publishable_test"}'))
        page.add_init_script("""const realFetch = window.fetch;
        window.fetch = (...args) => new Promise(resolve => {
          window.releaseCatalog = () => resolve(realFetch(...args));
        });""")
        page.reload()
        page.fill("#lookup", "jumped")
        assert page.locator(".loader").count() == 0
        assert "прыгать" not in page.inner_text("#hits")
        page.evaluate("releaseCatalog()")
        if status == 200:
            page.wait_for_selector("#hits .forms")
        assert ("прыгать" in page.inner_text("#hits")) == (status == 200)
        assert page.evaluate('!Object.hasOwn(entries,"bad")')
        page.fill("#lookup", "written")
        assert "писать" in page.inner_text("#hits")
        page.close()
