import asyncio
from playwright.async_api import async_playwright
BASE='https://namjihye-max.github.io/hyedo-const/'
URLS=[('ko','projects.html'),('en','en-projects.html')]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,f in URLS:
            for w,h in [(1440,900),(390,844)]:
                pg=await b.new_page(viewport={'width':w,'height':h}, device_scale_factor=2 if w<500 else 1)
                await pg.goto(BASE+f+'?v=93da7cf', wait_until='networkidle')
                await pg.wait_for_timeout(600)
                info=await pg.evaluate("""()=>{const d=document.documentElement;
                  return {overflow:d.scrollWidth-d.clientWidth, rows:document.querySelectorAll('.pl-row').length,
                  status:[...document.querySelectorAll('.pl-status')].map(e=>e.textContent.trim()),
                  clients:[...document.querySelectorAll('.pl-client')].map(e=>e.textContent.trim()),
                  note:(document.querySelector('.promo-note')||{}).textContent||'',
                  amounts:document.body.textContent.match(/\\d+억[^ ]*/g)||[]}}""")
                print(tag,w,info['overflow'],info['rows'],info['status'],'| amounts:',info['amounts'])
                el=await pg.query_selector('#awards')
                await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(400)
                await el.screenshot(path=f'/workspace/work_hyedo_const_fix/shots/live_{tag}_{w}.png')
                await pg.close()
        await b.close()
asyncio.run(main())
