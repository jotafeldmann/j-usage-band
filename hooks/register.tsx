import { atom, read, update } from 'claude-code'
import type { Register, SessionUsage } from 'claude-code'

import type { Usage } from '../types'

const usage = atom({ plugin: 'j-usage-band', key: 'usage' } as const, null)

const toUsage = ({
  context,
  rateLimits,
}: Pick<SessionUsage, 'context' | 'rateLimits'>): Usage => {
  const limit = (kind: string) =>
    rateLimits.find(l => l.kind === kind)?.percentUsed ?? null

  return {
    fiveHour: limit('five_hour'),
    week: limit('seven_day'),
    context: context.percent ?? null,
  }
}

const levelColor = (percent: number) =>
  percent >= 90 ? 'error' : percent >= 70 ? 'warning' : 'suggestion'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    const now = toUsage(await $.session.usage())
    await update($, usage, () => now)

    return result
  })

  on('session.measure', async ($, e, next) => {
    const now = toUsage(e)
    await update($, usage, () => now)

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const now = await read($, usage)
    const { Box, Text } = $.ui.resolve(e)
    const barHeight = e.surface === 'terminal' ? 1 : 0.3

    // A figure with no reading yet shows a dash, so the band never disappears.
    const meter = (label: string, value: number | null) => {
      const percent = Math.round(value ?? 0)
      const width = `${Math.min(100, Math.max(0, percent))}%` as const

      return (
        <Box key={label} gap={1} alignItems="center">
          <Text dimColor>{label}</Text>
          <Box width={8} height={barHeight} backgroundColor="promptBorder">
            {percent > 0 && (
              <Box
                width={width}
                height={barHeight}
                backgroundColor={levelColor(percent)}
              />
            )}
          </Box>
          <Text>{value === null ? '–' : `${percent}%`}</Text>
        </Box>
      )
    }

    return (
      <Box gap={3} flexWrap="wrap">
        {meter('5h', now?.fiveHour ?? null)}
        {meter('Week', now?.week ?? null)}
        {meter('Context', now?.context ?? null)}
      </Box>
    )
  })
}
