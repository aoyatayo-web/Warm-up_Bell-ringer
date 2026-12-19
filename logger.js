(function () {
  const LOG_URL = 'https://script.google.com/macros/s/AKfycbypdH3hO5iM1lW0KG3L6OZR6cXNTLDA4FfEQIj7g504Dgshl3rf4jAWtmKi67Bs5isq/exec';

  if (!LOG_URL.startsWith('https://script.google.com/')) return;
  if (location.protocol === 'file:') return; // ข้ามตอนดับเบิลคลิกเปิดไฟล์ในเครื่อง

  function getVisitorId() {
    try {
      let id = localStorage.getItem('krueng_visitor_id');
      if (!id) {
        id = 'v_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
        localStorage.setItem('krueng_visitor_id', id);
      }
      return id;
    } catch {
      return 'anonymous';
    }
  }

  function getDeviceType() {
    return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'Mobile/Tablet' : 'Desktop';
  }

  function sendLog(action, detail) {
    const page = location.pathname.split('/').pop() || 'index.html';
    const payload = {
      page: page,
      action: action || 'page_view',
      detail: detail || document.title,
      visitorId: getVisitorId(),
      device: getDeviceType(),
      url: location.href
    };

    // ใช้ text/plain และ redirect: 'follow' เพื่อเลี่ยง CORS preflight (OPTIONS) กับ Apps Script
    fetch(LOG_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(() => {}); // หากเน็ตห้องเรียนหลุด จะไม่ทำให้หน้าเว็บค้าง
  }

  // เปิดให้หน้าเว็บเรียกบันทึกการกดปุ่มเพิ่มเติมได้ เช่น window.logEvent('print_worksheet', 'ป.1')
  window.logEvent = sendLog;

  // บันทึกการเปิดหน้าเว็บอัตโนมัติ
  sendLog('page_view', document.title);
})();