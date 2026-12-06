'use strict';

const fs = require('node:fs');
const path = require('node:path');

const VIS_INSTANZ = 'vis-2.0';
const PROJEKT = 'chronoweather';
const ANSICHT = 'ChronoWeather';
const LAUF_LINK =
	'%web_protocol%://%ip%:%web_port%/vis-2/index.html?chronoweather&runtime=true#ChronoWeather';

function vorlageText() {
	const roh = fs.readFileSync(path.join(__dirname, '..', 'admin', 'vis-vorlage.json'), 'utf8');
	return JSON.stringify(JSON.parse(roh));
}

function dateiLesen(adapter, rel) {
	return new Promise((resolve, reject) => {
		adapter.readFile(VIS_INSTANZ, rel, (err, data) => {
			if (err) {
				reject(err);
			} else {
				resolve(data);
			}
		});
	});
}

function dateiSchreiben(adapter, rel, inhalt) {
	return new Promise((resolve, reject) => {
		adapter.writeFile(VIS_INSTANZ, rel, inhalt, err => {
			if (err) {
				reject(err);
			} else {
				resolve();
			}
		});
	});
}

/**
 * Der Knopf an der Instanz öffnet die laufende VIS-2-Ansicht.
 * @param {import('@iobroker/adapter-core').Adapter} adapter
 */
async function ensureLaufLink(adapter) {
	const id = `system.adapter.${adapter.namespace}`;
	const obj = await adapter.getForeignObjectAsync(id).catch(() => null);
	const aktuell = obj && obj.common && obj.common.localLinks && obj.common.localLinks._default;
	if (aktuell && aktuell.link === LAUF_LINK) {
		return;
	}
	await adapter.extendForeignObjectAsync(id, {
		common: {
			localLinks: {
				_default: {
					link: LAUF_LINK,
					name: {
						en: 'ChronoWeather',
						de: 'ChronoWeather',
					},
				},
			},
		},
	});
	adapter.log.info('Instanz-Knopf öffnet die laufende Ansicht ChronoWeather');
}

/**
 * Legt das VIS-2-Projekt chronoweather mit der Ansicht ChronoWeather an, falls sie noch fehlt.
 * Eine schon vorhandene Ansicht bleibt unverändert.
 * @param {import('@iobroker/adapter-core').Adapter} adapter
 */
async function ensureView(adapter) {
	await ensureLaufLink(adapter).catch(e => adapter.log.warn(`Ansicht-Link: ${e.message || e}`));

	const vis = await adapter.getForeignObjectAsync(`system.adapter.${VIS_INSTANZ}`).catch(() => null);
	if (!vis) {
		adapter.log.info('VIS-2 ist nicht installiert. Die Ansicht wird angelegt, sobald VIS-2 läuft.');
		return { geschrieben: false, grund: 'kein-vis-2' };
	}

	let text = '';
	try {
		const roh = await dateiLesen(adapter, `${PROJEKT}/vis-views.json`);
		text = Buffer.isBuffer(roh) ? roh.toString('utf8') : String(roh || '');
	} catch {
		text = '';
	}

	if (text.indexOf('tplChronoWeather') !== -1 && text.indexOf(`"${ANSICHT}"`) !== -1) {
		return { geschrieben: false, grund: 'vorhanden' };
	}

	await dateiSchreiben(adapter, `${PROJEKT}/vis-views.json`, vorlageText());
	adapter.log.info('VIS-2-Ansicht ChronoWeather angelegt. Der Instanz-Knopf öffnet sie.');
	return { geschrieben: true };
}

module.exports = {
	ensureView,
	LAUF_LINK,
	PROJEKT,
	ANSICHT,
};
