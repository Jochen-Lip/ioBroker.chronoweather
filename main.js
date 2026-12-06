'use strict';

const utils = require('@iobroker/adapter-core');
const { ensureWidgets } = require('./lib/ensureWidgets');
const { ensureView } = require('./lib/ensureView');

class ChronoWeather extends utils.Adapter {
	constructor(options) {
		super({
			...options,
			name: 'chronoweather',
		});
		this.on('ready', this.onReady.bind(this));
		this.on('unload', callback => {
			try {
				callback();
			} catch (e) {
				callback();
			}
		});
	}

	async onReady() {
		try {
			await ensureWidgets(this);
		} catch (e) {
			this.log.warn(`Widget-Registrierung: ${e.message || e}`);
		}
		try {
			await ensureView(this);
		} catch (e) {
			this.log.warn(`Ansicht: ${e.message || e}`);
		}
		this.log.info('ChronoWeather ist bereit. Die Ansicht in VIS-2 heißt ChronoWeather.');
	}
}

if (require.main !== module) {
	module.exports = options => new ChronoWeather(options);
} else {
	new ChronoWeather();
}
