import {Injectable} from '@angular/core';

function fmtTime(d = new Date()) {
  return d.toLocaleTimeString('de-DE', { hour12: false });
}
function fmtDate(d = new Date()) {
  return d.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
}

@Injectable({
  providedIn: 'root'
})
export class ClockService {

  // TODO: Erstellen Sie ein Observable, welches jede Sekunde auslöst und ein Objekt {time, date} zurückliefert.
  // TODO: Nutzen Sie die bereitgestellten Funktionen fmtTime und fmtDate zum Formatieren

  // TODO: Wandeln Sie das Observable in ein Signal um

}
