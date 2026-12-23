const fs = require('fs');

const products = JSON.parse(fs.readFileSync('products.json', 'utf8'));
const template = fs.readFileSync('template.html', 'utf8');

products.sort((a, b) => a.rank - b.rank);

const htmlList = products.map(item => `
  <div class="card">
    <span class="rank">${item.rank}位</span> <strong>${item.badge}</strong>
    <h2>${item.name}</h2>
    <p><strong>料金：</strong>${item.price} / <strong>特徴：</strong>${item.merit}</p>
    <p>${item.description}</p>
    <a class="cta-btn" href="${item.url}" target="_blank" rel="nofollow sponsored noopener">公式サイトで詳細を見る ＞</a>
  </div>
`).join('');

const outputHtml = template.replace('{{PRODUCT_LIST}}', htmlList);

// distフォルダに本番用HTMLを出力
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', outputHtml);
console.log('ビルド完了！');

