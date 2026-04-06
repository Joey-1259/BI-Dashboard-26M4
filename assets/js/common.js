function setScreenScale() {
  const baseW = 1920;
  const baseH = 1080;
  const app = document.getElementById('app');
  const screen = document.querySelector('.screen-adapter');
  if (!app || !screen) return;
  const scaleX = window.innerWidth / baseW;
  const scaleY = window.innerHeight / baseH;
  const scale = Math.min(scaleX, scaleY);
  const offsetX = (window.innerWidth - baseW * scale) / 2;
  const offsetY = (window.innerHeight - baseH * scale) / 2;
  screen.style.transform = `translate(${offsetX}px,${offsetY}px) scale(${scale})`;
}
function initAdaptiveScreen() {
  setScreenScale();
  window.addEventListener('resize', setScreenScale);
}
function navHtml(activeKey){
  const items = [
    { key:'overview', text:'1 经营总览', href:'dashboard-overview.html' },
    { key:'production', text:'2 产值进度', href:'production-l1.html' },
    { key:'cost', text:'3 成本管控', href:'cost-l1.html' },
    { key:'collection', text:'4 回款进度', href:'collection-l1.html' },
    { key:'revenue', text:'5 营收状况', href:'revenue-l1.html' },
    { key:'project', text:'6 项目360', href:'project-detail.html' }
  ];
  return `
    <div class="mid-nav">
      <div class="mid-nav-left">
        <a class="nav-tab ${!activeKey ? 'active' : ''}" href="index.html">首页</a>
        ${items.map(item=>`
          <a class="nav-tab ${item.key===activeKey?'active':''}" href="${item.href}">${item.text}</a>
        `).join('')}
      </div>
      <div class="mid-nav-right">统一基准年月：2025-12</div>
    </div>
  `;
}
function topbarHtml(title){
  return `
    <div class="topbar">
      <div class="topbar-left">
        <div class="logo">永洪设计</div>
        <div class="topbar-title"><h1>${title}</h1></div>
      </div>
      <div class="topbar-right">
        <select class="ctrl"><option>2025-12</option></select>
        <select class="ctrl">
          <option>集团公司</option>
          <option>华中分公司</option>
          <option>华南分公司</option>
          <option>西南分公司</option>
          <option>北方分公司</option>
        </select>
        <button class="btn">导出</button>
      </div>
    </div>
  `;
}
function mountBasePage(topbarId, title, activeKey){
  const topbar = document.getElementById(topbarId);
  if(topbar){
    topbar.innerHTML = topbarHtml(title) + navHtml(activeKey || '');
  }
  initAdaptiveScreen();
}
function initChart(id){
  const dom = document.getElementById(id);
  if(!dom) return null;
  const chart = echarts.init(dom);
  window.addEventListener('resize', ()=>chart.resize());
  return chart;
}
function renderBulletList(elId, rows, maxVal){
  const el = document.getElementById(elId);
  if(!el) return;
  el.innerHTML = `
    <div class="legend-inline" style="margin-bottom:10px;">
      <div class="legend-item"><span class="legend-box legend-plan"></span><span>目标/计划</span></div>
      <div class="legend-item"><span class="legend-box legend-actual"></span><span>实际完成</span></div>
    </div>
    <div class="bullet-list">
      ${rows.map(row=>{
        const planW = (row.plan / maxVal * 100).toFixed(1);
        const actualW = (row.actual / maxVal * 100).toFixed(1);
        return `
          <div class="bullet-row">
            <div class="bullet-name">${row.name}</div>
            <div class="bullet-track">
              <div class="bullet-plan" style="width:${planW}%"></div>
              <div class="bullet-actual" style="width:${actualW}%"></div>
            </div>
            <div class="bullet-rate">${row.rate}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}
function drillFlagHtml(text='可下钻'){
  return `<span class="drill-flag">⦿ ${text}</span>`;
}
