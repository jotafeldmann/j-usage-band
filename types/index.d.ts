export type Usage = {
  fiveHour: number | null
  week: number | null
  context: number | null
}

declare module 'claude-code' {
  interface PluginState {
    'j-usage-band': { usage: Usage | null }
  }
}
