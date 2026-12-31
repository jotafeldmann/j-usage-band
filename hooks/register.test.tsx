import { expect, test } from 'claude-code/testing'

const BAND = {
  plugin: 'j-usage-band',
  component: 'AbovePrompt',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 10,
    bodyColumns: 80,
    scroll: { offset: 0, bodyRows: 10 },
    view: {},
  },
} as const

test('the band stays, with dashes, before any reading', async $ => {
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    expect((await ui.find({ type: 'Text', text: /–/ }))?.text).toBe('–')
    await ui.unmount()
  }
})

test('the band shows the measured figures', async ($, on) => {
  on('session.measure', (_, e) => ({ changed: e.changed }))
  await $.session.measure({
    context: { tokens: 90000, window: 1000000, percent: 9 },
    rateLimits: [
      { kind: 'five_hour', percentUsed: 42.4 },
      { kind: 'seven_day', percentUsed: 95 },
    ],
    changed: ['context', 'rateLimits'],
  })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    for (const text of [/^42%$/, /^95%$/, /^9%$/]) {
      expect(await ui.find({ type: 'Text', text })).toBeDefined()
    }
    await ui.unmount()
  }
})
