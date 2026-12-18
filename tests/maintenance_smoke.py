"""Test the built maintenance server on loopback with a throwaway password."""

import os
import re
import shutil
from html import unescape
from urllib.parse import unquote_plus, urlsplit

from playwright.sync_api import expect, sync_playwright


origin = urlsplit(os.getenv("TKO_TEST_URL", "http://127.0.0.1:4173/"))
if (origin.scheme not in {"http", "https"} or
        origin.hostname not in {"127.0.0.1", "::1", "localhost"} or
        origin.username is not None or origin.path not in {"", "/"} or
        origin.query or origin.fragment):
    raise ValueError("TKO_TEST_URL must be a loopback origin")

ROOT = f"{origin.scheme}://{origin.netloc}/"
PASSWORD = os.getenv("TEST_GATE_PASSWORD", "test-only-preview-9284")
if not PASSWORD:
    raise ValueError("An empty test password is not supported")


def local(url):
    target = urlsplit(url)
    return target.scheme == origin.scheme and target.netloc == origin.netloc


def no_store(response):
    assert "no-store" in response.headers.get("cache-control", "").lower()


def check(browser, width, height):
    context = browser.new_context(
        viewport={"width": width, "height": height},
        has_touch=width < 760, service_workers="block",
    )
    context.route("**/*", lambda route: route.continue_()
                  if local(route.request.url) else route.abort())
    page = context.new_page()
    page.set_default_timeout(8000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    urls = []
    page.on("request", lambda request: urls.append(unquote_plus(request.url)))
    password = page.locator("#password")
    submit = page.locator("#enter")
    app = page.locator(".tko-app")

    def locked():
        expect(password).to_be_visible()
        expect(password).to_have_attribute("type", "password")
        expect(submit).to_be_enabled()
        expect(page.locator("html")).to_have_attribute("lang", re.compile("^zh"))
        expect(app).to_have_count(0)
        assert PASSWORD not in unescape(page.content())
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    for path in ("", "index.html", "?view=arena#rules", "?view=classic"):
        no_store(page.goto(ROOT + path))
        locked()

    password.fill("invalid-" + PASSWORD)
    submit.click()
    expect(page.locator("[role=alert]")).to_be_visible()
    locked()
    previous = context.cookies()
    password.fill(PASSWORD)
    with page.expect_response(lambda r: r.request.method == "POST" and
                              urlsplit(r.url).path == "/api/gate") as response:
        page.keyboard.press("Enter")
    assert response.value.status in (302, 303)
    no_store(response.value)
    expect(app).to_be_visible()
    assert PASSWORD not in unescape(page.content())
    session = [c for c in context.cookies() if c not in previous and c["httpOnly"]]
    assert session and all(PASSWORD not in c["value"] for c in session)

    no_store(page.reload())
    expect(app).to_be_visible()
    asset = page.locator('script[type="module"][src]').first.evaluate("el => el.src")
    assert local(asset)
    # Playwright's request client shares browser cookies, but bypasses page routing.
    # Refuse redirects so this request cannot leave the loopback origin.
    script = context.request.get(asset, max_redirects=0)
    assert script.ok and "javascript" in script.headers["content-type"]
    no_store(script)
    assert PASSWORD not in script.text()
    expect(page).to_have_title(re.compile(r"V7\.3"))
    expect(page.locator(".v7 .jury__track .jscene")).to_have_count(8)
    expect(page.locator("#match .av-leaf")).to_have_count(3)
    expect(page.locator("#match .av-meter")).to_contain_text("/ 06")
    expect(page.locator(".v7-matrix tbody tr")).to_have_count(3)
    expect(page.locator(".cover-face")).to_be_visible()
    page.evaluate("document.fonts.ready")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    expect(page.locator(".v7-matrix tbody td")).to_have_count(9)
    expect(page.locator(".jury-seat")).to_have_count(3)
    expect(page.locator(".jury-seat button")).to_have_count(2)
    expect(page.locator(".jury-unannounced")).to_have_count(1)
    expect(page.locator(".sponsors-more, .tracks")).to_have_count(0)
    assert not any(re.search(r"\.(?:mp4|jpg)$|/judge-[12]-.*\.webp$", url) for url in urls)
    story = page.locator("#match")
    narrative = page.locator(".jury__track")
    assert abs((story.bounding_box()["height"] + narrative.bounding_box()["height"]) / height - 8) < .05
    expect(page.locator(".race-rail [data-step]")).to_have_count(6)
    expect(page.locator(".jury-step")).to_have_count(8)
    story.evaluate("el => el.scrollIntoView({behavior:'instant'})")
    page.locator(".race-rail [data-step='0']").press("End")
    expect(story).to_have_attribute("data-beat", "5")
    page.locator(".race-rail [data-step='5']").press("Home")
    expect(story).to_have_attribute("data-beat", "0")
    page.locator("#match .story-skip").press("Enter")
    expect(page.locator("#judging")).to_be_focused()
    page.wait_for_function("Array.from(document.querySelectorAll('.v7-printcrop img')).filter(x => x.naturalWidth).length >= 2")
    page.locator(".jury-switch .story-skip").press("Enter")
    expect(page.locator("#rules-title")).to_be_focused()
    video = page.locator("#practice-player video").first
    assert not video.get_attribute("src")
    page.locator(".lab-row:last-child button[data-clip]").click()
    page.wait_for_function("""() => {
      const v = document.querySelector('#practice-player video')
      return v.currentTime >= 15 && !v.paused
    }""")
    src = video.evaluate("v => v.currentSrc || v.src")
    assert local(src) and urlsplit(src).path.endswith(".mp4")
    header = {"Range": "bytes=0-1"}
    probe = context.request.get(src, headers=header, max_redirects=0)
    assert probe.status == 206 and len(probe.body()) == 2
    no_store(probe)

    # Make the previous history entry an authenticated document.
    no_store(page.goto(ROOT + "index.html"))
    expect(app).to_be_visible()
    page.locator("#lock-site").press("Enter")
    locked()
    denied = context.request.get(asset, max_redirects=0)
    assert not denied.ok
    no_store(denied)
    assert context.request.get(src, headers=header, max_redirects=0).status == 403
    page.go_back()
    locked()
    no_store(page.reload())
    locked()
    assert all(PASSWORD not in url for url in urls)
    assert not errors, errors
    context.close()
    print(f"maintenance {width}x{height} passed", flush=True)


if __name__ == "__main__":
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=shutil.which("chromium"))
        for size in ((1440, 900), (390, 844), (320, 640)):
            check(chromium, *size)
        chromium.close()
