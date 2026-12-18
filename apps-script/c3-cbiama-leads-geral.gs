// Apps Script da planilha "[C3][CBIAMA] Trackeamento"
// Grava cada inscrição da página cbiama.ambientalpro.com.br na aba
// "[C3][CBIAMA] Leads Geral", na ordem de colunas que já existe nela:
// EMAIL | NOME | CELULAR | SOURCE | CAMPAIGN | MEDIUM | TERM | CONTENT | DATA | POSSUI GRADUAÇÃO | ÁREA DE FORMAÇÃO
//
// Como publicar:
// 1. Na planilha, Extensões > Apps Script. Cole este código.
// 2. Implantar > Nova implantação > App da Web.
//    Executar como: Eu. Quem pode acessar: Qualquer pessoa.
// 3. Copie a URL do app da Web e coloque em SCRIPT_URL no index.html.

const ABA = '[C3][CBIAMA] Leads Geral';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA);
    sheet.appendRow([
      d.email || '',
      d.name || '',
      d.phone ? "'" + d.phone : '',
      d.utm_source || '',
      d.utm_campaign || '',
      d.utm_medium || '',
      d.utm_term || '',
      d.utm_content || '',
      Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss'),
      d.utm_possui_graduacao || '',
      d.utm_area_de_formacao || d.area || ''
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
