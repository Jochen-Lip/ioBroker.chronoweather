'use strict';

const fs = require('node:fs');
const path = require('node:path');

const VIS_INSTANZ = 'vis-2.0';
const PROJEKT = 'chronoweather';
const ANSICHT = 'ChronoWeather';
const VORLAGE_VERSION = 3;
const EDITOR_LINK =
	'%web_protocol%://%ip%:%web_port%/vis-2/edit.html?chronoweather#ChronoWeather';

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
 * Unberührte eigene Vorlage (leere Datenquellen, ein Widget) darf ersetzt werden.
 * Eine vom Nutzer gefüllte Ansicht bleibt.
 * @param {string} text
 */
function vorlageErsetzen(text) {
	if (!text || text.indexOf('tplChronoWeather') === -1 || text.indexOf(`"${ANSICHT}"`) === -1) {
		return !text;
	}
	let projekt;
	try {
		projekt = JSON.parse(text);
	} catch {
		return false;
	}
	const marker = Number(projekt.___settings && projekt.___settings.chronoweatherVis) || 0;
	if (marker >= VORLAGE_VERSION) {
		return false;
	}
	const widgets = projekt[ANSICHT] && projekt[ANSICHT].widgets;
	if (!widgets) {
		return false;
	}
	const ids = Object.keys(widgets);
	if (ids.length !== 1 || !widgets[ids[0]] || widgets[ids[0]].tpl !== 'tplChronoWeather') {
		return false;
	}
	const oid = String((widgets[ids[0]].data && widgets[ids[0]].data['temp-oid']) || '').trim();
	return oid === '';
}

/**
 * Der Knopf an der Instanz öffnet den VIS-2-Editor mit der Ansicht ChronoWeather.
 * @param {import('@iobroker/adapter-core').Adapter} adapter
 */
async function ensureLaufLink(adapter) {
	const id = `system.adapter.${adapter.namespace}`;
	const obj = await adapter.getForeignObjectAsync(id).catch(() => null);
	const aktuell = obj && obj.common && obj.common.localLinks && obj.common.localLinks._default;
	if (aktuell && aktuell.link === EDITOR_LINK) {
		return;
	}
	await adapter.extendForeignObjectAsync(id, {
		common: {
			localLinks: {
				_default: {
					link: EDITOR_LINK,
					name: {
						en: 'VIS-2 editor',
						de: 'VIS-2-Editor',
					},
				},
			},
		},
	});
	adapter.log.info('Instanz-Knopf öffnet den VIS-2-Editor mit der Ansicht ChronoWeather');
}

/**
 * Legt das VIS-2-Projekt chronoweather an oder ersetzt nur die eigene unberührte Vorlage.
 * Eine Ansicht mit gewählter Datenquelle bleibt unverändert.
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

	if (!vorlageErsetzen(text)) {
		return { geschrieben: false, grund: 'vorhanden' };
	}

	await dateiSchreiben(adapter, `${PROJEKT}/vis-views.json`, vorlageText());
	adapter.log.info('VIS-2-Ansicht ChronoWeather angelegt. Der Instanz-Knopf öffnet den Editor.');
	return { geschrieben: true };
}

module.exports = {
	ensureView,
	EDITOR_LINK,
	PROJEKT,
	ANSICHT,
};
