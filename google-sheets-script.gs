/* تسجيل طلبات لافيرا في Google Sheets + إيميل لكل طلب جديد
   1) أنشئي Google Sheet جديد
   2) الإضافات (Extensions) ← Apps Script، والصقي هذا الكود
   3) Deploy ← New deployment ← النوع: Web app
      Execute as: Me | Who has access: Anyone
   4) انسخي رابط الـ Web app وحطيه في SHEET_URL داخل index.html */
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('Orders') || ss.insertSheet('Orders');
  if (sh.getLastRow() === 0) {
    sh.appendRow(['الوقت', 'الاسم', 'المدينة', 'العنوان', 'الطلب', 'الخصم', 'الهدية', 'الإجمالي', 'اللغة']);
  }
  sh.appendRow([new Date(d.time), d.name, d.city, d.address, d.items, d.discount, d.gift, d.total, d.lang]);
  MailApp.sendEmail(
    Session.getEffectiveUser().getEmail(),
    'طلب جديد من لافيرا - ' + d.name,
    d.name + ' (' + d.city + ')\n' + d.items + '\nالإجمالي: ' + d.total + ' ر.س'
  );
  return ContentService.createTextOutput('ok');
}
