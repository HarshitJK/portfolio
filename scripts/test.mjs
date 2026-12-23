import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const { chromium } = createRequire(import.meta.url)('playwright')
const url = process.env.BASE_URL || 'http://127.0.0.1:4173/'
const gpu = !!process.env.WEBGL
const browser = await chromium.launch({
  executablePath: process.env.CHROME,
  args: gpu
    ? ['--enable-unsafe-swiftshader', '--use-angle=swiftshader']
    : ['--disable-webgl'],
})
const errors = []
fs.mkdirSync('tmp', { recursive: true })
try {
  for (const width of gpu ? [1200, 390] : [1440, 390, 320, 768, 820, 1050]) {
    const mobile = width < 800
    const page = await browser.newPage({
      viewport: { width, height: mobile ? 844 : 800 },
      hasTouch: mobile,
      reducedMotion: gpu ? 'no-preference' : 'reduce',
    })
    const q = (s) => page.locator(s)
    const btn = (name) => page.getByRole('button', { name, exact: true })
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    page.setDefaultTimeout(45000)
    await page.goto(url)
    await q('h1').waitFor()
    await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' })
    if (gpu) {
      await page
        .getByText(mobile ? 'Touch to reveal' : 'Hover to reveal')
        .waitFor({ timeout: 70000 })
      for (const mode of ['SD', 'CYBER']) {
        await btn(mode).click()
        await page.waitForTimeout(2200)
        const box = await q('.mask').boundingBox()
        const x = box.x + box.width / 2,
          y = box.y + box.height / 2
        const cdp = await page.context().newCDPSession(page)
        if (mobile)
          await cdp.send('Input.dispatchTouchEvent', {
            type: 'touchStart',
            touchPoints: [{ x, y }],
          })
        else await page.mouse.move(x, y)
        await page.waitForTimeout(1800)
        await page.screenshot({ path: 'tmp/reveal' + mode + width + '.png' })
        if (mobile)
          await cdp.send('Input.dispatchTouchEvent', {
            type: 'touchEnd',
            touchPoints: [],
          })
        else await page.mouse.move(5, 5)
        await page.waitForTimeout(2000)
        await page.screenshot({ path: 'tmp/rest' + mode + width + '.png' })
      }
      if (!mobile) {
        await q('nav a[href="#skills"]').click()
        await q('.diagram canvas').waitFor()
        await page.waitForTimeout(1800)
        await page.screenshot({ path: 'tmp/network.png' })
        await page.setViewportSize({ width: 1050, height: 800 })
        await q('nav a[href="#projects"]').click()
        await q('.electric-overlay canvas').waitFor()
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
          0,
        )
        await page.setViewportSize({ width, height: 800 })
        await q('nav a[href="#skills"]').click()
        await btn('SD').click()
        await q('.diagram canvas').waitFor()
        await page.waitForTimeout(1400)
        await page.screenshot({ path: 'tmp/reactor.png' })
      }
      await page.close()
      continue
    }
    const fits = async () => {
      const overflow = await page.evaluate(() =>
        Array.from(
          document.querySelectorAll(
            'header,main,section,h1,.panel,.wrap:not(.stage),.actions',
          ),
        )
          .filter((e) => e.scrollWidth > e.clientWidth + 2)
          .map((e) => e.id + e.className),
      )
      assert.deepEqual(overflow, [], width + ' overflow ' + overflow.join())
    }
    assert.equal(await btn('SD').getAttribute('aria-pressed'), 'true')
    for (const mode of ['SD', 'CYBER']) {
      await btn(mode).click()
      await fits()
      await page.screenshot({ path: 'tmp/layout' + mode + width + '.png' })
      const resume =
        mode === 'SD'
          ? 'Harshit JK SD Resume.pdf'
          : 'Harshit JK_Cybersecurity Resume.pdf'
      const [file] = await Promise.all([
        page.waitForEvent('download'),
        q('.intro a[download]').click(),
      ])
      assert.equal(file.suggestedFilename(), resume)
      assert.ok(
        fs
          .readFileSync(await file.path())
          .equals(fs.readFileSync('public/resumes/' + resume)),
      )
      if (width === 1440 || width === 390) {
        await q('.intro .primary').click()
        await page.waitForURL('**/#projects')
        await page.getByRole('searchbox', { name: 'Search projects' }).fill(mode === 'SD' ? 'LoomSense' : 'IGU Sentinel')
        assert.equal(await q('.panel').count(), 1)
        await btn('View project').click()
        assert.ok(await page.getByRole('dialog', { name: 'Project details' }).isVisible())
        await page.keyboard.press('Escape')
        await btn('Clear filters').click()
        await page.getByRole('combobox', { name: 'Filter by technology' }).selectOption('Python')
        assert.equal(await q('.panel').count(), 2)
        await btn('Clear filters').click()
        for (const item of await q('main details').all()) {
          await item.locator('summary').click()
          assert.ok(await item.locator('p').last().isVisible())
          await item.locator('summary').click()
        }
        await btn('Preview PDF').click()
        await q('dialog img').evaluate((i) => i.decode())
        assert.equal(
          decodeURIComponent(await q('.preview .out').getAttribute('href')),
          '/resumes/' + resume,
        )
        await btn('Close').click()
        await q('.back').click()
        await page.waitForURL('**/#home')
      }
    }
    if (width === 390 || width === 1440) {
      await page.reload()
      await page.waitForSelector('[data-mode=cyber]')
      for (const id of [
        'about',
        'skills',
        'projects',
        'experience',
        'contact',
        'home',
      ]) {
        if (mobile) await btn('Navigation menu').click()
        await q('nav a[href="#' + id + '"]').click()
        await page.waitForURL('**/#' + id)
        if (id === 'skills') {
          for (const skill of await q('.skills button').all())
            await skill.click()
          const top = await page.evaluate(() => scrollY)
          await btn('SD').click()
          assert.equal(await page.evaluate(() => scrollY), top)
        }
      }
      await q('.scroll').click()
      await btn('Recruiter mode').click()
      assert.equal(await q('.panel[open]').count(), 6)
      await btn('Recruiter mode').click()
      await page.keyboard.press('Control+k')
      await q('input[name="cmd"]').fill('ski')
      await q('input[name="cmd"]').press('Tab')
      assert.equal(await q('input[name="cmd"]').inputValue(), 'skills')
      await q('input[name="cmd"]').press('Escape')
      for (const cmd of [
        'help',
        'theme cyber',
        'theme sd',
        'unknown',
        'clear',
        'about',
        'skills',
        'projects',
        'experience',
        'resume',
        'contact',
      ]) {
        if (!(await q('input[name="cmd"]').isVisible())) await btn('Open terminal').click()
        await q('input[name="cmd"]').fill(cmd)
        await q('input[name="cmd"]').press('Enter')
        if (
          [
            'about',
            'skills',
            'projects',
            'experience',
            'resume',
            'contact',
          ].includes(cmd)
        )
          await page.waitForURL('**/#' + cmd)
      }
      for (const a of await q('a[target][href^=https]').all())
        assert.match(
          await a.getAttribute('href'),
          /^https:\/\/(github.com\/HarshitJK|linkedin.com\/in\/harshit-jk)$/,
        )
    }
    console.log('passed', width, errors)
    await page.close()
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
