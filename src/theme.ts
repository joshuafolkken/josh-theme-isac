import {
	run_board_theme_addon_api,
	type ThemeApi,
	type ThemeDraw,
	type ThemeModule,
	type ThemeState,
} from '@joshuafolkken/kit/theme'
import { alert } from './alert'
import { data } from './data'
import { ending } from './ending'
import { opening } from './opening'
import { panel as panel_module } from './panel'
import { pulse } from './pulse'

// The isac theme: a field agent's HUD in one orange on black, echoed in color and motion alone.
// Idle: the scanner's ring runs out every three seconds, contacts glow, the armor bar shimmers.
// PROGRESS: a transmission takes the panel — a waveform, brackets closing on it.
// ROW: a pulse ring sweeps the area, the hex field lighting behind it; the lane is marked.
// NOTICE: the pulses rush, hazard stripes march; at the peak every orange flips to red under a
// WARNING banner, and the red drains back left to right.

const { glint_next, notice_trace, peak_flash, put_level, rule_glint } = run_board_theme_addon_api
const { alert_area, is_alert, red_flip } = alert
const { INKS, RGB, theme_colors, theme_notes } = data
const { is_receiving, panel, panel_next } = panel_module
const { activation, is_activating, lane_mark } = pulse

// Whether an event plays: the alert up, the pulse sweeping, or the transmission in the panel.
function is_playing(state: ThemeState): boolean {
	return is_alert(state) || is_activating(state) || is_receiving(state)
}

function level_text(state: ThemeState): string {
	if (is_alert(state)) return ' STATUS ALERT'

	return state.busy ? ' STATUS ACTIVE' : ' STATUS SECURE'
}

// The alert takes the area through a notice, the pulse through a new lane; else the panel.
function hud_area(draw: ThemeDraw): void {
	if (is_alert(draw.s)) alert_area(draw)
	else if (is_activating(draw.s)) activation(draw)
	else panel(draw)
}

function hud(draw: ThemeDraw): void {
	const { api, grid, s } = draw

	notice_trace(grid, s, RGB.bright)
	rule_glint(draw, INKS.BRIGHT)
	put_level(grid, api.layout.level_spot, level_text(s), s.busy ? INKS.WHITE : INKS.ORANGE)
	hud_area(draw)
	lane_mark(draw)
	peak_flash(grid, s, INKS.FLASH)
	red_flip(draw)
}

// A field HUD prints everything in capitals.
function theme(api: ThemeApi): ThemeModule {
	return {
		name: 'ISAC',
		capitals: true,
		spinner: '·∙•●◉◎○◌◦∙',
		colons: true,
		notes: theme_notes,
		colors: theme_colors,
		opening: opening.opening_of(api),
		ending: ending.ending_of(api),
		draw: (grid, state, tick) => {
			hud({ api, grid, s: state, tick })
		},
		playing: is_playing,
		// The alert's rings and its red draining, and the ROW's rings, run on the continuous time.
		moving: (state) => is_alert(state) || is_activating(state),
		// The rules' glint, the scanner's ring and the transmission's brackets step a cell at a time, on
		// their own moments.
		next_change: (state) => Math.min(glint_next(api.layout, state), panel_next(state)),
	}
}

const theme_module = { theme }

export { theme_module as theme }
