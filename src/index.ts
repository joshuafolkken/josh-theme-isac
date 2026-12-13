import type { ThemeAddon } from '@joshuafolkken/kit/theme'
import { data } from './data'
import { sound } from './sound'
import { theme } from './theme'

// The package's one export kit reads: the isac theme as an add-on — its names, its row of the theme
// definitions as data and its factory.

const { OPEN } = data
const { ISAC, ISAC_END, ISAC_LETTER } = sound

const ADDON: ThemeAddon<'isac'> = {
	api: 1,
	value: 'isac',
	aliases: ['division', 'shd'],
	// The board shows `josh-isac`; set `display: '<name>'` here to show `josh-<name>` instead, which
	// `--theme` then also reads.
	def: {
		// isac's title, typed from the first tick.
		intro: { line: OPEN.title, letter_ms: OPEN.letter_ms },
		sound: { palette: ISAC, letter: ISAC_LETTER, end: ISAC_END },
	},
	factory: theme.theme,
}

export { ADDON }
