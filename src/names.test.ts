import { describe, expect, it } from 'vitest'
import { ADDON } from './index'

// The isac add-on's names, read by kit's names table.

describe('ADDON names', () => {
	it('names the board isac, also read as division and shd', () => {
		expect({ value: ADDON.value, aliases: ADDON.aliases }).toStrictEqual({
			value: 'isac',
			aliases: ['division', 'shd'],
		})
	})
})
