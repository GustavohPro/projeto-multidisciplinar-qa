const { chromium } = require('@playwright/test');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });
  const page = await browser.newPage();
  await page.goto('file://' + path.resolve('docs/Projeto_Multidisciplinar.html'));
  await page.pdf({
    path: 'Projeto_RU_Diogenes_Guerra.pdf',
    format: 'A4',
    printBackground: true,
    margin: { top: '12mm', right: '12mm', bottom: '12mm', left: '12mm' }
  });
  await browser.close();
  console.log('PDF gerado: Projeto_RU_Diogenes_Guerra.pdf');
})();
