/**
 * Dorbyte — API privada de prospectos
 *
 * DESPLIEGUE:
 * 1. Crea el Google Sheet privado con los prospectos (importa prospectos.csv)
 * 2. En el Sheet: Extensiones → Apps Script → borra el código y pega este
 * 3. Implementar → Nueva implementación
 *    - Ejecutar como: Yo
 *    - Acceso: Cualquier persona (necesario para que la web lo lea)
 * 4. Copia la URL /exec que te da y pégala en config.js → prospectosSheet
 *
 * La URL /exec actúa como clave: quien no la tenga no puede leer los datos.
 * Los datos del Sheet NO son públicos — solo responde esta API.
 */

function doGet(e) {
  const cb = (e.parameter.callback || "cb").replace(/[^a-zA-Z0-9_]/g, "");
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName("Prospectos") || ss.getSheets()[0];
  const values = sh.getDataRange().getValues();

  if (values.length < 2) {
    return jsonp(cb, []);
  }

  // Encabezados en minúsculas para que coincidan con lo que espera la web
  const headers = values[0].map(h => String(h).toLowerCase().trim());

  const rows = values.slice(1).map(r => {
    const o = {};
    headers.forEach((h, i) => { o[h] = r[i] == null ? "" : String(r[i]); });
    return o;
  }).filter(o => o.nombre && o.nombre.trim() !== "");

  return jsonp(cb, rows);
}

function jsonp(callback, data) {
  return ContentService
    .createTextOutput(callback + "(" + JSON.stringify(data) + ")")
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
