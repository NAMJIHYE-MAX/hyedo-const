import asyncio
from playwright.async_api import async_playwright
ROOT='/workspace/work_hyedo_const_fix'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for tag, f, w, h in [('ko','projects.html',1440,900), ('ko','projects.html',390,844), ('en','en-projects.html',1440,900), ('en','en-projects.html',390,844)]:
            pg = await b.new_page(viewport={'width':w,'height':h}, device_scale_factor=2 if w<500 else 1)
            await pg.goto('file://'+ROOT+'/'+f, wait_until='networkidle')
            await pg.evaluate("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))")
            await pg.wait_for_timeout(300)
            info = await pg.evaluate("""() => {
              const d=document.documentElement, rows=[...document.querySelectorAll('.pl-row')];
              return {overflow: d.scrollWidth - d.clientWidth,
                heights: rows.map(r=>Math.round(r.getBoundingClientRect().height)),
                sideOverflow: rows.map(r=>{const c=r.querySelector('.pl-side');const rr=r.getBoundingClientRect(),cc=c.getBoundingClientRect();return Math.round(Math.max(0,cc.right-rr.right));})};
            }""")
            print(tag, w, info)
            el = await pg.query_selector('#awards')
            await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(250)
            await el.screenshot(path=f'{ROOT}/shots/{tag}_{w}_records.png')
            await pg.close()
        await b.close()
asyncio.run(main())
