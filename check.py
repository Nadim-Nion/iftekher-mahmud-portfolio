from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch()
 t=b.new_page(reduced_motion='reduce')
 t.goto('http://localhost:4173')
 t.evaluate('document.fonts.ready')
 for w in [320,390,640,768,1024,1440]:
  t.set_viewport_size(dict(width=w,height=930))
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
  if w in [390,1440]: t.screenshot(path=str(w)+'.png')
  if w<1024:
   t.click('header button')
   assert t.is_visible('nav')
   t.click('header button')
 for _ in range(4):
  t.click('[aria-label="Next photo"]')
  t.evaluate('document.querySelector("img").decode()')
 for group in ['Certifications','Courses','Leadership']:
  t.get_by_role('button',name=group).click()
  for a in t.locator('a[target],a[download]').all():
   r=t.request.get(a.evaluate('a=>a.href'))
   assert r.ok and 'html' not in r.headers['content-type']
 t.locator('summary').nth(1).click()
 assert t.locator('details').nth(1).evaluate('el=>el.open')
 print('Passed')
