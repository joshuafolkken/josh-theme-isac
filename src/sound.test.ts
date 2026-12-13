import { run_board_theme_addon_api } from '@joshuafolkken/kit/theme'
import { describe, expect, it } from 'vitest'
import { ADDON } from './index'
import { sound } from './sound'

// The isac add-on's sound, as data: its palette, and the letter and end its typing is written from.

const { beep, hiss, one } = run_board_theme_addon_api
const { ISAC, ISAC_END, ISAC_LETTER } = sound

describe('sound', () => {
	it('names the palette after the theme', () => {
		expect(ISAC.name).toBe('isac')
	})

	it('types each letter as a short triangle pip, and ends a line on a higher one', () => {
		expect(ISAC_LETTER).toStrictEqual(one(0.12, beep(1100, 12, 'triangle', { decay_ms: 6 })))
		expect(ISAC_END).toStrictEqual(one(0.09, beep(1480, 70, 'triangle', { decay_ms: 50 })))
	})

	it('ends a PROGRESS on a squelch, not the typed end, and keeps the host’s NOTICE length', () => {
		expect(ISAC.progress_end).toStrictEqual(one(0.09, hiss(60, 40, 11)))
		expect(ISAC.progress_end).not.toStrictEqual(ISAC_END)
		expect(ISAC.notice.ms).toBeUndefined()
	})

	it('calls a NOTICE with three square pips and peaks on two layers', () => {
		expect(ISAC.notice.call.layers[0]).toHaveLength(5)
		expect(ISAC.notice.peak.peak).toBe(0.22)
		expect(ISAC.notice.peak.layers).toHaveLength(2)
	})

	it('is the row the add-on hands kit', () => {
		expect(ADDON.def.sound).toStrictEqual({ palette: ISAC, letter: ISAC_LETTER, end: ISAC_END })
		expect(ADDON.def.intro).toStrictEqual({ line: 'TECH ONLINE', letter_ms: 50 })
	})
})
