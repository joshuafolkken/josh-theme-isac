import { run_board_theme_addon_testing, type PlayedKey } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { data } from './data'
import { theme as theme_module } from './theme'

// joshuafolkken/kit#9096: the isac theme.

const { HOST, fresh_grid, row_text, state_at } = run_board_theme_addon_testing
const { FLARE, OPEN, theme_colors, theme_notes } = data
const TYPING = 20
const IDLE_TICK = 5

function level_after_draw(key: PlayedKey, tick: number): string {
	const grid = fresh_grid()

	theme_module.theme(HOST.api).draw(grid, state_at(key, tick), tick)

	return row_text(grid, HOST.layout.level_spot.y)
}

describe('theme.theme', () => {
	it('leaves its board unnamed, kit’s to name, and names its capitals and colors', () => {
		const theme = theme_module.theme(HOST.api)

		expect(theme.name).toBe('ISAC')
		expect(theme.board).toBeUndefined()
		expect(theme.capitals).toBe(true)
		expect(theme.colors).toBe(theme_colors)
		expect(theme.notes).toBe(theme_notes)
	})

	it('carries its opening and its ending', () => {
		const theme = theme_module.theme(HOST.api)

		expect(theme.opening?.ticks).toBe(OPEN.ticks)
		expect(theme.ending?.ticks).toBe(FLARE.ticks)
	})

	it('plays while a notice, a new lane or a progress line does, and not at idle', () => {
		const { playing } = theme_module.theme(HOST.api)

		expect(playing?.(state_at('n', TYPING))).toBe(true)
		expect(playing?.(state_at('r', TYPING))).toBe(true)
		expect(playing?.(state_at('p', TYPING))).toBe(true)
		expect(playing?.(state_at('i', TYPING))).toBe(false)
	})

	it('reads the level as secure, active or alert', () => {
		expect(level_after_draw('i', IDLE_TICK)).toContain(' STATUS SECURE')
		expect(level_after_draw('p', TYPING)).toContain(' STATUS ACTIVE')
		expect(level_after_draw('n', TYPING)).toContain(' STATUS ALERT')
	})
})
