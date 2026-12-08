/* Z19 手机界面渲染器 · 单文件版（自动打包，勿手改各段顺序） */
import { eventSource, event_types } from '../../../../scripts/events.js';

/* ================= apps.js ================= */
const __m_apps = (() => {

/**
 * Z19 · 各 App 的列表页 / 详情页模板。
 * 模型只输出 JSON，样式全部在这里，结构不会漂。
 */

const CSS = `
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  html,body{margin:0;padding:0;background:transparent;
    font-family:-apple-system,'SF Pro Text','PingFang SC','Microsoft YaHei',system-ui,sans-serif;
    width:100%;max-width:430px;margin:0 auto}
  .wrap{min-height:100%;color:#e7e9ea;background:#000}
  .bar{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.1);
       position:sticky;top:0;background:rgba(0,0,0,.86);backdrop-filter:blur(14px);z-index:5}
  .bar .bk{width:26px;height:26px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:none;
           color:inherit;font-size:13px;line-height:1;font-family:inherit}
  .bar b{font-size:14px}
  .bar .r{margin-left:auto;font-size:10.5px;opacity:.5}
  .tabs{display:flex;border-bottom:1px solid rgba(255,255,255,.1)}
  .tabs span{flex:1;text-align:center;padding:10px 0;font-size:11.5px;opacity:.55;font-weight:600}
  .tabs span.on{opacity:1;position:relative}
  .tabs span.on::after{content:'';position:absolute;left:50%;transform:translateX(-50%);bottom:0;
    width:24px;height:2.5px;border-radius:2px;background:var(--ac,#1d9bf0)}
  .pad{height:16px}

  /* 通用条目 */
  .item{display:flex;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.08)}
  .item .av{width:36px;height:36px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;
            font-size:14px;font-weight:700;color:#12080f}
  .item .bd{flex:1 1 auto;min-width:0}
  .nm{font-size:12.5px;font-weight:700;display:flex;gap:5px;align-items:center;flex-wrap:wrap}
  .nm .v{color:var(--ac,#1d9bf0);font-size:10px}
  .nm .badge{font-size:8.5px;padding:1px 6px;border-radius:5px;background:rgba(255,255,255,.1);opacity:.85;font-weight:400}
  .mt{font-size:10.5px;opacity:.5;margin-top:2px}
  .tx{font-size:12.5px;line-height:1.65;margin-top:7px;white-space:pre-wrap;word-break:break-word}
  .md{margin-top:9px;border-radius:12px;border:1px solid rgba(255,255,255,.1);
      background:linear-gradient(150deg,#1c1428,#0d1620);padding:10px 11px}
  .md .h{display:flex;justify-content:space-between;gap:8px;margin-bottom:7px}
  .md .tag{font-size:9px;padding:2px 7px;border-radius:6px;background:rgba(255,255,255,.12)}
  .md .dur{font-size:9px;padding:2px 7px;border-radius:6px;background:var(--ac,#1d9bf0);color:#00121f;font-weight:700}
  .md .d{font-size:11px;line-height:1.8;opacity:.85;white-space:pre-wrap;
         font-family:ui-monospace,'SF Mono',Consolas,monospace}
  .st{display:flex;gap:16px;margin-top:9px;font-size:10px;opacity:.55;flex-wrap:wrap}
  .st .lk{color:#f91880;opacity:.9}

  /* 双列卡（小黄书 / B站 / 暗瓣 / 影院） */
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px 12px}
  .card{border-radius:12px;overflow:hidden;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}
  .card .cv{height:104px;display:grid;place-items:center;font-size:26px;position:relative}
  .card .cv .b{position:absolute;left:6px;top:6px;font-size:8.5px;padding:1px 6px;border-radius:5px;
               background:rgba(0,0,0,.5);color:#fff}
  .card .cv .d2{position:absolute;right:6px;bottom:6px;font-size:8.5px;padding:1px 5px;border-radius:5px;
                background:rgba(0,0,0,.72);color:#fff}
  .card .cb{padding:8px 9px 10px}
  .card .t{font-size:11px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .card .s{font-size:9.5px;opacity:.5;margin-top:5px;display:flex;justify-content:space-between;gap:6px}
  .card .rt{color:var(--ac,#00c853);font-weight:700;opacity:.95}

  /* 评论区 */
  .cbar{display:flex;gap:18px;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.08);
        font-size:10.5px;opacity:.55;flex-wrap:wrap}
  .cmt{display:flex;gap:10px;padding:11px 14px;border-bottom:1px solid rgba(255,255,255,.06)}
  .cmt .ca{width:28px;height:28px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;
           font-size:11px;font-weight:700;color:#12080f}
  .cmt .cb{flex:1 1 auto;min-width:0}
  .cmt .ch{display:flex;gap:5px;align-items:center;font-size:11.5px;flex-wrap:wrap}
  .cmt .ch .t{opacity:.5;font-weight:400;font-size:10px}
  .cmt .ct{font-size:11.5px;line-height:1.7;margin-top:3px;white-space:pre-wrap}
  .cmt.folded{opacity:.5}.cmt.folded .ct{font-style:italic}
  .cin{display:flex;gap:8px;padding:9px 14px 14px;align-items:center}
  .cin .ib{flex:1 1 auto;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);
           border-radius:999px;padding:8px 12px;font-size:11px;opacity:.45}
  .cin .sb{width:30px;height:30px;border-radius:50%;background:var(--ac,#1d9bf0);color:#00121f;border:0;font-weight:700}
`;

const APP = {
    weibo:  { name: '淫博',     accent: '#ff8200', bg: '#0a0a0c', tabs: ['关注', '推荐', '热门', '视频'] },
    xhs:    { name: '小黄书',   accent: '#ff2442', bg: '#111014', tabs: ['关注', '发现', '附近', '贵宾直达'] },
    bili:   { name: 'BiliTube', accent: '#fb7299', bg: '#0d0d10', tabs: ['推荐', '热门', '直播', '番剧'] },
    douban: { name: '暗瓣电影', accent: '#00c853', bg: '#0e1014', tabs: ['正在热映', '榜单', '片单'] },
    cinema: { name: '恐怖映像馆', accent: '#a855f7', bg: '#080510', tabs: ['场次', '选座', '票夹'] },
    phlive: { name: 'PH LIVE',  accent: '#ff2d55', bg: '#0b0b0d', tabs: ['正在直播', '即将开始', '回放'] },
};

const stripEmoji = (s) => String(s == null ? '' : s)
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B00}-\u{2BFF}]/gu, '')
    .replace(/\s+/g, ' ').trim();

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function shell(appKey, title, right, body, tabs) {
    const a = APP[appKey] || APP.weibo;
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(a.name)}</title>
<style>:root{--ac:${a.accent}}${CSS}</style></head><body><div class="wrap" style="background:${a.bg}">
<div class="bar"><button class="bk">‹</button><b>${esc(title || a.name)}</b><span class="r">${esc(right || '')}</span></div>
${tabs && tabs.length ? `<div class="tabs">${tabs.map((t, i) => `<span class="${i === (tabs.on || 1) ? 'on' : ''}">${esc(t)}</span>`).join('')}</div>` : ''}
${body}
</div></body></html>`;
}

const media = (m) => !m ? '' : `<div class="md">
  <div class="h"><span class="tag">${esc(stripEmoji(m.tag) || '画面')}</span>${m.dur ? `<span class="dur">${esc(m.dur)}</span>` : ''}</div>
  <div class="d">${esc(m.desc || '')}</div></div>`;

const stats = (s) => !s ? '' : `<div class="st">
  ${s.reposts ? `<span>🔁 ${esc(s.reposts)}</span>` : ''}
  ${s.comments ? `<span>💬 ${esc(s.comments)}</span>` : ''}
  ${s.likes ? `<span class="lk">❤️ ${esc(s.likes)}</span>` : ''}
  ${s.views ? `<span>👁 ${esc(s.views)}</span>` : ''}
  ${s.extra ? `<span>${esc(s.extra)}</span>` : ''}</div>`;

/* ---------------- 列表页 ---------------- */
function feedHTML(d) {
    const app = d.app || 'weibo';
    const a = APP[app] || APP.weibo;
    const items = d.items || [];
    let body = '';

    if (app === 'weibo') {
        body = items.map(it => `<div class="item">
          <div class="av" style="background:${esc(it.color || '#ff8200')}">${esc(it.avatar || String(it.name || '').slice(0, 1))}</div>
          <div class="bd">
            <div class="nm">${esc(it.name)}${it.verified ? '<span class="v">✔</span>' : ''}
              ${it.badge ? `<span class="badge">${esc(it.badge)}</span>` : ''}</div>
            <div class="mt">${esc(it.time || '')}</div>
            <div class="tx">${esc(it.text || '')}</div>
            ${media(it.media)}
            ${stats(it.stats)}
          </div></div>`).join('');
    } else if (app === 'xhs') {
        body = `<div class="grid2">${items.map(it => `<div class="card">
          <div class="cv" style="background:${esc(it.coverBg || 'linear-gradient(150deg,#3a2a3f,#1a1420)')}">
            ${it.tag ? `<span class="b">${esc(it.tag)}</span>` : ''}${esc(it.emoji || '🖼')}</div>
          <div class="cb"><div class="t">${esc(it.title || '')}</div>
            <div class="s"><span>${esc(it.author || '')}</span><span>❤️ ${esc(it.likes || '')}</span></div></div>
        </div>`).join('')}</div>`;
    } else if (app === 'bili') {
        body = `<div class="grid2">${items.map(it => `<div class="card">
          <div class="cv" style="background:${esc(it.coverBg || 'linear-gradient(135deg,#ffe4ec,#ffd0dd)')}">${esc(it.emoji || '🎬')}
            ${it.badge ? `<span class="b">${esc(it.badge)}</span>` : ''}
            ${it.dur ? `<span class="d2">${esc(it.dur)}</span>` : ''}</div>
          <div class="cb"><div class="t">${esc(it.title || '')}</div>
            <div class="s"><span>${esc(it.views || '')}</span><span>${esc(it.danmaku || '')}</span></div></div>
        </div>`).join('')}</div>`;
    } else if (app === 'douban') {
        body = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;padding:10px 12px">
          ${items.map(it => `<div>
            <div style="height:112px;border-radius:8px;display:grid;place-items:center;font-size:22px;
                 border:1px solid rgba(255,255,255,.1);background:${esc(it.coverBg || 'linear-gradient(150deg,#1d232b,#0d1116)')}">${esc(it.emoji || '🎞')}</div>
            <div class="rt" style="font-size:9.5px;color:var(--ac);font-weight:700;margin-top:4px">★ ${esc(it.rating || '')}</div>
            <div style="font-size:9.5px;opacity:.55;line-height:1.35;margin-top:1px;
                 display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(it.title || '')}</div>
          </div>`).join('')}</div>`;
    } else if (app === 'cinema') {
        body = items.map(it => `<div style="margin:0 12px 10px;padding:12px;border-radius:13px;
            background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline">
            <div class="nm">${esc(it.title || '')}</div>
            <div style="font-size:9.5px;color:var(--ac)">${esc(it.time || '')}</div></div>
          <div class="mt">${esc(it.film || '')}</div>
          <div class="tx" style="font-size:10.5px;opacity:.7">${esc(it.desc || '')}</div>
        </div>`).join('');
    } else if (app === 'phlive') {
        body = `<div class="grid2">${items.map(it => `<div class="card">
          <div class="cv" style="background:linear-gradient(150deg,#3a0f22,#180a14)">${esc(it.emoji || '🔴')}
            <span class="b" style="background:#ff2d55">● LIVE</span>
            ${it.viewers ? `<span class="d2">👁 ${esc(it.viewers)}</span>` : ''}</div>
          <div class="cb"><div class="t">${esc(it.title || '')}</div>
            <div class="s"><span>${esc(it.sub || '')}</span></div></div>
        </div>`).join('')}</div>`;
    }

    return shell(app, d.title || a.name, d.sub || '', body, a.tabs);
}

/* ---------------- 详情页 ---------------- */
function detailHTML(d) {
    const app = d.app || 'weibo';
    const a = APP[app] || APP.weibo;
    const cmts = (d.comments || []).map(c => `<div class="cmt ${c.folded ? 'folded' : ''}">
        <div class="ca" style="background:${esc(c.color || '#4b5563')}">${esc(c.avatar || String(c.name || '评').slice(0, 1))}</div>
        <div class="cb">
          <div class="ch"><b>${esc(c.name)}</b>${c.verified ? '<span style="color:var(--ac);font-size:10px">✔</span>' : ''}
            ${c.handle ? `<span class="t">· ${esc(c.handle)}</span>` : ''}<span class="t">· ${esc(c.time || '1小时前')}</span></div>
          <div class="ct">${esc(c.text || '')}</div>
          ${c.acts ? `<div class="st" style="margin-top:5px">${esc(c.acts)}</div>` : ''}
        </div></div>`).join('');

    const body = `
      <div class="item" style="border-bottom:0">
        <div class="av" style="background:${esc(d.color || a.accent)}">${esc(d.avatar || String(d.name || '').slice(0, 1))}</div>
        <div class="bd">
          <div class="nm">${esc(d.name || '')}${d.verified ? '<span class="v">✔</span>' : ''}
            ${d.badge ? `<span class="badge">${esc(d.badge)}</span>` : ''}</div>
          <div class="mt">${esc(d.time || '')}</div>
          <div class="tx">${esc(d.text || '')}</div>
        </div></div>
      <div style="padding:0 14px">${media(d.media)}</div>
      <div class="cbar">${stats(d.stats)}</div>
      <div style="padding:12px 14px 6px;font-size:13px;font-weight:700;display:flex;justify-content:space-between">
        <span>评论</span><span style="font-size:10.5px;opacity:.5;font-weight:400">${esc(d.commentHint || '按热度')}</span></div>
      ${cmts}
      <div class="cin"><div class="ib">${esc(d.inputHint || '以贵宾身份评论…')}</div><button class="sb">↑</button></div>`;
    return shell(app, d.pageTitle || '详情', d.right || '', body, null);
}

function build2(data) {
    const t = String(data && data.type || '').toLowerCase();
    if (t === 'z19.feed') return feedHTML(data);
    if (t === 'z19.detail') return detailHTML(data);
    return null;
}

  return { feedHTML, detailHTML, build2 };
})();

/* ================= weibo.js ================= */
const __m_weibo = (() => {

/**
 * 淫博专用模板 —— 白底微博版式（版式参考微博，平台名为淫博）。
 * 只做版式，内容全部来自模型 JSON；示例值一律用「示例…」占位。
 */

const CSS = `
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  html,body{margin:0;padding:0;background:#f2f2f5;color:#333;overflow-x:hidden;
    font-family:-apple-system,'SF Pro Text','PingFang SC','Microsoft YaHei',system-ui,sans-serif;
    width:100%;max-width:430px;margin:0 auto}
  .wrap{min-height:100%;background:#fff;padding-bottom:60px;word-break:break-word}

  /* 顶栏 */
  .bar{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#fff;
       border-bottom:1px solid #ededed;position:sticky;top:0;z-index:6}
  .bar .bk{width:26px;height:26px;border-radius:50%;border:0;background:#f4f4f6;color:#333;
           font-size:13px;line-height:1;font-family:inherit}
  .bar b{font-size:16px;font-weight:600}
  .bar .r{margin-left:auto;font-size:12px;color:#939393}

  /* Tab */
  .tabs{display:flex;background:#fff;border-bottom:1px solid #ededed;position:sticky;top:49px;z-index:5}
  .tabs span{flex:1;text-align:center;padding:11px 0;font-size:14px;color:#666;font-weight:400}
  .tabs span.on{color:#333;font-weight:600;position:relative}
  .tabs span.on::after{content:'';position:absolute;left:50%;transform:translateX(-50%);bottom:0;
    width:28px;height:3px;border-radius:2px;background:#ff8200}

  /* 淫博卡片 */
  .card{padding:13px 14px 8px;border-bottom:8px solid #f5f5f7;background:#fff}
  .card.plain{border-bottom:1px solid #f0f0f0}
  .row{display:flex;gap:10px}
  .av{width:40px;height:40px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;
      font-size:15px;font-weight:600;color:#fff}
  .bd{flex:1 1 auto;min-width:0}
  .nm{font-size:15px;font-weight:600;color:#333;display:flex;align-items:center;gap:4px;flex-wrap:wrap}
  .v{display:inline-flex;align-items:center;justify-content:center;height:15px;min-width:15px;
     padding:0 3px;border-radius:50%;font-size:9px;color:#fff;font-weight:700}
  .v.blue{background:#4a90e2}.v.orange{background:#ff8200}.v.yellow{background:#f5b400}
  .tm{font-size:11.5px;color:#939393;margin-top:3px}
  .tm a{color:#eb7350;text-decoration:none}
  .tx{font-size:15px;line-height:1.62;color:#333;margin-top:7px;white-space:pre-wrap}
  .tx .topic{color:#eb7350}
  .muted{color:#939393;font-size:14px}

  /* 图区（纯文字，无 emoji） */
  .pic{margin-top:9px;border-radius:6px;overflow:hidden;background:#f7f7f9;border:1px solid #eee}
  .pic .ph{display:flex;justify-content:space-between;gap:8px;padding:8px 10px 0}
  .pic .tag{font-size:11px;color:#939393}
  .pic .dur{font-size:11px;color:#ff8200}
  .pic .d{padding:6px 10px 10px;font-size:12.5px;line-height:1.75;color:#555;white-space:pre-wrap;
          font-family:ui-monospace,'SF Mono',Consolas,monospace}

  /* 底部操作 */
  .ops{display:flex;margin-top:9px;border-top:1px solid #f5f5f5}
  .ops div{flex:1;text-align:center;padding:8px 0;font-size:12.5px;color:#939393}
  .ops div.on{color:#ff8200}

  /* 九宫格（列表页可复用） */
  .grid9{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:9px}
  .grid9 div{height:74px;background:#f2f2f5;border-radius:4px;display:grid;place-items:center;
             font-size:11px;color:#b0b0b8;text-align:center;padding:4px}

  /* 主页 */
  .cover{height:150px;background:linear-gradient(150deg,#ffe9d6,#ffd0c2);position:relative}
  .cover .ct{position:absolute;left:12px;top:10px;right:12px;font-size:11px;line-height:1.7;
             color:#8a5a3b;background:rgba(255,255,255,.72);padding:6px 8px;border-radius:6px}
  .phd{position:relative;padding:0 14px}
  .pav{position:absolute;left:14px;top:-32px;width:66px;height:66px;border-radius:50%;
       display:grid;place-items:center;font-size:24px;font-weight:600;color:#fff;border:3px solid #fff;
       box-shadow:0 2px 8px rgba(0,0,0,.12)}
  .pact{display:flex;justify-content:flex-end;gap:8px;padding:10px 0 0}
  .btn{font-size:13px;padding:6px 16px;border-radius:999px;border:1px solid #ff8200;background:#fff;
       color:#ff8200;font-family:inherit}
  .btn.fill{background:#ff8200;color:#fff;border-color:#ff8200;font-weight:600}
  .pname{font-size:19px;font-weight:700;margin-top:6px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
  .pinfo{font-size:12.5px;color:#939393;margin-top:6px;line-height:1.7}
  .ptags{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .tag2{font-size:11px;padding:2px 7px;border-radius:4px;background:#fff6ee;color:#ff8200}
  .tag2.g{background:#f2f2f5;color:#666}
  .bio{font-size:14px;line-height:1.72;color:#444;margin-top:10px;white-space:pre-wrap}
  .pstats{display:flex;gap:20px;margin-top:12px;font-size:12.5px;color:#939393;padding-bottom:12px}
  .pstats b{color:#333;font-size:15px;font-weight:600;margin-right:3px}
  .ptabs{display:flex;border-bottom:1px solid #ededed;background:#fff}
  .ptabs span{flex:1;text-align:center;padding:11px 0;font-size:14px;color:#666}
  .ptabs span.on{color:#333;font-weight:600;position:relative}
  .ptabs span.on::after{content:'';position:absolute;left:50%;transform:translateX(-50%);bottom:0;
    width:28px;height:3px;border-radius:2px;background:#ff8200}
  .pin{margin:10px 14px 0;padding:10px 12px;background:#fff8f2;border:1px solid #ffe2c9;border-radius:6px}
  .pin .k{font-size:11px;color:#ff8200;margin-bottom:4px}
  .pin .t{font-size:14px;line-height:1.65;color:#333}

  /* 评论 */
  .csec{padding:12px 14px 6px;font-size:15px;font-weight:600;color:#333;
        display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid #f0f0f0}
  .csec span{font-size:12px;color:#939393;font-weight:400}
  .cmt{display:flex;gap:9px;padding:11px 14px;border-bottom:1px solid #f5f5f5}
  .cmt .ca{width:32px;height:32px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;
           font-size:12px;font-weight:600;color:#fff}
  .cmt .cb{flex:1 1 auto;min-width:0}
  .cmt .ch{font-size:13px;color:#eb7350;display:flex;gap:5px;align-items:center;flex-wrap:wrap}
  .cmt .ch b{color:#333;font-weight:400}
  .cmt .ch .t{color:#939393;font-size:11.5px;margin-left:auto}
  .cmt .ct{font-size:14px;line-height:1.62;color:#333;margin-top:4px;white-space:pre-wrap}
  .cmt .co{font-size:11.5px;color:#939393;margin-top:6px;display:flex;gap:16px}
  .cmt.folded{opacity:.6}
  .cin{display:flex;gap:8px;padding:10px 14px 16px;align-items:center;background:#fff}
  .cin .ib{flex:1 1 auto;background:#f4f4f6;border-radius:999px;padding:9px 13px;font-size:13px;color:#a0a0a8}
  .cin .sb{width:32px;height:32px;border-radius:50%;background:#ff8200;color:#fff;border:0;font-size:13px}
`;

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* #话题# 上色 */
const topicize = (s) => esc(s).replace(/#([^#\n]{1,24})#/g, '<span class="topic">#$1#</span>');

const vIcon = (verify) => {
    const v = String(verify || '');
    if (!v) return '';
    const cls = v.startsWith('蓝') ? 'blue' : v.startsWith('黄') ? 'yellow' : 'orange';
    return `<span class="v ${cls}">V</span>`;
};

const pic = (m) => !m ? '' : `<div class="pic">
  <div class="ph"><span class="tag">${esc(m.tag || '图')}</span>${m.dur ? `<span class="dur">${esc(m.dur)}</span>` : ''}</div>
  <div class="d">${esc(m.desc || '')}</div></div>`;

const num = (s, a, b) => (s && (s[a] != null ? s[a] : s[b])) || '';
const ops = (s, on) => `<div class="ops">
  <div${on === 'r' ? ' class="on"' : ''}>转发 ${esc(num(s, 'reposts', 'repost'))}</div>
  <div${on === 'c' ? ' class="on"' : ''}>评论 ${esc(num(s, 'comments', 'comment'))}</div>
  <div${on === 'l' ? ' class="on"' : ''}>赞 ${esc(num(s, 'likes', 'like'))}</div></div>`;

function shell(title, right, body, tabs) {
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>淫博</title>
<style>${CSS}</style></head><body><div class="wrap">
<div class="bar"><button class="bk">‹</button><b>${esc(title)}</b><span class="r">${esc(right || '')}</span></div>
${tabs ? `<div class="tabs">${tabs.map((t, i) => `<span class="${i === (tabs.on ?? 1) ? 'on' : ''}">${esc(t)}</span>`).join('')}</div>` : ''}
${body}</div></body></html>`;
}

/* ---------------- 信息流 ---------------- */
function feed(d) {
    const items = (d.items || []).map(it => `
      <div class="card">
        <div class="row">
          <div class="av" style="background:${esc(it.color || '#ff8200')}">${esc(it.avatar || String(it.name || '示').slice(0, 1))}</div>
          <div class="bd">
            <div class="nm">${esc(it.name || '示例账号')}${vIcon(it.verify || it.badge)}</div>
            <div class="tm">${esc(it.time || '示例时间')}</div>
            <div class="tx">${topicize(it.text || '')}</div>
            ${pic(it.media)}
          </div>
        </div>
        ${ops(it.stats)}
      </div>`).join('');

    return shell('淫博', d.sub || '示例', items + '<div style="height:16px"></div>',
        d.tabs || ['关注', '推荐', '热门', '视频']);
}

/* ---------------- 主页 ---------------- */
function profile(d) {
    const s = d.stats || {};
    const posts = (d.posts || []).map(p => `
      <div class="card plain">
        <div class="row">
          <div class="av" style="background:${esc(d.color || '#ff8200')}">${esc(d.avatar || '示')}</div>
          <div class="bd">
            <div class="nm">${esc(d.name || '示例账号')}${vIcon(d.verify)}</div>
            <div class="tm">${esc(p.time || '示例时间')}</div>
            <div class="tx">${topicize(p.text || '')}</div>
            ${pic(p.media)}
          </div>
        </div>
        ${ops({ reposts: p.repost, comments: p.reply, likes: p.like })}
      </div>`).join('');

    const body = `
      <div class="cover"><div class="ct">${esc(d.banner || '示例横幅描述')}</div></div>
      <div class="phd">
        <div class="pav" style="background:${esc(d.color || '#ff8200')}">${esc(d.avatar || '示')}</div>
        <div class="pact">
          <button class="btn">私信</button>
          <button class="btn fill">关注</button>
        </div>
        <div class="pname">${esc(d.name || '示例账号')}${vIcon(d.verify)}</div>
        <div class="ptags">
          ${d.tag ? `<span class="tag2">${esc(d.tag)}</span>` : ''}
          ${d.verify ? `<span class="tag2 g">${esc(d.verify)}</span>` : ''}
          ${d.status ? `<span class="tag2 g">${esc(d.status)}</span>` : ''}
        </div>
        <div class="pinfo">IP 属地 ${esc(d.ip || '示例')} · ${esc(d.join || '示例时间')}加入</div>
        <div class="bio">${esc(d.bio || '示例简介')}</div>
        <div class="pstats">
          <span><b>${esc(s.following ?? '0')}</b>关注</span>
          <span><b>${esc(s.followers ?? '0')}</b>粉丝</span>
          <span><b>${esc(s.posts ?? '0')}</b>淫博</span>
          <span><b>${esc(s.videos ?? '0')}</b>获赞</span>
        </div>
      </div>
      <div class="ptabs"><span class="on">淫博</span><span>相册</span><span>视频</span><span>赞</span></div>
      ${d.pin ? `<div class="pin"><div class="k">置顶</div><div class="t">${topicize(d.pin)}</div></div>` : ''}
      <div style="height:8px"></div>
      ${posts}
      <div style="height:16px"></div>`;

    return shell('主页', `${s.posts ?? ''} 条淫博`, body, null);
}

/* ---------------- 帖子详情 ---------------- */
function testLike(c) { return c.likes || '0'; }

function post(d) {
    const s = d.stats || {};
    const cmts = (d.comments || []).map(c => `
      <div class="cmt ${c.folded ? 'folded' : ''}">
        <div class="ca" style="background:${esc(c.color || '#c9c9d1')}">${esc(c.avatar || String(c.name || '评').slice(0, 1))}</div>
        <div class="cb">
          <div class="ch"><b>${esc(c.name || '示例用户')}</b>${vIcon(c.verify)}<span class="t">${esc(c.time || '刚刚')}</span></div>
          <div class="ct">${topicize(c.text || '')}</div>
          <div class="co">${esc(c.acts || `转发 ${(c.stats||{}).repost||'0'}　评论 ${(c.stats||{}).comment||'0'}　赞 ${(c.stats||{}).like||testLike(c)}`)}</div>
        </div>
      </div>`).join('');

    const body = `
      <div class="card plain" style="border-bottom:0;padding-bottom:0">
        <div class="row">
          <div class="av" style="background:${esc(d.color || '#ff8200')}">${esc(d.avatar || '示')}</div>
          <div class="bd">
            <div class="nm">${esc(d.name || '示例账号')}${vIcon(d.badge || d.verify)}</div>
            <div class="tm">${esc(d.time || '示例时间')}</div>
            <div class="tx">${topicize(d.text || '')}</div>
            ${pic(d.media)}
          </div>
        </div>
        ${ops(s)}
      </div>
      <div class="csec">评论<span>${esc(d.commentHint || '按热度')}</span></div>
      ${cmts}
      <div class="cin"><div class="ib">${esc(d.inputHint || '说点什么…')}</div><button class="sb">↑</button></div>`;

    return shell('淫博', d.name || '', body, null);
}

  return { feed, profile, post };
})();

/* ================= xhs.js ================= */
const __m_xhs = (() => {

/**
 * 小黄书模板 —— 严格仿照十九区原卡的小黄书代码结构（.xhs 容器 / masonry 双列 / hero + pager 详情）。
 * 内容全部来自模型 JSON；示例值统一用「示例…」占位；图区只用文字，不用 emoji。
 */

const CSS = `
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:transparent;color:#1f1f1f;
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
    width:100%;max-width:460px;margin:0 auto}
  .xhs{background:#f4f4f4;border-radius:0;overflow:hidden}

  /* 顶栏 */
  .topbar{position:sticky;top:0;z-index:9;background:rgba(255,255,255,.97);
          padding:12px 14px 0;border-bottom:1px solid #f0f0f0}
  .tabs{display:flex;align-items:center;gap:18px;font-size:16px;color:#8c8c8c;font-weight:600}
  .tabs .on{color:#111;font-size:17px;font-weight:800;position:relative}
  .tabs .on::after{content:"";position:absolute;left:50%;bottom:-7px;width:18px;height:3px;
    border-radius:3px;background:#ff2442;transform:translateX(-50%)}
  .tabs .right{margin-left:auto;font-size:12px;color:#ff2442;font-weight:700}
  .search-row{display:flex;gap:8px;margin:12px 0 8px}
  .search-input{flex:1;min-width:0;background:#f2f2f2;border:1px solid #e5e5e5;border-radius:999px;
    padding:8px 14px;font-size:13px;color:#a0a0a8;font-family:inherit}
  .search-btn{background:#ff2442;color:#fff;border:none;border-radius:999px;
    padding:8px 14px;font-size:12.5px;font-weight:800;font-family:inherit}
  .chips{display:flex;gap:8px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}
  .chips::-webkit-scrollbar{display:none}
  .chip{flex:0 0 auto;background:#f5f5f5;border:1px solid #eee;border-radius:999px;
    padding:5px 12px;font-size:12.5px;color:#555}
  .chip.hot{background:#fff1f3;color:#ff2442;font-weight:700;border-color:#ffc3cf}

  /* 双列瀑布 */
  .masonry{display:flex;gap:8px;padding:8px;align-items:flex-start}
  .col{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}
  .card{background:#fff;border-radius:12px;overflow:hidden;border:1px solid #f3f3f3}
  .cover{position:relative;min-height:176px;padding:12px;display:flex;align-items:flex-end;
    background:linear-gradient(160deg,#2a0812,#120308 70%);color:#fff;
    font-size:12px;line-height:1.45;font-weight:700}
  .cover .cap{position:relative;z-index:1;background:rgba(0,0,0,.38);border-radius:6px;
    padding:4px 7px;font-size:11px;font-weight:400;color:#f3d9e0}
  .badge,.kind{position:absolute;top:8px;z-index:2;background:rgba(0,0,0,.55);border-radius:999px;
    padding:2px 8px;font-size:10px;color:#fff}
  .badge{left:8px}
  .kind{right:8px;border-radius:4px;color:#ffe08a}
  .meta{padding:8px 10px 10px}
  .title{font-size:13.5px;font-weight:800;line-height:1.42;color:#1b1b1b;
    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .row{margin-top:8px;display:flex;justify-content:space-between;align-items:center;
    color:#9a9a9a;font-size:11px}
  .who{display:flex;align-items:center;gap:6px;min-width:0}
  .ava{width:18px;height:18px;border-radius:50%;flex:0 0 18px;
    background:linear-gradient(135deg,#ffb3c1,#ff2442)}
  .who .txt{max-width:108px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

  /* 详情 */
  .back{position:sticky;top:0;z-index:9;display:flex;align-items:center;gap:8px;
    padding:12px 14px;background:#fff;font-size:14px;font-weight:800;border-bottom:1px solid #f0f0f0}
  .hero{min-height:250px;padding:22px 16px 16px;color:#ffe7ee;font-size:13.5px;line-height:1.75;
    background:linear-gradient(160deg,#2a0812,#120308 70%);white-space:pre-wrap}
  .pager{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 10px 0}
  .pbtn{border:1px solid #ffc3cf;background:#fff;color:#ff2442;border-radius:999px;
    padding:4px 10px;font-size:12px;font-weight:800;font-family:inherit}
  .pbtn.on{background:#ff2442;color:#fff;border-color:#ff2442}
  .dots{text-align:center;color:#999;font-size:11px;padding:6px 0 2px}
  .dauthor{display:flex;align-items:center;gap:8px;padding:12px 14px 0}
  .dauthor .ava{width:32px;height:32px;flex:0 0 32px}
  .an{font-size:13px;font-weight:800}
  .am{font-size:11px;color:#9a9a9a;margin-top:2px}
  .jump,.follow{border-radius:999px;padding:6px 12px;font-size:12px;font-weight:800;font-family:inherit}
  .jump{margin-left:auto;background:#fff;color:#ff2442;border:1px solid #ff2442}
  .follow{background:#ff2442;color:#fff;border:none}
  .dtitle{font-size:17px;font-weight:900;line-height:1.45;padding:12px 14px 0}
  .dtext{font-size:14.5px;line-height:1.8;color:#333;padding:8px 14px 0;white-space:pre-wrap}
  .dtags{color:#3a5bd9;font-size:13.5px;line-height:1.7;padding:8px 14px 0}
  .dtime{color:#b0b0b0;font-size:11.5px;padding:8px 14px 0}
  .dstats{display:flex;gap:18px;padding:12px 14px;color:#8b8b8b;font-size:12.5px;
    border-bottom:1px solid #f0f0f0}
  .dstats b{color:#333}
  .cmt-head{padding:12px 14px 4px;font-size:12.5px;color:#8b8b8b}
  #cmts{padding:0 14px 16px}
  .citem{display:flex;gap:9px;margin:14px 0}
  .cava{width:30px;height:30px;border-radius:50%;flex:0 0 30px;background:linear-gradient(135deg,#eee,#ccc)}
  .cname{font-size:12px;color:#888}
  .ctext{font-size:14px;line-height:1.65;margin-top:3px;white-space:pre-wrap}
  .creply{margin-top:8px;background:#f7f7f7;border-radius:8px;padding:8px 10px;
    font-size:12.5px;line-height:1.55}
  .bottom{position:sticky;bottom:0;display:flex;gap:12px;align-items:center;
    padding:9px 12px;background:#fff;border-top:1px solid #f0f0f0;font-size:13px;color:#888}
  .fakein{flex:1;background:#f4f4f4;border-radius:999px;padding:9px 14px;color:#b0b0b0}

  /* 主页（仿原卡 profile 结构） */
  .cover{height:142px;position:relative;
    background:linear-gradient(135deg,#240612 0%,#7a1236 55%,#ff2442 100%);
    padding:12px 14px;display:flex;align-items:flex-end}
  .cover .cap{font-size:11px;line-height:1.52;color:#ffd7e2;background:rgba(0,0,0,.52);
    border-left:3px solid #ff8fb0;border-radius:0 6px 6px 0;padding:6px 9px;font-style:italic;
    margin-left:auto;max-width:72%}
  .profile{background:#fff;padding:0 16px 12px}
  .avatar-row{display:flex;justify-content:space-between;align-items:flex-end;
    margin-top:-34px;position:relative;z-index:2;flex-wrap:wrap;gap:6px}
  .avatar{width:72px;height:72px;border-radius:50%;border:4px solid #fff;
    background:linear-gradient(135deg,#ffc4d2,#ff2442);display:grid;place-items:center;
    font-size:26px;font-weight:700;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.18)}
  .btn-row{display:flex;gap:6px;margin-bottom:4px;align-items:center;flex-wrap:wrap}
  .btn{font-size:11.5px;font-weight:800;padding:6px 12px;border-radius:999px;
    border:1px solid #ddd;background:#fff;color:#333;font-family:inherit}
  .btn.primary{background:#ff2442;border-color:#ff2442;color:#fff}
  .btn.gold{background:linear-gradient(90deg,#ff2442,#ff7a00);border:none;color:#fff}
  .pname{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:18.5px;font-weight:900;margin-top:8px}
  .pv{font-size:12px;color:#1d9bf0}
  .pbadge{font-size:10px;font-weight:800;padding:1.5px 7px;border-radius:4px;
    background:#fff1f3;color:#ff2442;border:1px solid #ffc3cf}
  .pbadge.gold{background:#fdf6e3;color:#9c6f19;border-color:#e8d49a}
  .pbadge.ovul{background:#f0f9ff;color:#0284c7;border-color:#bae6fd}
  .pxhs-id{font-size:11.5px;color:#9a9a9a;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap}
  .pbin{margin-top:10px;font-size:12.8px;line-height:1.72;color:#2c2c2c;background:#fafafa;
    border-radius:10px;padding:10px 12px;border-left:3px solid #ff2442;white-space:pre-wrap}
  .pbin b{color:#ff2442}
  .pstats{display:flex;gap:14px;margin-top:12px;font-size:11.5px;color:#8b8b8b;flex-wrap:wrap;align-items:center}
  .pstats b{color:#1b1b1b;font-size:13.5px;font-weight:900}
  .ptabs{display:flex;background:#fff;border-bottom:1px solid #f0f0f0;position:sticky;top:0;z-index:10}
  .ptab{flex:1;text-align:center;padding:11px 0;font-size:12.5px;font-weight:800;color:#8b8b8b}
  .ptab.on{color:#111;position:relative}
  .ptab.on::after{content:"";position:absolute;left:50%;bottom:0;width:24px;height:3px;
    border-radius:3px;background:#ff2442;transform:translateX(-50%)}
  .ptab .num{font-size:10.5px;color:#b0b0b0;font-weight:600;margin-left:2px}
  .pinbox{background:#fff;padding:12px 16px 4px}
  .pin{border:1px solid #ffd8e0;border-radius:12px;overflow:hidden;margin-bottom:10px}
  .pin .coverbox{min-height:152px;position:relative;padding:34px 12px 12px;
    background:linear-gradient(160deg,#300816,#8e0f2e 60%,#ff2442);
    display:flex;align-items:flex-end;color:#fff;font-size:12px;line-height:1.6}
  .pin .tagpin{position:absolute;top:10px;left:10px;background:#ff2442;color:#fff;
    font-size:10px;font-weight:800;padding:2px 8px;border-radius:999px}
  .pin .kind2{position:absolute;top:10px;right:10px;background:rgba(0,0,0,.55);
    font-size:10px;padding:2px 7px;border-radius:4px;color:#ffe08a;font-weight:700}
  .pin .ptxt{padding:10px 12px;font-size:12.5px;line-height:1.6;color:#333}
  .pblock{background:#fff;margin-top:8px;padding:14px 16px 6px}
  .pblock-h{display:flex;align-items:center;gap:8px;margin-bottom:10px;
    font-size:13.5px;font-weight:900;color:#111}
  .pblock-h .dot{width:6px;height:6px;border-radius:2px;background:#ff2442}
  .pblock-h .hint{margin-left:auto;font-size:11px;color:#999;font-weight:500}
  .grid{display:flex;gap:8px;align-items:flex-start}
  .gcol{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}
  .note{border-radius:10px;overflow:hidden;background:#fff;border:1px solid #f0f0f0}
  .note .cv{min-height:122px;position:relative;padding:26px 8px 8px;display:flex;align-items:flex-end;
    color:#fff;font-size:10.5px;line-height:1.45;
    background:linear-gradient(160deg,#2a0812,#120308 70%)}
  .note .cv .c{background:rgba(0,0,0,.38);border-radius:5px;padding:4px 6px}
  .note .cv .f{position:absolute;top:7px;left:7px;background:rgba(0,0,0,.55);
    border-radius:999px;padding:1px 7px;font-size:9.5px;font-weight:700}
  .note .mm{padding:7px 8px 9px;font-size:11.5px;line-height:1.45;color:#222;
    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .note .a{display:flex;align-items:center;gap:5px;padding:0 8px 8px;font-size:10px;color:#9a9a9a}
  .note .a .ava{width:14px;height:14px;flex:0 0 14px}
  .note .a .l{margin-left:auto}
`;

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const tagLine = (tags) => (tags || []).map(t => `#${esc(t)}#`).join(' ');

/* ---------------- 发现页 ---------------- */
function feed(d) {
    const items = d.items || [];
    const cols = [[], []];
    items.forEach((it, i) => cols[i % 2].push(it));

    const card = (it) => `
      <div class="card">
        <div class="cover">
          ${it.tag ? `<span class="badge">${esc(it.tag)}</span>` : ''}
          ${it.kind ? `<span class="kind">${esc(it.kind)}</span>` : ''}
          <span class="cap">${esc(it.cover || '示例封面')}</span>
        </div>
        <div class="meta">
          <div class="title">${esc(it.title || '示例标题')}</div>
          <div class="row">
            <span class="who"><span class="ava"></span><span class="txt">${esc(it.author || '示例作者')}</span></span>
            <span>赞 ${esc(it.likes || '示例')}</span>
          </div>
        </div>
      </div>`;

    const body = `
      <div class="topbar">
        <div class="tabs">
          ${(d.tabs || ['关注', '发现', '附近']).map((t, i) =>
            `<span class="${i === (d.tabIndex ?? 1) ? 'on' : ''}">${esc(t)}</span>`).join('')}
          <span class="right">贵宾直达</span>
        </div>
        <div class="search-row">
          <div class="search-input">${esc(d.searchHint || '搜帖子、名字、塌房现场…')}</div>
          <button class="search-btn">搜索</button>
        </div>
        <div class="chips">
          ${(d.chips || ['示例话题一', '示例话题二', '示例话题三']).map((c, i) =>
            `<span class="chip${i < 2 ? ' hot' : ''}">#${esc(c)}</span>`).join('')}
        </div>
      </div>
      <div class="masonry">
        <div class="col">${cols[0].map(card).join('')}</div>
        <div class="col">${cols[1].map(card).join('')}</div>
      </div>
      <div style="height:16px"></div>`;

    return wrap('小黄书', body, null);
}

/* ---------------- 笔记详情 ---------------- */
function detail(d) {
    const pages = (d.images && d.images.length) ? d.images
        : ((d.gallery && d.gallery.length) ? d.gallery : ['示例画面描述']);
    const pageHtml = pages.map((p, i) =>
        `<div class="pbtn${i === 0 ? ' on' : ''}" data-i="${i}">${i + 1}</div>`).join('');

    const cmts = (d.comments || []).map(c => `
      <div class="citem ${c.folded ? 'folded' : ''}">
        <div class="cava"></div>
        <div style="flex:1;min-width:0">
          <div class="cname">${esc(c.name || '示例用户')}</div>
          <div class="ctext">${esc(c.text || '示例评论')}</div>
          ${c.reply ? `<div class="creply">${esc(c.reply)}</div>` : ''}
          <div style="font-size:11px;color:#b0b0b0;margin-top:6px">${esc(c.acts || '回复 0　赞 0')}</div>
        </div>
      </div>`).join('');

    const body = `
      <div class="back">‹ ${esc(d.backText || '返回爆料流')}</div>
      <div class="hero" id="hero">${esc(pages[0])}</div>
      <div class="pager">${pageHtml}</div>
      <div class="dots">第 1 / ${pages.length} 张</div>
      <div class="dauthor">
        <div class="ava"></div>
        <div>
          <div class="an">${esc(d.author || d.name || '示例账号')}</div>
          <div class="am">${esc(d.time || '示例时间 · 示例地点')}</div>
        </div>
        <button class="jump">私信</button>
        <button class="follow">关注</button>
      </div>
      <div class="dtitle">${esc(d.title || '示例标题')}</div>
      <div class="dtext">${esc(d.text || '示例正文')}</div>
      ${d.tags && d.tags.length ? `<div class="dtags">${tagLine(d.tags)}</div>` : ''}
      <div class="dtime">${esc(d.time || '')}</div>
      <div class="dstats">
        <span>赞 <b>${esc((d.stats || {}).likes || (d.stats || {}).like || '示例')}</b></span>
        <span>收藏 <b>${esc((d.stats || {}).saves || (d.stats || {}).fav || '示例')}</b></span>
        <span>评论 <b>${esc((d.stats || {}).comments || (d.stats || {}).comment || '示例')}</b></span>
      </div>
      <div class="cmt-head">共 ${(d.comments || []).length} 条评论</div>
      <div id="cmts">${cmts}</div>
      <div class="bottom"><span>♡</span><span>☆</span><span>💬</span><div class="fakein">说点什么…</div></div>`;

    return wrap('笔记', body, pages);
}


/* ---------------- 主页 ---------------- */
function profile(d) {
    const s = d.stats || {};
    const notes = d.notes || [];

    const noteCard = (n) => `
      <div class="note">
        <div class="cv">
          ${n.tag ? `<span class="f">${esc(n.tag)}</span>` : ''}
          <span class="c">${esc(n.cover || '示例封面')}</span>
        </div>
        <div class="mm">${esc(n.title || '示例标题')}</div>
        <div class="a"><span class="ava"></span>${esc(n.time || '示例时间')}<span class="l">赞 ${esc(n.likes || '示例')}</span></div>
      </div>`;

    const cols = [[], []];
    notes.forEach((n, i) => cols[i % 2].push(n));

    const body = `
      <div class="cover"><div class="cap">${esc(d.banner || '示例横幅描述')}</div></div>
      <div class="profile">
        <div class="avatar-row">
          <div class="avatar">${esc(d.avatar || '示')}</div>
          <div class="btn-row">
            <button class="btn">私信</button>
            <button class="btn gold">贵宾直达</button>
            <button class="btn primary">关注</button>
          </div>
        </div>
        <div class="pname">${esc(d.name || '示例账号')}<span class="pv">✔</span>
          ${d.badge ? `<span class="pbadge">${esc(d.badge)}</span>` : ''}
          ${d.gold ? '<span class="pbadge gold">金主认证</span>' : ''}
          ${d.status ? `<span class="pbadge ovul">${esc(d.status)}</span>` : ''}
        </div>
        <div class="pxhs-id">
          <span>小黄书号：${esc(d.uid || '示例')}</span>
          <span>IP 属地：${esc(d.ip || '示例')}</span>
          <span>${esc(d.join || '示例日期')}加入</span>
        </div>
        <div class="pbin">${esc(d.bio || '示例简介')}</div>
        <div class="pstats">
          <span><b>${esc(s.following ?? '示例')}</b> 关注</span>
          <span><b>${esc(s.followers ?? '示例')}</b> 粉丝</span>
          <span><b>${esc(s.likes ?? '示例')}</b> 获赞</span>
          <span><b>${esc(s.notes ?? '示例')}</b> 笔记</span>
        </div>
      </div>
      <div class="ptabs">
        <span class="ptab on">笔记<span class="num">${esc(s.notes ?? '')}</span></span>
        <span class="ptab">收藏</span>
        <span class="ptab">赞过</span>
      </div>
      <div class="pinbox">
        ${d.pin ? `<div class="pin">
          <div class="coverbox">
            <span class="tagpin">置顶</span>
            ${d.pin.kind ? `<span class="kind2">${esc(d.pin.kind)}</span>` : ''}
            ${esc(d.pin.cover || '示例置顶封面描述')}
          </div>
          <div class="ptxt">${esc(d.pin.text || '示例置顶内容')}</div>
        </div>` : ''}
      </div>
      <div class="pblock">
        <div class="pblock-h"><span class="dot"></span>她的笔记<span class="hint">示例</span></div>
        <div class="grid">
          <div class="gcol">${cols[0].map(noteCard).join('')}</div>
          <div class="gcol">${cols[1].map(noteCard).join('')}</div>
        </div>
      </div>
      <div style="height:16px"></div>`;

    return wrap('主页', body, null);
}

/* 组装 + pager 交互 */
function wrap(title, body, pages) {
    const data = JSON.stringify(pages || []);
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<style>${CSS}</style></head><body>
<div class="xhs">${body}</div>
<script>
  const PAGES = ${data};
  const hero = document.getElementById('hero');
  if (PAGES && PAGES.length) {
    document.querySelectorAll('.pbtn').forEach(b => {
      b.onclick = () => {
        document.querySelectorAll('.pbtn').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        hero.textContent = PAGES[Number(b.dataset.i)] || '';
        const dots = document.querySelector('.dots');
        if (dots) dots.textContent = '第 ' + (Number(b.dataset.i) + 1) + ' / ' + PAGES.length + ' 张';
      };
    });
  }
</script>
</body></html>`;
}

  return { feed, detail, profile };
})();

/* ================= bili.js ================= */
const __m_bili = (() => {

/**
 * BiliTube 模板 —— 仿十九区原卡的 B 站页面（.bili-player-app 播放器 / 深色舞台 + 弹幕 + 三连）。
 * 内容全部来自模型 JSON；示例值用「示例…」占位；画面只用文字。
 */

const CSS = `
  *{box-sizing:border-box}
  :root{--bili-pink:#fb7299;--bili-blue:#00aeec;--bili-dark:#18191c}
  html,body{margin:0;padding:0;background:#f1f2f3;color:#18191c;
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
    width:100%;max-width:460px;margin:0 auto}
  .app{background:#fff;min-height:100%;overflow:hidden}

  /* 首页 */
  .home-top{background:#fff;border-bottom:1px solid #e3e5e7;position:sticky;top:0;z-index:9}
  .home-brand{display:flex;align-items:center;gap:8px;padding:10px 14px 8px}
  .logo{font-size:17px;font-weight:900;color:var(--bili-pink);letter-spacing:-.5px}
  .home-brand .r{margin-left:auto;display:flex;gap:8px;color:#61666d;font-size:12px}
  .home-tabs{display:flex;gap:16px;padding:0 14px 8px;font-size:14px;color:#61666d;font-weight:600}
  .home-tabs .on{color:#18191c;position:relative}
  .home-tabs .on::after{content:"";position:absolute;left:50%;bottom:-6px;width:18px;height:3px;
    border-radius:3px;background:var(--bili-pink);transform:translateX(-50%)}

  .vgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px}
  .vcard{background:#fff;border-radius:10px;overflow:hidden;border:1px solid #eef0f2}
  .thumb{position:relative;height:104px;display:flex;align-items:flex-end;padding:8px;
    background:radial-gradient(circle at 50% 40%,#2b1825 0%,#0f1014 78%);
    color:#dcdde0;font-size:10.5px;line-height:1.45}
  .thumb .b{position:absolute;top:6px;left:6px;background:var(--bili-pink);color:#fff;
    font-size:9px;font-weight:800;padding:1px 6px;border-radius:4px}
  .thumb .d{position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,.7);color:#fff;
    font-size:9.5px;padding:1px 5px;border-radius:4px}
  .vmeta{padding:7px 8px 9px}
  .vtitle{font-size:12.5px;font-weight:700;line-height:1.4;color:#18191c;
    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .vsub{font-size:10.5px;color:#9499a0;margin-top:5px;display:flex;justify-content:space-between;gap:6px}

  /* 播放页 */
  .topbar{background:#18191c;color:#fff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center}
  .back{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.2);
    border-radius:999px;padding:4px 12px;font-size:12px;font-weight:700;font-family:inherit}
  .bvid{font-size:11.5px;color:#9499a0;font-family:monospace}

  .stage{background:radial-gradient(circle at 50% 40%,#2b1825 0%,#0f1014 75%);
    color:#fff;min-height:300px;display:flex;flex-direction:column;justify-content:space-between;padding:12px 16px}
  .stage-top{display:flex;justify-content:space-between;align-items:center;font-size:11px}
  .q{background:var(--bili-pink);color:#fff;font-weight:800;padding:2px 8px;border-radius:4px}
  .online{background:rgba(0,0,0,.6);color:#00fa9a;padding:2px 8px;border-radius:4px;font-weight:700}

  .dmlayer{margin:6px 0;font-size:12px;font-weight:700;line-height:1.7;text-shadow:1px 1px 2px #000}
  .dm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .dm.gold{color:#ffe08a}

  .frame{background:rgba(15,17,23,.86);border:1px solid #3c404d;border-left:4px solid var(--bili-pink);
    border-radius:6px;padding:12px 14px}
  .frame .ft{font-size:11.5px;font-weight:800;color:var(--bili-blue);margin-bottom:6px;
    display:flex;justify-content:space-between}
  .frame .fc{font-size:13px;line-height:1.65;color:#f1f2f5;white-space:pre-wrap}

  .ctrl{margin-top:10px}
  .pbar{width:100%;height:5px;background:rgba(255,255,255,.2);border-radius:3px;overflow:hidden;margin-bottom:8px}
  .pfill{height:100%;background:linear-gradient(90deg,var(--bili-blue),var(--bili-pink))}
  .arow{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:11.5px}
  .sendbar{flex:1;display:flex;gap:6px;min-width:180px}
  .dmin{flex:1;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);
    border-radius:999px;color:#b9bcc2;font-size:11.5px;padding:4px 12px}
  .dmbtn{background:var(--bili-pink);color:#fff;border:none;border-radius:999px;padding:4px 12px;
    font-size:11.5px;font-weight:700;font-family:inherit}

  .panel{padding:14px 16px;border-bottom:1px solid #e3e5e7}
  .upbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
  .upleft{display:flex;align-items:center;gap:10px}
  .upava{width:38px;height:38px;border-radius:50%;background:var(--bili-pink);color:#fff;
    display:grid;place-items:center;font-weight:900;font-size:14px}
  .upname{font-size:13.5px;font-weight:800;color:var(--bili-pink)}
  .upsub{font-size:11px;color:#9499a0}
  .fbtn{background:var(--bili-pink);color:#fff;border:none;border-radius:999px;padding:6px 16px;
    font-size:12px;font-weight:800;font-family:inherit}
  .vtitle{font-size:16px;font-weight:900;line-height:1.4;margin-bottom:6px}
  .vstats{font-size:11.5px;color:#9499a0;margin-bottom:12px}
  .sanlian{display:flex;gap:8px;flex-wrap:wrap}
  .act{flex:1;min-width:78px;background:#f1f2f3;border:1px solid #e3e5e7;color:#61666d;
    border-radius:8px;padding:7px 10px;font-size:12px;font-weight:700;text-align:center;font-family:inherit}
  .act.air{background:linear-gradient(90deg,var(--bili-pink),#ff5c8a);color:#fff;border:none}

  .parts{padding:12px 16px;background:#fafafa;border-bottom:1px solid #e3e5e7}
  .parts-h{font-size:12.5px;font-weight:800;margin-bottom:8px;display:flex;justify-content:space-between}
  .pchips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
  .pchips::-webkit-scrollbar{display:none}
  .pchip{flex:0 0 auto;background:#fff;border:1px solid #e3e5e7;border-radius:6px;padding:5px 10px;
    font-size:11.5px;color:#61666d}
  .pchip.on{background:#fff0f5;border-color:var(--bili-pink);color:var(--bili-pink);font-weight:700}

  .cmt{padding:14px 16px}
  .cmt h4{margin:0 0 10px;font-size:13px;font-weight:900;display:flex;justify-content:space-between}
  .cmt h4 span{font-size:11px;color:#9499a0;font-weight:400}
  .cit{display:flex;gap:9px;margin-bottom:14px}
  .cav{width:28px;height:28px;border-radius:50%;background:#e3e5e7;flex:0 0 28px}
  .cn{font-size:11.5px;color:#9499a0}
  .ct{font-size:13px;line-height:1.6;margin-top:3px}
  .csub{font-size:11.5px;color:#00aeec;margin-top:4px}
  .pad{height:16px}

  /* 个人空间 */
  .sp-cover{height:128px;background:linear-gradient(135deg,#2b1825 0%,#5a2140 55%,#fb7299 100%);
    position:relative;display:flex;align-items:flex-end;padding:10px 14px}
  .sp-cover .cap{font-size:10.5px;line-height:1.55;color:#ffd9e6;background:rgba(0,0,0,.45);
    border-left:3px solid #fb7299;border-radius:0 6px 6px 0;padding:5px 8px;margin-left:auto;max-width:72%}
  .sp-head{background:#fff;padding:0 16px 12px}
  .sp-avrow{display:flex;justify-content:space-between;align-items:flex-end;margin-top:-30px;
    position:relative;z-index:2;flex-wrap:wrap;gap:6px}
  .sp-ava{width:66px;height:66px;border-radius:50%;border:4px solid #fff;background:#fb7299;
    color:#fff;display:grid;place-items:center;font-size:20px;font-weight:900;
    box-shadow:0 4px 14px rgba(0,0,0,.16)}
  .sp-btns{display:flex;gap:6px;margin-bottom:4px;flex-wrap:wrap}
  .sp-btn{font-size:11.5px;font-weight:800;padding:6px 14px;border-radius:999px;
    border:1px solid #e3e5e7;background:#fff;color:#61666d;font-family:inherit}
  .sp-btn.pri{background:#fb7299;border-color:#fb7299;color:#fff}
  .sp-name{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:18px;font-weight:900;margin-top:8px}
  .lv{font-size:9.5px;font-weight:800;color:#fff;background:linear-gradient(90deg,#fb7299,#ff5c8a);
    padding:1px 6px;border-radius:4px}
  .sp-badge{font-size:10px;font-weight:800;padding:1.5px 7px;border-radius:4px;
    background:#fff0f5;color:#fb7299;border:1px solid #ffc3d3}
  .sp-id{font-size:11.5px;color:#9499a0;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap}
  .sp-sign{margin-top:10px;font-size:12.5px;line-height:1.7;color:#2c2c2c;background:#fafafa;
    border-radius:10px;padding:10px 12px;border-left:3px solid #fb7299;white-space:pre-wrap}
  .sp-stats{display:flex;gap:16px;margin-top:12px;font-size:11.5px;color:#9499a0;flex-wrap:wrap}
  .sp-stats b{color:#18191c;font-size:13.5px;font-weight:900}
  .sp-tabs{display:flex;background:#fff;border-bottom:1px solid #e3e5e7;position:sticky;top:0;z-index:8}
  .sp-tab{flex:1;text-align:center;padding:11px 0;font-size:12.5px;font-weight:800;color:#9499a0}
  .sp-tab.on{color:#18191c;position:relative}
  .sp-tab.on::after{content:"";position:absolute;left:50%;bottom:0;width:24px;height:3px;
    border-radius:3px;background:#fb7299;transform:translateX(-50%)}
  .sp-sec{background:#fff;padding:12px 16px 6px}
  .sp-sec-h{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:13px;font-weight:900}
  .sp-sec-h .dot{width:6px;height:6px;border-radius:2px;background:#fb7299}
  .sp-sec-h .hint{margin-left:auto;font-size:11px;color:#9499a0;font-weight:400}
  .vrow{display:flex;gap:9px;padding:7px 0}
  .vthumb{width:112px;height:66px;border-radius:6px;flex:0 0 112px;position:relative;
    background:radial-gradient(circle at 50% 40%,#2b1825 0%,#0f1014 78%);
    color:#dcdde0;font-size:9.5px;line-height:1.4;padding:6px;display:flex;align-items:flex-end}
  .vthumb .d{position:absolute;right:4px;bottom:4px;background:rgba(0,0,0,.7);color:#fff;
    font-size:9px;padding:1px 4px;border-radius:3px}
  .vinfo{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center}
  .vt{font-size:12.5px;font-weight:700;line-height:1.4;display:-webkit-box;
    -webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .vs{font-size:10.5px;color:#9499a0;margin-top:5px}
  .sp-pin{margin:10px 16px 0;border:1px solid #ffd9e6;border-radius:10px;overflow:hidden}
  .sp-pin .h{background:#fff0f5;color:#fb7299;font-size:10.5px;font-weight:800;padding:4px 10px}
  .sp-pin .b{padding:9px 10px;font-size:12.5px;line-height:1.6;color:#333}
`;

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(body) {
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>PiliPili</title>
<style>${CSS}</style></head><body><div class="app">${body}</div></body></html>`;
}

/* ---------------- 首页 ---------------- */
function feed(d) {
    const cards = (d.items || []).map(v => `
      <div class="vcard">
        <div class="thumb">
          ${v.badge ? `<span class="b">${esc(v.badge)}</span>` : ''}
          ${esc(v.cover || '示例封面')}
          ${v.dur ? `<span class="d">${esc(v.dur)}</span>` : ''}
        </div>
        <div class="vmeta">
          <div class="vtitle">${esc(v.title || '示例标题')}</div>
          <div class="vsub"><span>${esc(v.views || '示例播放')}</span><span>${esc(v.danmaku || '示例弹幕')}</span></div>
        </div>
      </div>`).join('');

    const body = `
      <div class="home-top">
        <div class="home-brand">
          <span class="logo">pilipili</span>
          <span class="r"><span>搜索</span><span>我的</span></span>
        </div>
        <div class="home-tabs">
          ${(d.tabs || ['推荐', '热门', '直播', '番剧']).map((t, i) =>
            `<span class="${i === (d.tabIndex ?? 0) ? 'on' : ''}">${esc(t)}</span>`).join('')}
        </div>
      </div>
      <div class="vgrid">${cards}</div>
      <div class="pad"></div>`;
    return wrap(body);
}


/* ---------------- 个人空间（UP 主主页） ---------------- */
function space(d) {
    const st = d.stats || {};
    const vids = (d.videos || []).map(v => `
      <div class="vrow">
        <div class="vthumb">
          ${esc(v.cover || '示例封面')}
          ${v.dur ? `<span class="d">${esc(v.dur)}</span>` : ''}
        </div>
        <div class="vinfo">
          <div class="vt">${esc(v.title || '示例视频标题')}</div>
          <div class="vs">${esc(v.views || '示例播放')} · ${esc(v.danmaku || '示例弹幕')}</div>
        </div>
      </div>`).join('');

    const body = `
      <div class="topbar">
        <button class="back">‹ ${esc(d.backText || '返回B站主页')}</button>
        <span class="bvid">${esc(d.uid || '示例 UID')}</span>
      </div>
      <div class="sp-cover"><div class="cap">${esc(d.cover || '示例头图描述')}</div></div>
      <div class="sp-head">
        <div class="sp-avrow">
          <div class="sp-ava">${esc(d.avatar || 'UP')}</div>
          <div class="sp-btns">
            <button class="sp-btn">私信</button>
            <button class="sp-btn pri">＋ 关注</button>
          </div>
        </div>
        <div class="sp-name">${esc(d.name || '示例UP主')}
          <span class="lv">LV${esc(d.lv || '6')}</span>
          ${d.badge ? `<span class="sp-badge">${esc(d.badge)}</span>` : ''}
        </div>
        <div class="sp-id">
          <span>UID ${esc(d.uid || '示例')}</span>
          <span>IP 属地 ${esc(d.ip || '示例')}</span>
          <span>${esc(d.join || '示例日期')}加入</span>
        </div>
        <div class="sp-sign">${esc(d.sign || '示例签名')}</div>
        <div class="sp-stats">
          <span><b>${esc(st.following ?? '示例')}</b> 关注</span>
          <span><b>${esc(st.followers ?? '示例')}</b> 粉丝</span>
          <span><b>${esc(st.likes ?? '示例')}</b> 获赞</span>
          <span><b>${esc(st.videos ?? '示例')}</b> 投稿</span>
        </div>
      </div>
      <div class="sp-tabs">
        <span class="sp-tab on">主页</span><span class="sp-tab">动态</span>
        <span class="sp-tab">投稿</span><span class="sp-tab">收藏</span>
      </div>
      ${d.pin ? `<div class="sp-pin"><div class="h">置顶动态</div><div class="b">${esc(d.pin)}</div></div>` : ''}
      <div class="sp-sec">
        <div class="sp-sec-h"><span class="dot"></span>最新投稿<span class="hint">${esc(d.hint || '示例')}</span></div>
        ${vids || '<div class="vs">示例：暂无投稿</div>'}
      </div>
      <div class="pad"></div>`;

    return wrap(body);
}

/* ---------------- 播放页 ---------------- */
function video(d) {
    const dm = (d.danmaku || []).map(x =>
        `<div class="dm ${x.gold ? 'gold' : ''}">${esc(x.text || '示例弹幕')}</div>`).join('');

    const parts = (d.parts || []).map((p, i) =>
        `<span class="pchip${i === 0 ? ' on' : ''}">${esc(p)}</span>`).join('');

    const cmts = (d.comments || []).map(c => `
      <div class="cit">
        <div class="cav"></div>
        <div>
          <div class="cn">${esc(c.name || '示例用户')}</div>
          <div class="ct">${esc(c.text || '示例评论')}</div>
          ${c.sub ? `<div class="csub">${esc(c.sub)}</div>` : ''}
        </div>
      </div>`).join('');

    const body = `
      <div class="topbar">
        <button class="back">‹ ${esc(d.backText || '返回B站主页')}</button>
        <span class="bvid">${esc(d.bvid || 'BV0000000000')} · ${esc(d.badge || '示例')}</span>
      </div>
      <div class="stage">
        <div class="stage-top">
          <span class="q">${esc(d.quality || '4K 120FPS')}</span>
          <span class="online">${esc(d.online || '示例在线人数')} 人正在看</span>
        </div>
        <div class="dmlayer">
          ${dm || '<div class="dm">示例弹幕</div>'}
        </div>
        <div class="frame">
          <div class="ft"><span>${esc(d.frameLabel || '当前分P画面')}</span><span>${esc(d.frameTag || '示例')}</span></div>
          <div class="fc">${esc(d.frameDesc || '示例画面描述')}</div>
        </div>
        <div class="ctrl">
          <div class="pbar"><div class="pfill" style="width:${esc(d.progress || '50')}%"></div></div>
          <div class="arow">
            <span>${esc(d.timeNow || '00:00')} / ${esc(d.timeAll || '00:00')}</span>
            <div class="sendbar">
              <div class="dmin">发个弹幕见证名场面…</div>
              <button class="dmbtn">发送</button>
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="upbar">
          <div class="upleft">
            <div class="upava">${esc(d.upAvatar || 'UP')}</div>
            <div>
              <div class="upname">${esc(d.up || '示例UP主')}</div>
              <div class="upsub">粉丝 ${esc(d.upFans || '示例')} · 视频 ${esc(d.upVideos || '示例')}</div>
            </div>
          </div>
          <button class="fbtn">＋ 关注</button>
        </div>
        <div class="vtitle">${esc(d.title || '示例视频标题')}</div>
        <div class="vstats">${esc(d.views || '示例播放')} · ${esc(d.danmakuCount || '示例弹幕')} · ${esc(d.date || '示例时间')}</div>
        <div class="sanlian">
          <div class="act">点赞 ${esc(d.like || '示例')}</div>
          <div class="act">投币 ${esc(d.coin || '示例')}</div>
          <div class="act">收藏 ${esc(d.fav || '示例')}</div>
          <div class="act air">空降现场</div>
        </div>
      </div>

      <div class="parts">
        <div class="parts-h"><span>视频选集（${esc((d.parts || []).length || 1)}P）</span><span>${esc(d.partHint || '支持无缝切换')}</span></div>
        <div class="pchips">${parts || '<span class="pchip on">P1 · 示例</span>'}</div>
      </div>

      <div class="cmt">
        <h4>热门评论<span>${esc(d.commentHint || '按热度')}</span></h4>
        ${cmts || '<div class="cn">示例：暂无评论</div>'}
      </div>
      <div class="pad"></div>`;

    return wrap(body);
}

  return { feed, space, video };
})();

/* ================= douban.js ================= */
const __m_douban = (() => {

/**
 * 暗瓣电影模板 —— 仿十九区原卡 Darkban Film 影评卡（深绿暗色 / 评分 / 短评）。
 * 内容全部来自模型 JSON；示例值用「示例…」占位；剧照用文字。
 */

const CSS = `
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:#0b0f0c;color:#dce3de;
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
    width:100%;max-width:460px;margin:0 auto}
  .app{background:#121614;min-height:100vh;border:1px solid #23382b}

  .nav{display:flex;justify-content:space-between;align-items:center;
    border-bottom:1px solid #1f3025;padding:12px 14px}
  .logo{font-size:14px;font-weight:900;color:#00b51d;letter-spacing:.5px}
  .tag{font-size:10.5px;color:#799984;background:#17241c;padding:2px 8px;border-radius:4px;
    border:1px solid #284232}

  /* 首页：三列海报 */
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;padding:12px}
  .pcard{background:#161e19;border:1px solid #24382c;border-radius:8px;overflow:hidden}
  .pbox{height:118px;padding:7px;display:flex;flex-direction:column;justify-content:space-between;
    font-size:9.5px;line-height:1.45;color:#9abfa6;
    background:linear-gradient(160deg,#1d2a22,#0d1512)}
  .pbox .k{background:#00b51d;color:#000;font-weight:900;font-size:8.5px;padding:1px 4px;
    border-radius:2px;align-self:flex-start}
  .pbox .s{font-style:italic;color:#8fae9a;margin-top:5px;
    display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .pmeta{padding:6px 7px 8px}
  .score{font-size:13px;font-weight:900;color:#ffac2d;font-family:Arial,sans-serif}
  .pt{font-size:10px;line-height:1.35;color:#b9c9be;margin-top:2px;
    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .pr{font-size:9px;color:#5d7063;margin-top:4px}

  /* 影片页 */
  .card{padding:14px}
  .head{display:flex;gap:12px;margin-bottom:12px;flex-wrap:wrap}
  .poster{width:110px;min-height:145px;background:#1a241e;border:1px solid #2e4a37;border-radius:6px;
    padding:8px;font-size:10.5px;color:#9abfa6;line-height:1.45;display:flex;
    flex-direction:column;justify-content:space-between;flex:0 0 auto}
  .poster .k{background:#00b51d;color:#000;font-weight:900;padding:1px 4px;border-radius:2px;font-size:9px;
    align-self:flex-start}
  .poster .shot{font-style:italic;margin-top:6px;
    display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}
  .poster .code{font-size:9.5px;color:#6b8774}
  .meta{flex:1;min-width:200px}
  .title{font-size:16px;font-weight:900;color:#fff;line-height:1.35;margin-bottom:6px}
  .props{font-size:11.5px;color:#8c9c91;line-height:1.65;margin-bottom:8px}
  .rate{display:flex;align-items:center;gap:10px;background:#18221c;border:1px solid #24382c;
    padding:6px 10px;border-radius:6px}
  .num{font-size:23px;font-weight:900;color:#ffac2d;font-family:Arial,sans-serif}
  .stars{color:#ffac2d;font-size:12.5px;letter-spacing:2px}
  .rtext{font-size:10.5px;color:#6e8274}

  .syn{background:#161e19;border-left:3px solid #00b51d;padding:8px 12px;font-size:12px;
    line-height:1.65;color:#c4d4c8;margin-bottom:14px;border-radius:0 4px 4px 0;white-space:pre-wrap}

  .ch{font-size:13px;font-weight:900;color:#00b51d;border-bottom:1px solid #23382b;
    padding-bottom:6px;margin-bottom:8px;display:flex;justify-content:space-between}
  .ch span:last-child{font-size:10.5px;color:#5d7063;font-weight:400}
  .ci{padding:8px 0;border-bottom:1px dashed #1f3025;font-size:11.5px;line-height:1.6}
  .ci:last-child{border-bottom:none}
  .cu{display:flex;justify-content:space-between;margin-bottom:3px}
  .un{font-weight:700;color:#98b8a0}
  .un.vip{color:#ffac2d}
  .un.actress{color:#ff69b4}
  .cs{color:#ffac2d;font-size:10.5px;margin-left:6px}
  .vote{color:#5d7063;font-size:10.5px}
  .cc{color:#d6e0d9;margin-top:2px;white-space:pre-wrap}
  .pad{height:14px}

  /* 播放界面 */
  .pbar-top{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;
    background:#0b0f0c;border-bottom:1px solid #1f3025}
  .pbar-top .bk{background:#17241c;border:1px solid #284232;color:#b9c9be;border-radius:999px;
    padding:4px 12px;font-size:11.5px;font-weight:700;font-family:inherit}
  .pbar-top .code{font-size:10.5px;color:#5d7063;font-family:monospace}
  .screen{background:radial-gradient(circle at 50% 40%,#1b2a22 0%,#070b09 78%);
    min-height:270px;display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px}
  .screen .top{display:flex;justify-content:space-between;align-items:center;font-size:10.5px}
  .badge4k{background:#00b51d;color:#000;font-weight:900;padding:2px 7px;border-radius:4px}
  .segs{background:rgba(0,0,0,.55);color:#cfe0d4;padding:2px 8px;border-radius:4px;font-weight:700}
  .frame{background:rgba(10,16,12,.86);border:1px solid #2b3f33;border-left:4px solid #00b51d;
    border-radius:6px;padding:11px 13px;margin:8px 0}
  .frame .ft{font-size:10.5px;font-weight:800;color:#00b51d;margin-bottom:6px;
    display:flex;justify-content:space-between}
  .frame .fc{font-size:12.5px;line-height:1.7;color:#dfe9e2;white-space:pre-wrap}
  .pline{display:flex;align-items:center;gap:9px;font-size:10.5px;color:#8c9c91}
  .ptrack{flex:1;height:5px;background:rgba(255,255,255,.16);border-radius:3px;overflow:hidden}
  .pfill{height:100%;background:linear-gradient(90deg,#00b51d,#7bd88a)}
  .ctrlrow{display:flex;justify-content:space-between;align-items:center;margin-top:9px;
    font-size:11px;color:#b9c9be;flex-wrap:wrap;gap:8px}
  .ctrlrow .c{display:flex;gap:14px;align-items:center}
  .chapters{display:flex;gap:8px;overflow-x:auto;padding:10px 14px;background:#0f1512;
    border-bottom:1px solid #1f3025;scrollbar-width:none}
  .chapters::-webkit-scrollbar{display:none}
  .chp{flex:0 0 auto;background:#17241c;border:1px solid #284232;color:#9abfa6;border-radius:6px;
    padding:5px 10px;font-size:11px;white-space:nowrap}
  .chp.on{background:#003a10;border-color:#00b51d;color:#7bd88a;font-weight:800}
  .pinfo{padding:12px 14px}
  .pinfo .t{font-size:14px;font-weight:900;color:#fff;line-height:1.4}
  .pinfo .m{font-size:11px;color:#8c9c91;line-height:1.7;margin-top:6px}
  .pinfo .syn{background:#161e19;border-left:3px solid #00b51d;padding:8px 12px;font-size:11.5px;
    line-height:1.7;color:#c4d4c8;border-radius:0 4px 4px 0;margin-top:10px;white-space:pre-wrap}

  /* 拍摄入口 */
  .shoot-bar{display:flex;justify-content:flex-end;padding:10px 14px 0}
  .shoot-btn{background:linear-gradient(90deg,#00b51d,#0f7a2e);color:#031006;border:0;
    border-radius:999px;padding:8px 16px;font-size:12px;font-weight:900;font-family:inherit}
  .shoot-mask{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;z-index:50}
  .shoot-mask.on{display:block}
  .shoot{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:460px;
    background:#121614;border-top:1px solid #2b3f33;border-radius:16px 16px 0 0;padding:14px;
    display:none;z-index:51}
  .shoot.on{display:block}
  .shoot h4{margin:0 0 10px;font-size:13px;color:#7bd88a;font-weight:900}
  .shoot label{display:block;font-size:11px;color:#8c9c91;margin:8px 0 4px}
  .shoot input,.shoot textarea{width:100%;background:#0f1512;border:1px solid #284232;border-radius:8px;
    color:#dfe9e2;font-size:12.5px;padding:8px 10px;font-family:inherit;outline:none;resize:none}
  .shoot textarea{min-height:64px}
  .shoot .go{width:100%;margin-top:12px;background:linear-gradient(90deg,#00b51d,#0f7a2e);color:#031006;
    border:0;border-radius:10px;padding:11px;font-size:13px;font-weight:900;font-family:inherit;
    display:none}
  .shoot .go.on{display:block}
`;

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const stars = (n) => {
    const v = Math.max(0, Math.min(5, Math.round(Number(n) || 5)));
    return '★★★★★'.slice(0, v) + '☆☆☆☆☆'.slice(0, 5 - v);
};

const wrap = (body) => `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>暗瓣电影</title>
<style>${CSS}</style></head><body><div class="app">${body}</div></body></html>`;

/* ---------------- 首页 ---------------- */
function feed(d) {
    const cards = (d.items || []).map(m => `
      <div class="pcard">
        <div class="pbox">
          ${m.kind ? `<span class="k">${esc(m.kind)}</span>` : ''}
          <span class="s">${esc(m.shot || '示例剧照描述')}</span>
        </div>
        <div class="pmeta">
          <div class="score">${esc(m.rating || '—')}</div>
          <div class="pt">${esc(m.title || '示例片名')}</div>
          <div class="pr">${esc(m.evaluations || '示例人数评价')}</div>
        </div>
      </div>`).join('');

    const body = `
      <div class="nav">
        <div class="logo">暗瓣电影 · Darkban Film</div>
        <div class="tag">${esc(d.tag || '示例来源')}</div>
      </div>
      <div class="shoot-bar"><button class="shoot-btn" id="shootOpen">＋ 拍摄</button></div>
      <div class="grid">${cards}</div>
      <div class="shoot-mask" id="shootMask"></div>
      <div class="shoot" id="shootBox">
        <h4>新建影片</h4>
        <label>角色</label>
        <input id="shootCast" placeholder="输入人员，如：示例演员（示例身份）">
        <label>剧情</label>
        <textarea id="shootPlot" placeholder="输入剧情梗概"></textarea>
        <button class="go" id="shootGo">拍摄</button>
      </div>
      <script>
        const openBtn = document.getElementById('shootOpen');
        const mask = document.getElementById('shootMask');
        const box = document.getElementById('shootBox');
        const cast = document.getElementById('shootCast');
        const plot = document.getElementById('shootPlot');
        const go = document.getElementById('shootGo');

        const close = () => { mask.classList.remove('on'); box.classList.remove('on'); };
        openBtn.onclick = () => { mask.classList.add('on'); box.classList.add('on'); };
        mask.onclick = close;

        const sync = () => {
          go.classList.toggle('on', !!cast.value.trim() && !!plot.value.trim());
        };
        cast.oninput = sync; plot.oninput = sync;

        go.onclick = () => {
          const cmd = '角色：' + cast.value.trim() + '\n剧情：' + plot.value.trim() + '\n生成对应电影以及简介';
          let sent = false;
          try {
            const d = window.parent.document;
            const ta = d.getElementById('send_textarea');
            if (ta) {
              ta.focus();
              ta.value = cmd;
              ta.dispatchEvent(new Event('input', { bubbles: true }));
              const btn = d.getElementById('send_but');
              if (btn) btn.click();
              else ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, which: 13, bubbles: true }));
              sent = true;
            }
          } catch (e) { sent = false; }
          if (!sent) {
            try { navigator.clipboard.writeText(cmd); } catch (e) {}
            try { window.parent.postMessage({ type: 'z19.command', text: cmd }, '*'); } catch (e) {}
          }
          go.textContent = sent ? '已发送，正在拍摄…' : '已复制指令，请粘贴发送';
          setTimeout(() => { go.textContent = '拍摄'; close(); }, 1200);
        };
      </script>
      <div class="pad"></div>`;
    return wrap(body);
}


/* ---------------- 播放界面 ---------------- */
function player(d) {
    const segs = d.segments || ['第 1 段'];
    const chips = segs.map((sg, i) => `<span class="chp${i === 0 ? ' on' : ''}">${esc(sg)}</span>`).join('');

    const body = `
      <div class="pbar-top">
        <button class="bk">‹ ${esc(d.backText || '返回影片页')}</button>
        <span class="code">${esc(d.code || '示例识别码')}</span>
      </div>
      <div class="screen">
        <div class="top">
          <span class="badge4k">${esc(d.quality || '4K')}</span>
          <span class="segs" id="segTag">${esc(d.segTag || segs[0])}</span>
        </div>
        <div class="frame">
          <div class="ft"><span>${esc(d.frameLabel || '当前画面')}</span><span id="ts">${esc(d.timeNow || '00:00')}</span></div>
          <div class="fc" id="fc">${esc(d.frameDesc || '示例画面描述')}</div>
        </div>
        <div>
          <div class="pline">
            <span>${esc(d.timeNow || '00:00')}</span>
            <div class="ptrack"><div class="pfill" style="width:${esc(d.progress || '12')}%"></div></div>
            <span>${esc(d.timeAll || '00:00')}</span>
          </div>
          <div class="ctrlrow">
            <div class="c"><span style="font-size:15px">▶</span><span>${esc(d.speed || '1.0x')}</span>
              <span>投屏</span><span>收藏</span></div>
            <span>${esc(d.quality2 || '原盘 · 无删减')}</span>
          </div>
        </div>
      </div>
      <div class="chapters">${chips}</div>
      <div class="pinfo">
        <div class="t">《${esc(d.title || '示例片名')}》</div>
        <div class="m">导演: ${esc(d.director || '示例')}　｜　主演: ${esc(d.cast || '示例')}<br>
          类型: ${esc(d.genre || '示例')}　｜　片长: ${esc(d.duration || '示例')}</div>
        <div class="syn">${esc(d.synopsis || '示例简介')}</div>
      </div>
      <div class="pad"></div>
      <script>
        const NAMES = ${JSON.stringify(segs)};
        const FRAMES = ${JSON.stringify(d.frames || [])};
        document.querySelectorAll('.chp').forEach((c, i) => {
          c.onclick = () => {
            document.querySelectorAll('.chp').forEach(x => x.classList.remove('on'));
            c.classList.add('on');
            document.getElementById('segTag').textContent = NAMES[i] || '';
            if (FRAMES[i]) document.getElementById('fc').textContent = FRAMES[i];
            document.getElementById('ts').textContent = '第 ' + (i + 1) + ' 段';
          };
        });
      </script>`;
    return wrap(body);
}

/* ---------------- 影片页 ---------------- */
function film(d) {
    const r = d.rating || {};
    const cmts = (d.comments || []).map(c => `
      <div class="ci">
        <div class="cu">
          <div><span class="un ${c.vip ? 'vip' : ''} ${c.actress ? 'actress' : ''}">${esc(c.name || '示例用户')}</span>
            <span class="cs">${stars(c.stars ?? 5)}</span></div>
          <span class="vote">${esc(c.votes || '示例 有用')}</span>
        </div>
        <div class="cc">${esc(c.text || '示例短评')}</div>
      </div>`).join('');

    const body = `
      <div class="nav">
        <div class="logo">暗瓣电影 · Darkban Film</div>
        <div class="tag">${esc(d.tag || '示例来源')}</div>
      </div>
      <div class="card">
        <div class="head">
          <div class="poster">
            <div>
              <span class="k">${esc(d.quality || '4K 原盘')}</span>
              <div class="shot">【剧照】${esc(d.shot || '示例剧照描述')}</div>
            </div>
            <div class="code">暗网识别码: ${esc(d.code || '示例')}</div>
          </div>
          <div class="meta">
            <div class="title">《${esc(d.title || '示例片名')}》 (${esc(d.year || '示例')})</div>
            <div class="props">
              导演: ${esc(d.director || '示例')}　｜　摄影: ${esc(d.cinematography || '示例')}<br>
              主演: ${esc(d.cast || '示例')}<br>
              类型: ${esc(d.genre || '示例')}　｜　片长: ${esc(d.duration || '示例')}
            </div>
            <div class="rate">
              <div class="num">${esc(r.score || '—')}</div>
              <div>
                <div class="stars">${stars(r.score ?? 5)}</div>
                <div class="rtext">${esc(r.text || '示例：好于 00% 同类 ｜ 0 人评价')}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="syn"><strong>剧情简介：</strong>${esc(d.synopsis || '示例简介')}</div>
        <div class="ch"><span>热门短评 · · · · · ·</span><span>${esc(d.commentHint || '按有用程度排序')}</span></div>
        ${cmts || '<div class="cc">示例：暂无短评</div>'}
      </div>
      <div class="pad"></div>`;
    return wrap(body);
}

  return { feed, player, film };
})();

/* ================= cinema.js ================= */
const __m_cinema = (() => {

/**
 * 恐怖映像馆模板 —— 仿十九区原卡的暗黑影厅（放映孔光束 / 胶片排片 / 弧幕银幕）。
 * 内容全部来自模型 JSON；示例值用「示例…」占位；画面用文字。
 */

const CSS = `
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:#050203;color:#e8e0e2;
    font-family:"Microsoft YaHei","PingFang SC","Helvetica Neue",serif;
    width:100%;max-width:460px;margin:0 auto}
  .hall{position:relative;min-height:100vh;overflow:hidden;
    background:radial-gradient(circle at 50% 15%,#1a080c 0%,#090406 55%,#020102 100%)}
  .beam{position:absolute;top:-30px;left:50%;transform:translateX(-50%);width:85%;height:220px;
    background:linear-gradient(180deg,rgba(220,180,190,.16) 0%,rgba(180,20,40,.05) 60%,transparent 100%);
    clip-path:polygon(42% 0%,58% 0%,100% 100%,0% 100%);pointer-events:none;z-index:2;
    animation:flick 4s infinite alternate}
  @keyframes flick{0%,100%{opacity:.85}45%{opacity:.55}50%{opacity:.95}80%{opacity:.7}}

  .ceiling{position:relative;z-index:4;padding:12px 16px;display:flex;justify-content:space-between;
    align-items:center;gap:8px;flex-wrap:wrap;
    background:linear-gradient(180deg,#0d0305 0%,rgba(13,3,5,.4) 100%);border-bottom:1px solid #330d12}
  .brand{display:flex;align-items:center;gap:8px}
  .exit{background:#042412;border:1px solid #00ff66;color:#00ff66;font-size:10px;font-weight:900;
    padding:2px 7px;border-radius:3px;box-shadow:0 0 8px rgba(0,255,102,.35);letter-spacing:1px}
  .tname{font-size:15px;font-weight:900;color:#f5d5da;letter-spacing:2px;
    text-shadow:0 0 12px rgba(255,20,60,.6)}
  .status{font-size:10.5px;color:#b88a92;background:rgba(40,8,14,.75);border:1px solid #591622;
    padding:4px 10px;border-radius:999px}

  .reels{position:relative;z-index:4;background:#0c0608;border-top:2px dashed #3a1d22;
    border-bottom:2px dashed #3a1d22;padding:8px 12px;display:flex;gap:8px;overflow-x:auto;
    scrollbar-width:none}
  .reels::-webkit-scrollbar{display:none}
  .reel{flex:0 0 auto;min-width:150px;background:#170b0e;border:1px solid #3d1b22;border-radius:6px;
    padding:7px 10px}
  .reel.playing{background:linear-gradient(135deg,#3b0813,#17060a);border-color:#ff2a55;
    box-shadow:0 0 14px rgba(255,42,85,.35)}
  .reel-no{font-size:9.5px;color:#ff6b8b;font-weight:700;display:flex;justify-content:space-between}
  .reel-title{font-size:12px;font-weight:900;color:#fff;margin-top:3px;white-space:nowrap;
    overflow:hidden;text-overflow:ellipsis}

  .stage{position:relative;padding:18px 22px 14px}
  .stage::before,.stage::after{content:"";position:absolute;top:0;bottom:16px;width:16px;
    background:repeating-linear-gradient(90deg,#38040b 0px,#5e0814 6px,#240206 12px);z-index:3;
    box-shadow:0 0 20px rgba(0,0,0,.9)}
  .stage::before{left:0;border-right:1px solid #7a1120}
  .stage::after{right:0;border-left:1px solid #7a1120}

  .screen{position:relative;z-index:4;background:#08090c;border-top:4px solid #3a3d45;
    border-bottom:4px solid #3a3d45;border-left:8px solid #1e2026;border-right:8px solid #1e2026;
    border-radius:14px / 6px;min-height:300px;display:flex;flex-direction:column;
    justify-content:space-between;overflow:hidden;
    box-shadow:0 0 55px rgba(210,35,65,.28),0 18px 35px rgba(0,0,0,.95),inset 0 0 45px rgba(0,0,0,.85)}
  .screen::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:6;
    background:repeating-linear-gradient(0deg,rgba(0,0,0,.14) 0px,rgba(0,0,0,.14) 1px,transparent 1px,transparent 3px),
      radial-gradient(circle at 50% 50%,transparent 55%,rgba(0,0,0,.75) 100%)}
  .hud{position:relative;z-index:7;padding:10px 14px;display:flex;justify-content:space-between;
    align-items:center;font-family:"Courier New",monospace;font-size:10.5px;
    background:linear-gradient(180deg,rgba(0,0,0,.85) 0%,transparent 100%)}
  .fmt{background:rgba(180,10,35,.8);border:1px solid #ff4d6d;color:#fff;padding:2px 8px;
    border-radius:3px;font-weight:700}
  .fps{color:#ff9fb0}
  .body{padding:10px 16px 16px;position:relative;z-index:7}
  .body .line{font-size:12px;line-height:1.8;color:#e6dde0;white-space:pre-wrap}
  .body .cap{font-size:9.5px;color:#8d6a72;margin-bottom:6px;letter-spacing:1px}

  .row{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;
    font-size:10.5px;color:#b88a92;border-top:1px solid #2a1115}
  .row .seat{background:#170b0e;border:1px solid #3d1b22;border-radius:999px;padding:3px 10px}
  .info{padding:12px 16px 16px;background:#0a0406;border-top:1px dashed #3a1d22}
  .info .t{font-size:13.5px;font-weight:900;color:#fff}
  .info .m{font-size:11px;color:#b88a92;line-height:1.7;margin-top:6px}
  .info .d{font-size:11.5px;line-height:1.75;color:#d9cdd0;margin-top:8px;white-space:pre-wrap}
  .pad{height:12px}

  /* 搜索 */
  .searchbox{padding:12px 14px;background:#0a0406;border-top:1px dashed #3a1d22}
  .searchbox .row2{display:flex;gap:8px}
  .searchbox input{flex:1;min-width:0;background:#170b0e;border:1px solid #3d1b22;border-radius:999px;
    color:#e8e0e2;font-size:12px;padding:9px 14px;font-family:inherit;outline:none}
  .searchbox input::placeholder{color:#8d6a72}
  .searchbox input:focus{border-color:#ff2a55}
  .searchbox .sbtn{background:linear-gradient(90deg,#b31b38,#ff2a55);color:#fff;border:0;
    border-radius:999px;padding:0 16px;font-size:12px;font-weight:800;font-family:inherit}
  .hotsearch{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}
  .hchip{font-size:10px;color:#b88a92;background:#170b0e;border:1px solid #3d1b22;
    border-radius:999px;padding:3px 9px}
  .hchip.on{color:#ff9fb0;border-color:#7a1120;background:#240e14}

  /* 选片（场次页） */
  .hallinfo{display:flex;gap:8px;padding:10px 14px;flex-wrap:wrap;
    border-bottom:1px dashed #3a1d22;background:#0a0406}
  .chip2{font-size:10px;color:#b88a92;background:#170b0e;border:1px solid #3d1b22;
    border-radius:999px;padding:3px 9px}
  .chip2 b{color:#ff9fb0}
  .filmgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:12px}
  .filmcard{background:#170b0e;border:1px solid #3d1b22;border-radius:8px;overflow:hidden;
    display:flex;flex-direction:column}
  .filmcard.on{border-color:#ff2a55;box-shadow:0 0 14px rgba(255,42,85,.35);
    background:linear-gradient(135deg,#3b0813,#17060a)}
  .filmcard .cover{height:96px;padding:8px;display:flex;flex-direction:column;justify-content:space-between;
    background:radial-gradient(circle at 50% 20%,#2a0b12 0%,#0a0406 80%);
    font-size:9.5px;line-height:1.5;color:#c9aab2;font-style:italic}
  .filmcard .cover .no{font-style:normal;font-size:9px;color:#ff6b8b;font-weight:700;
    display:flex;justify-content:space-between}
  .filmcard .m{padding:8px 9px 10px}
  .filmcard .t{font-size:11.5px;font-weight:900;color:#fff;line-height:1.35;
    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .filmcard .d{font-size:9.5px;color:#b88a92;line-height:1.55;margin-top:5px;
    display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .filmcard .seat2{font-size:9.5px;color:#7bd88a;margin-top:5px}
  .bottombar{display:flex;gap:10px;align-items:center;padding:12px 14px;background:#0a0406;
    border-top:1px dashed #3a1d22}
  .bottombar .fake{flex:1;background:#170b0e;border:1px solid #3d1b22;border-radius:999px;
    padding:8px 12px;font-size:11px;color:#8d6a72}
  .bottombar .go2{background:linear-gradient(90deg,#b31b38,#ff2a55);color:#fff;border:0;
    border-radius:999px;padding:8px 16px;font-size:11.5px;font-weight:800;font-family:inherit}
`;

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const wrap = (body) => `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>恐怖映像馆</title>
<style>${CSS}</style></head><body><div class="hall">${body}</div></body></html>`;

const ceiling = (d) => `
  <div class="ceiling">
    <div class="brand"><span class="exit">安全出口 EXIT</span>
      <span class="tname">${esc(d.theater || '恐怖映像馆')}</span></div>
    <span class="status">${esc(d.status || '示例状态')}</span>
  </div>`;

const reels = (list, active) => `
  <div class="reels">
    ${(list || []).map((r, i) => `
      <div class="reel${i === (active ?? 0) ? ' playing' : ''}">
        <div class="reel-no"><span>${esc(r.no || '胶片 A-01')}</span><span>${esc(r.time || '00:00')}</span></div>
        <div class="reel-title">${esc(r.title || '示例片名')}</div>
      </div>`).join('')}
  </div>`;


/* ---------------- 选片（场次页） ---------------- */
function feed(d) {
    const items = d.items || [];
    const cards = items.map((it, i) => `
      <div class="filmcard${i === 0 ? ' on' : ''}">
        <div class="cover">
          <div class="no"><span>${esc(it.film || '胶片 A-01')}</span><span>${esc(it.time || '00:00')}</span></div>
          <span>${esc(it.cover || '示例剧照描述')}</span>
        </div>
        <div class="m">
          <div class="t">${esc(it.title || '示例片名')}</div>
          <div class="d">${esc(it.desc || '示例：体验条款')}</div>
          <div class="seat2">${esc(it.seat || '剩余 示例 席')}</div>
        </div>
      </div>`).join('');

    const body = `
      ${ceiling(d)}
      <div class="hallinfo">
        <span class="chip2">厅 <b>${esc(d.room || '4 号')}</b></span>
        <span class="chip2">${esc(d.audio || '示例声场')}</span>
        <span class="chip2">今日 <b>${esc(items.length || 0)}</b> 场</span>
        <span class="chip2">${esc(d.hint || '示例')}</span>
      </div>
      <div class="filmgrid">${cards || '<div class="chip2">示例：暂无排片</div>'}</div>
      <div class="searchbox">
        <div class="row2">
          <input id="cnQ" placeholder="${esc(d.searchHint || '搜片名 / 胶片号 / 主演…')}">
          <button class="sbtn" id="cnGo">搜索</button>
        </div>
        <div class="hotsearch">
          ${(d.hot || ['示例关键词一','示例关键词二','示例关键词三']).map((t, i) =>
            `<span class="hchip${i === 0 ? ' on' : ''}" data-k="${esc(t)}">${esc(t)}</span>`).join('')}
        </div>
      </div>
      <script>
        const q = document.getElementById('cnQ');
        const go = document.getElementById('cnGo');
        const send = (text) => {
          const cmd = '生成恐怖映像馆的应用主页，搜索：' + text;
          let ok = false;
          try {
            const pd = window.parent.document;
            const ta = pd.getElementById('send_textarea');
            if (ta) {
              ta.focus(); ta.value = cmd;
              ta.dispatchEvent(new Event('input', { bubbles: true }));
              const b = pd.getElementById('send_but');
              if (b) b.click();
              else ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, which: 13, bubbles: true }));
              ok = true;
            }
          } catch (e) { ok = false; }
          if (!ok) { try { navigator.clipboard.writeText(cmd); } catch (e) {} }
          go.textContent = ok ? '已发送' : '已复制';
          setTimeout(() => { go.textContent = '搜索'; }, 1200);
        };
        go.onclick = () => { const v = q.value.trim(); if (v) send(v); };
        q.onkeydown = (e) => { if (e.key === 'Enter') go.onclick(); };
        document.querySelectorAll('.hchip').forEach(c => {
          c.onclick = () => {
            document.querySelectorAll('.hchip').forEach(x => x.classList.remove('on'));
            c.classList.add('on');
            q.value = c.dataset.k;
            send(c.dataset.k);
          };
        });
      </script>
      <div class="bottombar">
        <div class="fake">选择场次后点右侧开始放映</div>
        <button class="go2">开始放映</button>
      </div>`;

    return wrap(body);
}

/* ---------------- 放映界面 ---------------- */
function screenView(d) {
    return wrap(`
      ${ceiling(d)}
      ${reels(d.reels, d.activeReel ?? 0)}
      <div class="stage">
        <div class="screen">
          <div class="hud">
            <span class="fmt">${esc(d.format || 'IMAX 3D')}</span>
            <span class="fps">${esc(d.fps || '24FPS')} · ${esc(d.mode || '实体破幕')}</span>
          </div>
          <div class="body">
            <div class="cap">${esc(d.frameLabel || '正在放映')}</div>
            <div class="line">${esc(d.frameDesc || '示例画面描述')}</div>
          </div>
        </div>
      </div>
      <div class="row">
        <span class="seat">${esc(d.seat || '示例座位')}</span>
        <span>${esc(d.audio || '示例声场')}</span>
        <span>${esc(d.time || '00:00')}</span>
      </div>
      <div class="info">
        <div class="t">《${esc(d.title || '示例片名')}》</div>
        <div class="m">${esc(d.meta || '片长 示例分钟 · 导演 示例 · 主演 示例')}</div>
        <div class="d">${esc(d.synopsis || '示例简介')}</div>
      </div>
      <div class="pad"></div>`);
}

  return { feed, screenView };
})();

/* ================= phlive.js ================= */
const __m_phlive = (() => {

/**
 * PH LIVE 模板 —— 仿十九区原卡的直播终端（.ph-live-container / 角色印象色 / 浮动弹幕 / 礼物）。
 * 内容全部来自模型 JSON；示例值用「示例…」占位；画面用文字。
 */

const CSS = `
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:#08080a;color:#f5f6f8;overflow-x:hidden;
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Microsoft YaHei",sans-serif;
    width:100%;max-width:460px;margin:0 auto}
  .app{background:#0c0c0e;min-height:100vh;border-top:3px solid var(--th,#ff2d55);
    box-shadow:0 0 25px var(--thg,rgba(255,45,85,.25))}

  /* 顶栏 */
  .hd{background:#141519;padding:10px 14px;border-bottom:1px solid #282a32;
    display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
  .logo{display:flex;align-items:center;gap:6px;font-size:17px;font-weight:900;color:#f5f6f8}
  .logo b{background:#ff9000;color:#000;padding:2px 6px;border-radius:4px;font-size:13px}
  .livepill{background:rgba(255,30,30,.2);border:1px solid #ff2222;color:#ff4444;font-size:10.5px;
    font-weight:900;padding:3px 8px;border-radius:999px;display:flex;align-items:center;gap:5px}
  .dot{width:7px;height:7px;background:#ff2222;border-radius:50%;animation:blink 1s infinite}
  @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}

  /* Tab */
  .tabs{display:flex;background:#101114;border-bottom:2px solid #282a32;padding:0 12px}
  .tab{padding:10px 14px;font-size:12px;font-weight:700;color:#8e929c;border-bottom:2px solid transparent}
  .tab.on{color:var(--th,#ff2d55);border-bottom-color:var(--th,#ff2d55);background:rgba(255,255,255,.02)}

  /* 主播条 */
  .sbar{padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;
    background:linear-gradient(90deg,#181920 0%,#120a14 100%);border-bottom:1px solid #282a32}
  .sinfo{display:flex;align-items:center;gap:11px}
  .sav{width:52px;height:52px;border-radius:50%;border:2px solid var(--th,#ff2d55);padding:2px;
    background:#000;box-shadow:0 0 12px var(--thg,rgba(255,45,85,.3));flex:0 0 auto}
  .sav .in{width:100%;height:100%;border-radius:50%;background:#252830;display:grid;place-items:center;
    font-size:12px;color:var(--th,#ff2d55);font-weight:800}
  .sname{font-size:14.5px;font-weight:800;display:flex;align-items:center;gap:6px}
  .ttag{font-size:10.5px;font-weight:400;color:var(--th,#ff2d55);background:rgba(255,255,255,.06);
    border:1px solid var(--th,#ff2d55);padding:1px 6px;border-radius:3px}
  .ssub{font-size:11px;color:#8e929c;margin-top:3px}
  .fbtn{background:var(--th,#ff2d55);color:#08080a;border:0;border-radius:999px;padding:6px 14px;
    font-size:11.5px;font-weight:900;font-family:inherit}

  /* 直播画面 */
  .stage{position:relative;min-height:320px;padding:14px 14px;
    background:radial-gradient(circle at 50% 45%,var(--thg,rgba(255,45,85,.3)) 0%,#120a14 55%,#08080a 100%);
    border-bottom:2px solid var(--th,#ff2d55);display:flex;flex-direction:column;justify-content:space-between}
  .hud{display:flex;justify-content:space-between;align-items:center;font-size:10.5px}
  .q{background:rgba(0,0,0,.7);border:1px solid var(--th,#ff2d55);color:var(--th,#ff2d55);
    font-weight:800;padding:2px 7px;border-radius:3px}
  .heat{background:rgba(0,0,0,.7);color:#ffaa00;padding:2px 8px;border-radius:3px;font-weight:700}
  .dm{font-size:12px;font-weight:700;line-height:1.9;text-shadow:1px 1px 2px #000;margin:6px 0}
  .dm .i{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .dm .vip{color:#ffd166}
  .scene{background:rgba(10,10,14,.82);border:1px solid var(--th,#ff2d55);border-left:4px solid var(--th,#ff2d55);
    border-radius:6px;padding:10px 12px}
  .scene .h{font-size:10.5px;color:var(--th,#ff2d55);font-weight:800;margin-bottom:5px;
    display:flex;justify-content:space-between}
  .scene .b{font-size:12px;line-height:1.7;color:#e9e9ee;white-space:pre-wrap}
  .meta{display:flex;justify-content:space-between;font-size:10.5px;color:#8e929c;margin-top:10px;flex-wrap:wrap;gap:8px}

  /* 互动区 */
  .panel{padding:12px 14px;border-bottom:1px solid #282a32}
  .bh{font-size:12px;font-weight:900;margin-bottom:9px;display:flex;justify-content:space-between;
    color:var(--th,#ff2d55)}
  .bh span{color:#8e929c;font-weight:400;font-size:10.5px}
  .gifts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .gift{background:#16171b;border:1px solid #282a32;border-radius:8px;padding:9px 8px;text-align:center}
  .gift .n{font-size:11.5px;font-weight:700}
  .gift .c{font-size:10px;color:#ffaa00;margin-top:3px}
  .dmrow{display:flex;gap:8px;margin-top:10px}
  .dmin{flex:1;background:#16171b;border:1px solid #282a32;border-radius:999px;color:#8e929c;
    font-size:11.5px;padding:8px 13px}
  .dmbtn{background:var(--th,#ff2d55);color:#08080a;border:0;border-radius:999px;padding:0 15px;
    font-size:11.5px;font-weight:900;font-family:inherit}

  /* 房间列表 */
  .rooms{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:12px}
  .room{background:#16171b;border:1px solid #282a32;border-radius:10px;overflow:hidden}
  .room .cv{height:104px;padding:8px;display:flex;flex-direction:column;justify-content:space-between;
    background:radial-gradient(circle at 50% 35%,rgba(255,45,85,.35) 0%,#120a14 75%);
    font-size:10px;line-height:1.45;color:#c9c9d1}
  .room .top{display:flex;justify-content:space-between;font-size:9px;font-weight:800}
  .room .liv{color:#ff4444}
  .room .vv{color:#f5f6f8;background:rgba(0,0,0,.5);padding:1px 5px;border-radius:4px}
  .room .m{padding:8px 9px 10px}
  .room .n{font-size:11.5px;font-weight:800}
  .room .s{font-size:10px;color:#8e929c;margin-top:4px}
  .pad{height:12px}

  /* 即将开始 / 榜单 */
  .sec{padding:12px 14px;border-top:1px solid #282a32}
  .sech{font-size:12px;font-weight:900;color:var(--th,#ff2d55);margin-bottom:9px;
    display:flex;justify-content:space-between}
  .sech span{color:#8e929c;font-weight:400;font-size:10.5px}
  .up{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;margin-bottom:7px;
    background:#16171b;border:1px solid #282a32;border-radius:8px;font-size:11.5px}
  .up .l{display:flex;flex-direction:column;gap:3px}
  .up .t{font-weight:800}
  .up .s{color:#8e929c;font-size:10px}
  .up .w{color:#ffaa00;font-weight:800;font-size:10.5px}

  /* 搜索 */
  .sbox{padding:11px 14px;background:#0a0a0c;border-bottom:1px solid #282a32}
  .sbox .r3{display:flex;gap:8px}
  .sbox input{flex:1;min-width:0;background:#16171b;border:1px solid #282a32;border-radius:999px;
    color:#f5f6f8;font-size:12px;padding:8px 14px;font-family:inherit;outline:none}
  .sbox input::placeholder{color:#8e929c}
  .sbox input:focus{border-color:var(--th,#ff2d55)}
  .sbtn{background:var(--th,#ff2d55);color:#08080a;border:0;border-radius:999px;padding:0 15px;
    font-size:11.5px;font-weight:900;font-family:inherit}
  .hchips{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .hchip2{font-size:10px;color:#8e929c;background:#16171b;border:1px solid #282a32;
    border-radius:999px;padding:3px 9px}
  .hchip2.on{color:var(--th,#ff2d55);border-color:var(--th,#ff2d55)}

  /* 主播主页 */
  .pf-cover{height:132px;background:radial-gradient(circle at 50% 30%,var(--thg,rgba(255,45,85,.35)) 0%,#120a14 70%,#08080a 100%);
    position:relative;display:flex;align-items:flex-end;padding:10px 14px}
  .pf-cover .c{font-size:10.5px;line-height:1.5;color:#d8d8e0;background:rgba(0,0,0,.5);
    border-left:3px solid var(--th,#ff2d55);padding:5px 8px;margin-left:auto;max-width:72%}
  .pf-head{padding:0 14px 12px;background:#0c0c0e}
  .pf-avrow{display:flex;justify-content:space-between;align-items:flex-end;margin-top:-30px}
  .pf-av{width:66px;height:66px;border-radius:50%;border:3px solid var(--th,#ff2d55);background:#000;
    display:grid;place-items:center;font-size:22px;font-weight:900;color:var(--th,#ff2d55);
    box-shadow:0 0 16px var(--thg,rgba(255,45,85,.3))}
  .pf-btns{display:flex;gap:7px;margin-bottom:4px}
  .pf-btn{font-size:11px;font-weight:800;padding:6px 13px;border-radius:999px;
    border:1px solid #282a32;background:#16171b;color:#c9c9d1;font-family:inherit}
  .pf-btn.pri{background:var(--th,#ff2d55);border-color:var(--th,#ff2d55);color:#08080a}
  .pf-name{font-size:18px;font-weight:900;margin-top:8px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
  .pf-tag{font-size:10px;font-weight:400;color:var(--th,#ff2d55);background:rgba(255,255,255,.06);
    border:1px solid var(--th,#ff2d55);padding:1px 6px;border-radius:3px}
  .pf-id{font-size:11px;color:#8e929c;margin-top:5px;display:flex;gap:10px;flex-wrap:wrap}
  .pf-bio{margin-top:10px;font-size:11.5px;line-height:1.7;color:#c9c9d1;background:#16171b;
    border-radius:8px;padding:9px 11px;border-left:3px solid var(--th,#ff2d55);white-space:pre-wrap}
  .pf-stats{display:flex;gap:16px;margin-top:12px;font-size:11px;color:#8e929c;flex-wrap:wrap}
  .pf-stats b{color:#f5f6f8;font-size:13px;font-weight:900}
  .pf-tabs{display:flex;background:#101114;border-top:1px solid #282a32;border-bottom:1px solid #282a32}
  .pf-tab{flex:1;text-align:center;padding:10px 0;font-size:12px;font-weight:700;color:#8e929c}
  .pf-tab.on{color:var(--th,#ff2d55);border-bottom:2px solid var(--th,#ff2d55)}
  .pf-list{padding:12px 14px}
  .pf-item{display:flex;gap:10px;padding:8px 0;border-bottom:1px dashed #24252c}
  .pf-thumb{width:104px;height:62px;border-radius:6px;flex:0 0 104px;
    background:radial-gradient(circle at 50% 40%,var(--thg,rgba(255,45,85,.3)) 0%,#120a14 78%);
    color:#c9c9d1;font-size:9.5px;line-height:1.4;padding:6px;display:flex;align-items:flex-end}
  .pf-info{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center}
  .pf-t{font-size:11.5px;font-weight:800;line-height:1.4}
  .pf-s{font-size:10px;color:#8e929c;margin-top:4px}
`;

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const wrap = (d, body) => {
    const th = d.color || '#ff2d55';
    const thg = d.glow || 'rgba(255,45,85,.30)';
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>PH LIVE</title>
<style>:root{--th:${esc(th)};--thg:${esc(thg)}}${CSS}</style></head><body><div class="app">${body}</div></body></html>`;
};

const header = (d) => `
  <div class="hd">
    <div class="logo">Porn<b>hub</b> LIVE</div>
    <div class="livepill"><span class="dot"></span>${esc(d.liveStatus || '实时直播中')}</div>
  </div>`;

/* ---------------- 直播间列表 ---------------- */
function feed(d) {
    const rooms = (d.items || []).map(r => `
      <div class="room">
        <div class="cv">
          <div class="top"><span class="liv">● LIVE</span><span class="vv">${esc(r.viewers || '示例')}</span></div>
          <span>${esc(r.cover || '示例画面描述')}</span>
        </div>
        <div class="m">
          <div class="n">${esc(r.name || '示例主播')}</div>
          <div class="s">${esc(r.sub || '示例话题')}</div>
        </div>
      </div>`).join('');

    const body = `
      ${header(d)}
      <div class="tabs"><span class="tab on">正在直播</span><span class="tab">即将开始</span><span class="tab">回放</span></div>
      <div class="sbox">
        <div class="r3">
          <input id="plQ" placeholder="${esc(d.searchHint || '搜主播 / 话题 / 房间…')}">
          <button class="sbtn" id="plGo">搜索</button>
        </div>
        <div class="hchips">
          ${(d.hot || ['示例关键词一','示例关键词二','示例关键词三']).map((t, i) =>
            `<span class="hchip2${i === 0 ? ' on' : ''}" data-k="${esc(t)}">${esc(t)}</span>`).join('')}
        </div>
      </div>
      <script>
        const q = document.getElementById('plQ'), go = document.getElementById('plGo');
        const send = (text) => {
          const cmd = '在 PH LIVE 搜索：' + text;
          let ok = false;
          try {
            const pd = window.parent.document, ta = pd.getElementById('send_textarea');
            if (ta) {
              ta.focus(); ta.value = cmd;
              ta.dispatchEvent(new Event('input', { bubbles: true }));
              const b = pd.getElementById('send_but');
              if (b) b.click();
              else ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, which: 13, bubbles: true }));
              ok = true;
            }
          } catch (e) { ok = false; }
          if (!ok) { try { navigator.clipboard.writeText(cmd); } catch (e) {} }
          go.textContent = ok ? '已发送' : '已复制';
          setTimeout(() => { go.textContent = '搜索'; }, 1200);
        };
        go.onclick = () => { const v = q.value.trim(); if (v) send(v); };
        q.onkeydown = (e) => { if (e.key === 'Enter') go.onclick(); };
        document.querySelectorAll('.hchip2').forEach(c => {
          c.onclick = () => {
            document.querySelectorAll('.hchip2').forEach(x => x.classList.remove('on'));
            c.classList.add('on'); q.value = c.dataset.k; send(c.dataset.k);
          };
        });
      </script>
      <div class="rooms">${rooms}</div>
      <div class="sec">
        <div class="sech">即将开始<span>${esc(d.upcomingHint || '预约提醒')}</span></div>
        ${(d.upcoming || []).map(u => `
          <div class="up"><div class="l"><span class="t">${esc(u.name || '示例主播')}</span>
            <span class="s">${esc(u.sub || '示例话题')}</span></div>
            <span class="w">${esc(u.time || '00:00')}</span></div>`).join('')
          || '<div class="up"><div class="l"><span class="t">示例主播</span><span class="s">示例话题</span></div><span class="w">00:00</span></div>'}
      </div>
      <div class="sec">
        <div class="sech">礼物榜<span>${esc(d.rankHint || '本周')}</span></div>
        ${(d.rank || []).map((r, i) => `
          <div class="up"><div class="l"><span class="t">${i + 1}. ${esc(r.name || '示例用户')}</span>
            <span class="s">${esc(r.note || '示例')}</span></div>
            <span class="w">${esc(r.amount || '示例')}</span></div>`).join('')
          || '<div class="up"><div class="l"><span class="t">1. 示例用户</span></div><span class="w">示例</span></div>'}
      </div>
      <div class="pad"></div>`;
    return wrap(d, body);
}


/* ---------------- 主播主页 ---------------- */
function profile(d) {
    const st = d.stats || {};
    const items = (d.streams || []).map(v => `
      <div class="pf-item">
        <div class="pf-thumb">${esc(v.cover || '示例封面描述')}</div>
        <div class="pf-info">
          <div class="pf-t">${esc(v.title || '示例直播标题')}</div>
          <div class="pf-s">${esc(v.meta || '示例时间 · 示例观看')}</div>
        </div>
      </div>`).join('');

    const body = `
      ${header(d)}
      <div class="pf-cover"><div class="c">${esc(d.cover || '示例头图描述')}</div></div>
      <div class="pf-head">
        <div class="pf-avrow">
          <div class="pf-av">${esc(d.avatar || '示')}</div>
          <div class="pf-btns">
            <button class="pf-btn">私信</button>
            <button class="pf-btn pri">关注</button>
          </div>
        </div>
        <div class="pf-name">${esc(d.name || '示例主播')}<span class="pf-tag">${esc(d.tag || '示例人设')}</span></div>
        <div class="pf-id"><span>ID ${esc(d.uid || '示例')}</span><span>开播 ${esc(d.regular || '示例时段')}</span>
          <span>${esc(d.join || '示例日期')}加入</span></div>
        <div class="pf-bio">${esc(d.bio || '示例简介')}</div>
        <div class="pf-stats">
          <span><b>${esc(st.fans ?? '示例')}</b> 粉丝</span>
          <span><b>${esc(st.streams ?? '示例')}</b> 场次</span>
          <span><b>${esc(st.orders ?? '示例')}</b> 被点单</span>
          <span><b>${esc(st.likes ?? '示例')}</b> 获赞</span>
        </div>
      </div>
      <div class="pf-tabs"><span class="pf-tab on">直播中</span><span class="pf-tab">回放</span><span class="pf-tab">档案</span></div>
      <div class="pf-list">${items || '<div class="pf-s">示例：暂无内容</div>'}</div>
      <div class="pad"></div>`;
    return wrap(d, body);
}

/* ---------------- 直播终端 ---------------- */
function live(d) {
    const dm = (d.danmaku || []).map(x =>
        `<div class="i ${x.vip ? 'vip' : ''}">${esc(x.text || '示例弹幕')}</div>`).join('');

    const gifts = (d.gifts || []).map(g => `
      <div class="gift"><div class="n">${esc(g.name || '示例礼物')}</div>
        <div class="c">${esc(g.cost || '示例')}</div></div>`).join('');

    const body = `
      ${header(d)}
      <div class="tabs"><span class="tab on">直播</span><span class="tab">主播档案</span><span class="tab">黑历史</span></div>
      <div class="sbar">
        <div class="sinfo">
          <div class="sav"><div class="in">${esc(d.avatar || '示')}</div></div>
          <div>
            <div class="sname">${esc(d.name || '示例主播')}<span class="ttag">${esc(d.tag || '示例人设')}</span></div>
            <div class="ssub">在线 ${esc(d.viewers || '示例')} · 开播 ${esc(d.duration || '示例')}</div>
          </div>
        </div>
        <button class="fbtn">关注</button>
      </div>
      <div class="stage">
        <div class="hud">
          <span class="q">${esc(d.quality || '1080P 60FPS')}</span>
          <span class="heat">${esc(d.heat || '示例热度')}</span>
        </div>
        <div class="dm">${dm || '<div class="i">示例弹幕</div>'}</div>
        <div>
          <div class="scene">
            <div class="h"><span>${esc(d.frameLabel || '当前机位')}</span><span>${esc(d.cam || '示例机位')}</span></div>
            <div class="b">${esc(d.frameDesc || '示例画面描述')}</div>
          </div>
          <div class="meta">
            <span>麦克风收声 ${esc(d.mic || '示例')}</span>
            <span>${esc(d.mode || '示例模式')}</span>
            <span>${esc(d.time || '00:00')}</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <div class="bh">礼物榜<span>${esc(d.giftHint || '累计 示例')}</span></div>
        <div class="gifts">${gifts || '<div class="gift"><div class="n">示例礼物</div></div>'}</div>
        <div class="dmrow"><div class="dmin">发个弹幕…</div><button class="dmbtn">发送</button></div>
      </div>
      <div class="pad"></div>`;
    return wrap(d, body);
}

  return { feed, profile, live };
})();

/* ================= goofish.js ================= */
const __m_goofish = (() => {

/**
 * 咸鱼（Goofish Z19）模板 —— 亮黄 + 纯黑撞色，二手原味 / 人妻转卖。
 * 内容全部来自模型 JSON；示例值用「示例…」占位；画面用文字。
 */

const CSS = `
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:#f7f7f7;color:#111;overflow-x:hidden;
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
    width:100%;max-width:460px;margin:0 auto}
  .app{background:#fff;min-height:100vh;padding-bottom:56px}

  /* 顶栏 */
  .top{position:sticky;top:0;z-index:9;background:#ffe100;padding:10px 14px 8px}
  .brand{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:900;color:#111}
  .brand .r{margin-left:auto;display:flex;gap:10px;font-size:11px;font-weight:700;color:#5a4b00}
  .search{display:flex;gap:8px;margin-top:9px}
  .search .in{flex:1;background:#fff;border-radius:999px;padding:8px 13px;font-size:12px;color:#a0a0a8}
  .search .btn{background:#111;color:#ffe100;border:0;border-radius:999px;padding:0 14px;
    font-size:11.5px;font-weight:800;font-family:inherit}
  .chips{display:flex;gap:7px;overflow-x:auto;padding:8px 0 2px;scrollbar-width:none}
  .chips::-webkit-scrollbar{display:none}
  .chip{flex:0 0 auto;font-size:11px;padding:4px 11px;border-radius:999px;background:#fff8c9;color:#6b5900}
  .chip.on{background:#111;color:#ffe100;font-weight:800}


  /* ===== 首页（闲鱼式） ===== */
  .yhd{position:sticky;top:0;z-index:20;background:linear-gradient(180deg,#ffe100,#ffe94d);
    padding:10px 12px 8px}
  .yhd .row1{display:flex;align-items:center;gap:9px}
  .yhd .logo{font-size:18px;font-weight:900;color:#111;letter-spacing:-.5px}
  .yhd .sbox{flex:1;display:flex;align-items:center;gap:6px;background:#fff;border-radius:999px;
    padding:7px 12px;font-size:12px;color:#b0b0b8}
  .yhd .ic{width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.08);display:grid;
    place-items:center;font-size:11px;color:#333;font-weight:700}
  .ycats{display:grid;grid-template-columns:repeat(5,1fr);gap:10px 4px;background:#fff;
    padding:12px 10px 10px}
  .ycat{display:flex;flex-direction:column;align-items:center;gap:5px}
  .ycat .e{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:11px;
    font-weight:800;background:#fff6c2;color:#8a6d00}
  .ycat .n{font-size:10px;color:#444;line-height:1.2;text-align:center}
  .ysechead{display:flex;align-items:center;gap:8px;padding:12px 14px 6px;background:#f7f7f7}
  .ysechead b{font-size:14px;font-weight:900;color:#111}
  .ysechead span{margin-left:auto;font-size:10.5px;color:#9a9a9a}
  .ygrid{display:flex;gap:8px;padding:0 10px 8px;align-items:flex-start;background:#f7f7f7}
  .ycol{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}
  .yg{background:#fff;border-radius:10px;overflow:hidden}
  .yimg{position:relative;height:152px;padding:8px;display:flex;align-items:flex-end;
    background:linear-gradient(160deg,#3a3200,#171400 72%);color:#fff6c9;font-size:10px;line-height:1.4}
  .yimg .cap{background:rgba(0,0,0,.4);border-radius:5px;padding:3px 6px}
  .yimg .b{position:absolute;top:6px;left:6px;background:#ffe100;color:#111;font-size:8.5px;
    font-weight:800;padding:1px 6px;border-radius:999px}
  .ybody{padding:7px 8px 9px}
  .yt{font-size:12px;line-height:1.4;color:#222;
    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .yp{display:flex;align-items:baseline;gap:5px;margin-top:5px}
  .yp .v{font-size:15px;font-weight:900;color:#ff3b30;letter-spacing:-.5px}
  .yp .w{font-size:9.5px;color:#9a9a9a}
  .ys{display:flex;align-items:center;gap:5px;margin-top:5px;font-size:9.5px;color:#9a9a9a}
  .ys .a{width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,#ffe100,#e6b800)}
  .ys .d{margin-left:auto}
  .ytab{position:fixed;left:0;right:0;bottom:0;max-width:460px;margin:0 auto;display:grid;
    grid-template-columns:repeat(5,1fr);background:#fff;border-top:1px solid #eee;padding:7px 4px 12px}
  .ytab div{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:9px;color:#9a9a9a}
  .ytab div.on{color:#111;font-weight:800}
  .ytab div.on .dotm{background:#ffe100}
  .ytab .dotm{width:18px;height:18px;border-radius:6px;background:#e8e8e8;display:block}
  .ytab .plus{width:34px;height:34px;border-radius:50%;background:#ffe100;display:grid;place-items:center;
    font-size:16px;font-weight:900;color:#111;margin-top:-8px}

  /* 瀑布流 */
  .grid{display:flex;gap:8px;padding:10px;align-items:flex-start;background:#f7f7f7}
  .col{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}
  .item{background:#fff;border-radius:10px;overflow:hidden;border:1px solid #f0f0f0}
  .cv{position:relative;min-height:150px;padding:10px;display:flex;align-items:flex-end;
    background:linear-gradient(160deg,#3a3200,#171400 70%);color:#fff6c9;font-size:10.5px;line-height:1.45}
  .cv .cap{background:rgba(0,0,0,.42);border-radius:6px;padding:4px 7px;font-size:10px}
  .cv .b{position:absolute;top:7px;left:7px;background:#ffe100;color:#111;font-size:9px;
    font-weight:800;padding:1px 7px;border-radius:999px}
  .cv .w{position:absolute;top:7px;right:7px;background:rgba(0,0,0,.55);color:#fff;font-size:9px;
    padding:1px 6px;border-radius:4px}
  .meta{padding:7px 9px 9px}
  .price{font-size:15px;font-weight:900;color:#ff3b30;letter-spacing:-.5px}
  .price small{font-size:10px;font-weight:400;color:#999;margin-left:4px}
  .t{font-size:12px;line-height:1.45;color:#222;margin-top:4px;
    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .sub{display:flex;justify-content:space-between;gap:6px;margin-top:6px;font-size:9.5px;color:#9a9a9a}
  .tagp{background:#fff4c2;color:#8a6d00;border-radius:4px;padding:1px 5px;font-size:9px}

  /* 详情页 */
  .hero{min-height:240px;padding:14px;display:flex;align-items:flex-end;
    background:linear-gradient(160deg,#3a3200,#171400 70%);color:#fff6c9;font-size:11.5px;line-height:1.6}
  .hero .cap{background:rgba(0,0,0,.42);border-radius:8px;padding:8px 10px;white-space:pre-wrap}
  .pbar{padding:12px 14px;border-bottom:1px solid #f0f0f0}
  .pbig{font-size:24px;font-weight:900;color:#ff3b30;letter-spacing:-1px}
  .ptitle{font-size:15px;font-weight:800;line-height:1.45;margin-top:6px}
  .prow{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
  .pchip{font-size:10px;padding:2px 8px;border-radius:5px;background:#fff4c2;color:#8a6d00}
  .pbody{padding:12px 14px;font-size:13px;line-height:1.8;color:#333;white-space:pre-wrap}
  .stats{display:flex;gap:16px;padding:0 14px 12px;font-size:11.5px;color:#9a9a9a}
  .seller{display:flex;align-items:center;gap:10px;padding:12px 14px;border-top:8px solid #f5f5f5}
  .sav{width:44px;height:44px;border-radius:50%;background:#ffe100;display:grid;place-items:center;
    font-size:17px;font-weight:900;color:#111}
  .sn{font-size:13.5px;font-weight:800}
  .ss{font-size:10.5px;color:#9a9a9a;margin-top:3px}
  .sbtn{margin-left:auto;border:1px solid #ffe100;background:#fff8c9;color:#8a6d00;border-radius:999px;
    padding:6px 12px;font-size:11.5px;font-weight:800;font-family:inherit}
  .csec{padding:12px 14px 4px;font-size:13px;font-weight:800;display:flex;justify-content:space-between;
    border-top:1px solid #f0f0f0}
  .csec span{font-size:11px;color:#9a9a9a;font-weight:400}
  .cmt{display:flex;gap:9px;padding:10px 14px}
  .cav{width:28px;height:28px;border-radius:50%;background:#eee;flex:0 0 auto}
  .cn{font-size:11.5px;color:#9a9a9a}
  .ct{font-size:13px;line-height:1.6;margin-top:3px;white-space:pre-wrap}
  .bottom{position:fixed;left:0;right:0;bottom:0;max-width:460px;margin:0 auto;display:flex;gap:10px;
    align-items:center;padding:10px 14px;background:#fff;border-top:1px solid #eee}
  .bottom .ib{flex:1;background:#f4f4f6;border-radius:999px;padding:9px 13px;font-size:12px;color:#a0a0a8}
  .bottom .buy{background:#111;color:#ffe100;border:0;border-radius:999px;padding:10px 18px;
    font-size:12.5px;font-weight:900;font-family:inherit}
  .bottom .want{background:#ff3b30;color:#fff;border:0;border-radius:999px;padding:10px 16px;
    font-size:12.5px;font-weight:900;font-family:inherit}

  /* 用户主页 */
  .ucover{height:120px;background:linear-gradient(135deg,#3a3200,#ffe100 120%)}
  .uhead{padding:0 14px 12px}
  .uavrow{display:flex;justify-content:space-between;align-items:flex-end;margin-top:-28px}
  .uav{width:64px;height:64px;border-radius:50%;border:3px solid #fff;background:#ffe100;
    display:grid;place-items:center;font-size:22px;font-weight:900;color:#111}
  .ubtn{font-size:11.5px;font-weight:800;border-radius:999px;padding:6px 14px;font-family:inherit;
    border:1px solid #111;background:#fff;color:#111}
  .ubtn.p{background:#111;color:#ffe100}
  .uname{font-size:18px;font-weight:900;margin-top:8px;display:flex;align-items:center;gap:6px}
  .utag{font-size:9.5px;font-weight:800;background:#fff4c2;color:#8a6d00;border-radius:4px;padding:1px 6px}
  .uid{font-size:11px;color:#9a9a9a;margin-top:5px;display:flex;gap:10px;flex-wrap:wrap}
  .ubio{margin-top:10px;font-size:12px;line-height:1.7;color:#333;background:#fafafa;border-radius:8px;
    padding:9px 11px;border-left:3px solid #ffe100;white-space:pre-wrap}
  .ustats{display:flex;gap:18px;margin-top:12px;font-size:11px;color:#9a9a9a}
  .ustats b{color:#111;font-size:13.5px;font-weight:900}
  .utabs{display:flex;border-top:1px solid #f0f0f0;border-bottom:1px solid #f0f0f0;background:#fff}
  .utab{flex:1;text-align:center;padding:10px 0;font-size:12.5px;font-weight:800;color:#9a9a9a}
  .utab.on{color:#111;position:relative}
  .utab.on::after{content:"";position:absolute;left:50%;bottom:0;width:22px;height:3px;
    border-radius:3px;background:#ffe100;transform:translateX(-50%)}
  .pad{height:14px}
`;

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const wrap = (body, withBottom) => `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>咸鱼</title>
<style>${CSS}</style></head><body><div class="app">${body}${withBottom ? '' : '<div class="pad"></div>'}</div></body></html>`;

const top = (d) => `
  <div class="top">
    <div class="brand"><span>咸鱼</span><span class="r"><span>发布</span><span>消息</span></span></div>
    <div class="search"><div class="in">${esc(d.searchHint || '搜同城原味 / 人妻转卖 / 急出…')}</div>
      <button class="btn">搜索</button></div>
    <div class="chips">
      ${(d.chips || ['同城','原味现脱','人妻转卖','急出可刀','包邮']).map((c, i) =>
        `<span class="chip${i === 0 ? ' on' : ''}">${esc(c)}</span>`).join('')}
    </div>
  </div>`;

/* ---------------- 首页（闲鱼式） ---------------- */
function feed(d) {
    const items = d.items || [];
    const cols = [[], []];
    items.forEach((it, i) => cols[i % 2].push(it));

    const card = (it) => `
      <div class="yg">
        <div class="yimg">
          ${it.badge ? `<span class="b">${esc(it.badge)}</span>` : ''}
          <span class="cap">${esc(it.cover || '示例画面描述')}</span>
        </div>
        <div class="ybody">
          <div class="yt">${esc(it.title || '示例标题')}</div>
          <div class="yp"><span class="v">¥${esc(it.price || '0')}</span>
            <span class="w">${esc(it.want || '示例人想要')}</span></div>
          <div class="ys"><span class="a"></span>${esc(it.seller || '示例卖家')}
            <span class="d">${esc(it.dist || '0.0km')}</span></div>
        </div>
      </div>`;

    const body = `
      <div class="yhd">
        <div class="row1">
          <div class="logo">闲鱼</div>
          <div class="sbox xyq">🔍 ${esc(d.searchHint || '搜索你想要的宝贝')}</div>
          <div class="ic">扫</div>
          <div class="ic">信</div>
        </div>
      </div>
      <div class="ycats">
        ${(d.cats || ['闲鱼优品','免费送','同城','验货宝','更多',
                      '原味现脱','人妻转卖','急出清仓','当面验货','我的鱼塘'])
          .map((c, i) => `<div class="ycat"><span class="e">${esc(c.slice(0, 2))}</span><span class="n">${esc(c)}</span></div>`).join('')}
      </div>
      <div class="ysechead"><b>${esc(d.section || '猜你喜欢')}</b><span>${esc(d.sectionHint || '换一批')}</span></div>
      <div class="ygrid">
        <div class="ycol">${cols[0].map(card).join('')}</div>
        <div class="ycol">${cols[1].map(card).join('')}</div>
      </div>
      <div style="height:64px"></div>
      <div class="ytab">
        <div class="on"><span class="dotm"></span>首页</div>
        <div><span class="dotm"></span>会玩</div>
        <div><span class="plus">＋</span>发布</div>
        <div><span class="dotm"></span>消息</div>
        <div><span class="dotm"></span>我的</div>
      </div>`;
    return wrap(body, true);
}

/* ---------------- 商品详情 ---------------- */
function detail(d) {
    const cmts = (d.comments || []).map(c => `
      <div class="cmt"><div class="cav"></div>
        <div style="flex:1;min-width:0">
          <div class="cn">${esc(c.name || '示例用户')}</div>
          <div class="ct">${esc(c.text || '示例评论')}</div>
        </div></div>`).join('');

    const body = `
      <div class="top"><div class="brand"><span>商品详情</span>
        <span class="r"><span>返回</span><span>分享</span></span></div></div>
      <div class="hero"><div class="cap">${esc(d.cover || '示例画面描述')}</div></div>
      <div class="pbar">
        <div class="pbig">¥${esc(d.price || '0')}${d.origin ? ` <small style="font-size:12px;color:#999;font-weight:400">原价 ¥${esc(d.origin)}</small>` : ''}</div>
        <div class="ptitle">${esc(d.title || '示例标题')}</div>
        <div class="prow">
          ${(d.chips || ['示例标签']).map(c => `<span class="pchip">${esc(c)}</span>`).join('')}
        </div>
        <div class="stats"><span>想要 ${esc(d.wants || '示例')}</span>
          <span>浏览 ${esc(d.views || '示例')}</span><span>${esc(d.loc || '示例同城')}</span></div>
      </div>
      <div class="pbody">${esc(d.desc || '示例描述')}</div>
      <div class="seller">
        <div class="sav">${esc(d.avatar || '示')}</div>
        <div><div class="sn">${esc(d.seller || '示例卖家')}</div>
          <div class="ss">${esc(d.credit || '示例信用')} · ${esc(d.sellerNote || '示例')}</div></div>
        <button class="sbtn">进主页</button>
      </div>
      <div class="csec">留言<span>${esc(d.commentHint || '按时间')}</span></div>
      ${cmts || '<div class="cn" style="padding:10px 14px">示例：暂无留言</div>'}
      <div class="bottom"><div class="ib">${esc(d.inputHint || '说点什么…')}</div>
        <button class="want">我想要</button><button class="buy">立即购买</button></div>`;
    return wrap(body, true);
}

/* ---------------- 用户主页 ---------------- */
function profile(d) {
    const st = d.stats || {};
    const list = d.items || [];
    const cols = [[], []];
    list.forEach((it, i) => cols[i % 2].push(it));

    const card = (it) => `
      <div class="item">
        <div class="cv">
          ${it.badge ? `<span class="b">${esc(it.badge)}</span>` : ''}
          <span class="cap">${esc(it.cover || '示例画面描述')}</span>
        </div>
        <div class="meta">
          <div class="price">¥${esc(it.price || '0')}</div>
          <div class="t">${esc(it.title || '示例标题')}</div>
          <div class="sub"><span>${esc(it.want || '示例')}</span>
            ${it.tag ? `<span class="tagp">${esc(it.tag)}</span>` : ''}</div>
        </div>
      </div>`;

    const body = `
      <div class="top"><div class="brand"><span>主页</span>
        <span class="r"><span>返回</span><span>举报</span></span></div></div>
      <div class="ucover"></div>
      <div class="uhead">
        <div class="uavrow">
          <div class="uav">${esc(d.avatar || '示')}</div>
          <div style="display:flex;gap:7px">
            <button class="ubtn">聊天</button>
            <button class="ubtn p">关注</button>
          </div>
        </div>
        <div class="uname">${esc(d.name || '示例卖家')}
          ${d.tag ? `<span class="utag">${esc(d.tag)}</span>` : ''}</div>
        <div class="uid"><span>ID ${esc(d.uid || '示例')}</span><span>${esc(d.credit || '示例信用')}</span>
          <span>${esc(d.loc || '示例同城')}</span></div>
        <div class="ubio">${esc(d.bio || '示例简介')}</div>
        <div class="ustats">
          <span><b>${esc(st.selling ?? '示例')}</b> 在售</span>
          <span><b>${esc(st.sold ?? '示例')}</b> 已卖出</span>
          <span><b>${esc(st.fans ?? '示例')}</b> 粉丝</span>
        </div>
      </div>
      <div class="utabs"><span class="utab on">在售</span><span class="utab">已售出</span><span class="utab">评价</span></div>
      <div class="grid" style="padding-top:9px">
        <div class="col">${cols[0].map(card).join('')}</div>
        <div class="col">${cols[1].map(card).join('')}</div>
      </div>`;
    return wrap(body);
}

  return { feed, detail, profile };
})();

/* ================= pdd.js ================= */
const __m_pdd = (() => {

/**
 * 拼夕夕（PDD-Z19）模板 —— 红金配色，极致低价 + 商家加赠内卷 + 砍一刀活动。
 * 内容全部来自模型 JSON；示例值用「示例…」占位。
 */

const CSS = `
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:#f5f5f7;color:#222;overflow-x:hidden;
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
    width:100%;max-width:460px;margin:0 auto}
  .app{background:#f5f5f7;min-height:100vh;padding-bottom:58px}

  /* 顶栏 */
  .hd{position:sticky;top:0;z-index:20;background:linear-gradient(180deg,#e02e24,#ff4d3a);
    padding:12px 12px 10px;color:#fff}
  .hd .r1{display:flex;align-items:center;gap:9px}
  .hd .logo{font-size:17px;font-weight:900;letter-spacing:-.5px}
  .hd .sbox{flex:1;display:flex;align-items:center;gap:6px;background:#fff;border-radius:999px;
    padding:7px 12px;font-size:12px;color:#b0b0b8}
  .hd .ic{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;
    place-items:center;font-size:11px;font-weight:700}
  .hd .tabs{display:flex;gap:14px;margin-top:9px;font-size:12px;opacity:.88;font-weight:600}
  .hd .tabs .on{opacity:1;font-weight:900;border-bottom:2px solid #fff;padding-bottom:3px}

  /* 补贴横幅 */
  .banner{margin:10px 12px;border-radius:12px;padding:13px 14px;color:#fff;
    background:linear-gradient(120deg,#ff6a00,#e02e24);position:relative;overflow:hidden}
  .banner .t{font-size:15px;font-weight:900;letter-spacing:.5px}
  .banner .s{font-size:10.5px;opacity:.92;margin-top:5px}
  .banner .k{position:absolute;right:10px;top:10px;font-size:10px;background:rgba(0,0,0,.22);
    padding:2px 8px;border-radius:999px}

  /* 九宫功能 */
  .cats{display:grid;grid-template-columns:repeat(5,1fr);gap:11px 4px;background:#fff;
    margin:0 12px 10px;padding:13px 9px;border-radius:12px}
  .cat{display:flex;flex-direction:column;align-items:center;gap:5px}
  .cat .e{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:10px;
    font-weight:800;background:#ffece9;color:#e02e24}
  .cat .n{font-size:9.5px;color:#444;text-align:center;line-height:1.2}
  .cat .n.hot{color:#e02e24;font-weight:800}

  /* 促销条 */
  .strip{display:flex;gap:8px;margin:0 12px 10px}
  .strip div{flex:1;background:#fff;border-radius:10px;padding:9px 10px;display:flex;
    align-items:center;gap:7px;font-size:11px;font-weight:800;color:#e02e24}
  .strip div span{font-size:9.5px;color:#999;font-weight:400}

  /* 双列商品 */
  .grid{display:flex;gap:8px;padding:0 12px;align-items:flex-start}
  .col{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}
  .g{background:#fff;border-radius:10px;overflow:hidden}
  .img{position:relative;height:148px;padding:8px;display:flex;align-items:flex-end;
    background:linear-gradient(160deg,#3a1414,#1a0707 72%);color:#ffd9d2;font-size:10px;line-height:1.4}
  .img .cap{background:rgba(0,0,0,.4);border-radius:5px;padding:3px 6px}
  .img .b{position:absolute;top:6px;left:6px;background:#ffd400;color:#7a2b00;font-size:8.5px;
    font-weight:900;padding:1px 6px;border-radius:999px}
  .body{padding:7px 8px 9px}
  .t{font-size:11.5px;line-height:1.4;color:#222;display:-webkit-box;
    -webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .p{display:flex;align-items:baseline;gap:5px;margin-top:5px}
  .p .v{font-size:16px;font-weight:900;color:#e02e24;letter-spacing:-.6px}
  .p .o{font-size:9.5px;color:#bbb;text-decoration:line-through}
  .p .w{margin-left:auto;font-size:9px;color:#999}
  .gift{margin-top:5px;font-size:9px;color:#e02e24;background:#fff1ef;border-radius:4px;
    padding:2px 6px;display:inline-block}

  /* 详情 */
  .hero{height:230px;padding:12px;display:flex;align-items:flex-end;
    background:linear-gradient(160deg,#3a1414,#1a0707 72%);color:#ffd9d2;font-size:11px;line-height:1.6}
  .hero .cap{background:rgba(0,0,0,.42);border-radius:8px;padding:8px 10px;white-space:pre-wrap}
  .dbar{padding:12px 14px;background:#fff}
  .dprice{display:flex;align-items:baseline;gap:8px}
  .dprice .v{font-size:26px;font-weight:900;color:#e02e24;letter-spacing:-1px}
  .dprice .o{font-size:11px;color:#bbb;text-decoration:line-through}
  .dprice .w{margin-left:auto;font-size:10.5px;color:#999}
  .dtitle{font-size:14px;font-weight:800;line-height:1.45;margin-top:7px}
  .dtags{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .dtag{font-size:9.5px;padding:2px 7px;border-radius:4px;background:#fff1ef;color:#e02e24}
  .gifts{margin:10px 12px;background:#fff;border-radius:12px;padding:12px}
  .gifts h5{margin:0 0 9px;font-size:12.5px;color:#e02e24;display:flex;justify-content:space-between}
  .gifts h5 span{font-size:10px;color:#999;font-weight:400}
  .giftrow{display:flex;justify-content:space-between;padding:7px 0;font-size:11.5px;
    border-bottom:1px dashed #f0f0f0}
  .giftrow:last-child{border:0}
  .giftrow .k{color:#666}
  .giftrow .val{color:#e02e24;font-weight:800}
  .shop{display:flex;align-items:center;gap:10px;margin:0 12px;background:#fff;border-radius:12px;padding:12px}
  .sav{width:44px;height:44px;border-radius:10px;background:#ffe1dc;display:grid;place-items:center;
    font-size:16px;font-weight:900;color:#e02e24}
  .sn{font-size:13px;font-weight:800}
  .ss{font-size:10.5px;color:#999;margin-top:3px}
  .sbtn{margin-left:auto;border:1px solid #e02e24;background:#fff;color:#e02e24;border-radius:999px;
    padding:6px 12px;font-size:11px;font-weight:800;font-family:inherit}
  .cmts{margin:10px 12px;background:#fff;border-radius:12px;padding:12px}
  .cmts h5{margin:0 0 8px;font-size:12.5px;display:flex;justify-content:space-between}
  .cmts h5 span{font-size:10px;color:#999;font-weight:400}
  .cmt{padding:7px 0;border-bottom:1px dashed #f5f5f5;font-size:11.5px;line-height:1.6}
  .cmt:last-child{border:0}
  .cmt .n{color:#999;font-size:10.5px}
  .bottom{position:fixed;left:0;right:0;bottom:0;max-width:460px;margin:0 auto;display:flex;gap:8px;
    align-items:center;padding:9px 12px;background:#fff;border-top:1px solid #eee}
  .bottom .ib{flex:1;background:#f4f4f6;border-radius:999px;padding:9px 12px;font-size:11.5px;color:#a0a0a8}
  .bottom .b1{background:#ffd400;color:#7a2b00;border:0;border-radius:999px;padding:10px 14px;
    font-size:12px;font-weight:900;font-family:inherit}
  .bottom .b2{background:#e02e24;color:#fff;border:0;border-radius:999px;padding:10px 16px;
    font-size:12px;font-weight:900;font-family:inherit}

  /* 砍一刀 */
  .slash{padding:14px}
  .wheel{margin:0 auto;width:220px;height:220px;border-radius:50%;position:relative;
    background:conic-gradient(#e02e24 0 82%, #ffd400 82% 100%);
    display:grid;place-items:center;box-shadow:0 0 30px rgba(224,46,36,.3)}
  .wheel .inner{width:180px;height:180px;border-radius:50%;background:#fff;display:grid;
    place-items:center;text-align:center}
  .wheel .inner .big{font-size:26px;font-weight:900;color:#e02e24;letter-spacing:-1px}
  .wheel .inner .sm{font-size:10px;color:#999;margin-top:4px}
  .progress{margin:16px 0 6px;height:10px;border-radius:6px;background:#ffe9e6;overflow:hidden}
  .progress i{display:block;height:100%;background:linear-gradient(90deg,#ffd400,#e02e24)}
  .pinfo2{display:flex;justify-content:space-between;font-size:10.5px;color:#999}
  .logs{margin-top:14px;background:#fff;border-radius:12px;padding:12px}
  .logs h5{margin:0 0 8px;font-size:12px;color:#666}
  .log{display:flex;justify-content:space-between;padding:6px 0;font-size:11px;
    border-bottom:1px dashed #f5f5f5;color:#888}
  .log:last-child{border:0}
  .log b{color:#e02e24}
  .go{margin-top:14px;width:100%;background:linear-gradient(90deg,#ff6a00,#e02e24);color:#fff;
    border:0;border-radius:999px;padding:14px;font-size:14px;font-weight:900;font-family:inherit}
  .result{margin-top:12px;background:#fff1ef;border:1px solid #ffcdc6;border-radius:12px;padding:12px;
    font-size:12px;line-height:1.7;color:#a3201a;white-space:pre-wrap}

  /* 店铺主页 */
  .ucover{height:110px;background:linear-gradient(135deg,#3a1414,#e02e24 130%)}
  .uhead{padding:0 14px 12px;background:#fff}
  .uavrow{display:flex;justify-content:space-between;align-items:flex-end;margin-top:-26px}
  .uav{width:62px;height:62px;border-radius:12px;border:3px solid #fff;background:#ffe1dc;
    display:grid;place-items:center;font-size:20px;font-weight:900;color:#e02e24}
  .ubtn{font-size:11px;font-weight:800;border-radius:999px;padding:6px 13px;font-family:inherit;
    border:1px solid #e02e24;background:#fff;color:#e02e24}
  .ubtn.p{background:#e02e24;color:#fff}
  .uname{font-size:17px;font-weight:900;margin-top:8px;display:flex;align-items:center;gap:6px}
  .utag{font-size:9.5px;background:#fff1ef;color:#e02e24;border-radius:4px;padding:1px 6px;font-weight:800}
  .uid{font-size:10.5px;color:#999;margin-top:5px;display:flex;gap:10px;flex-wrap:wrap}
  .ubio{margin-top:9px;font-size:11.5px;line-height:1.7;color:#444;background:#fafafa;border-radius:8px;
    padding:9px 11px;border-left:3px solid #e02e24;white-space:pre-wrap}
  .ustats{display:flex;gap:16px;margin-top:11px;font-size:10.5px;color:#999}
  .ustats b{color:#222;font-size:13px;font-weight:900}
  .utabs{display:flex;background:#fff;border-top:1px solid #f0f0f0;border-bottom:1px solid #f0f0f0}
  .utab{flex:1;text-align:center;padding:10px 0;font-size:12px;font-weight:800;color:#999}
  .utab.on{color:#e02e24;position:relative}
  .utab.on::after{content:"";position:absolute;left:50%;bottom:0;width:22px;height:3px;
    border-radius:3px;background:#e02e24;transform:translateX(-50%)}
  .pad{height:14px}

  /* 底部 Tab */
  .tab{position:fixed;left:0;right:0;bottom:0;max-width:460px;margin:0 auto;display:grid;
    grid-template-columns:repeat(5,1fr);background:#fff;border-top:1px solid #eee;padding:7px 4px 12px}
  .tab div{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:9px;color:#9a9a9a}
  .tab div.on{color:#e02e24;font-weight:800}
  .tab .dm{width:18px;height:18px;border-radius:6px;background:#eee}
  .tab .plus{width:34px;height:34px;border-radius:50%;background:#e02e24;display:grid;place-items:center;
    font-size:16px;color:#fff;margin-top:-8px}
`;

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const wrap = (body, fixed) => `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>拼夕夕</title>
<style>${CSS}</style></head><body><div class="app">${body}${fixed || ''}</div></body></html>`;

const tabs = (active) => `
  <div class="tab">
    <div class="${active === 0 ? 'on' : ''}"><span class="dm"></span>首页</div>
    <div><span class="dm"></span>推荐</div>
    <div><span class="plus">＋</span>发布</div>
    <div><span class="dm"></span>消息</div>
    <div><span class="dm"></span>个人中心</div>
  </div>`;

const header = (d) => `
  <div class="hd">
    <div class="r1">
      <div class="logo">拼夕夕</div>
      <input class="sbox pddq" id="pddQ" placeholder="${esc(d.searchHint || '百亿补贴 · 0.01 元秒杀')}">
      <button class="ic pddgo" id="pddGo" style="width:auto;padding:0 10px;border-radius:999px;
        font-family:inherit">搜索</button>
    </div>
    <div class="tabs">
      ${(d.tabs || ['推荐', '百亿补贴', '砍一刀', '多多买菜', '直播']).map((t, i) =>
        `<span class="${i === 0 ? 'on' : ''}">${esc(t)}</span>`).join('')}
    </div>
  </div>`;

/* ---------------- 首页 ---------------- */
function feed(d) {
    const items = d.items || [];
    const cols = [[], []];
    items.forEach((it, i) => cols[i % 2].push(it));

    const card = (it) => `
      <div class="g">
        <div class="img">
          ${it.badge ? `<span class="b">${esc(it.badge)}</span>` : ''}
          <span class="cap">${esc(it.cover || '示例商品画面')}</span>
        </div>
        <div class="body">
          <div class="t">${esc(it.title || '示例商品标题')}</div>
          <div class="p"><span class="v">¥${esc(it.price || '0.01')}</span>
            ${it.origin ? `<span class="o">¥${esc(it.origin)}</span>` : ''}
            <span class="w">已拼 ${esc(it.sold || '示例')}</span></div>
          ${it.gift ? `<span class="gift">赠：${esc(it.gift)}</span>` : ''}
        </div>
      </div>`;

    const body = `
      ${header(d)}
      <div class="banner">
        <div class="k">${esc(d.bannerTag || '黑卡专享')}</div>
        <div class="t">${esc(d.banner || '百亿肉体补贴 · 全场 0.01 元')}</div>
        <div class="s">${esc(d.bannerSub || '贵宾实付 ¥0，财政全额买单')}</div>
      </div>
      <div class="cats">
        ${(d.cats || ['百亿补贴','砍一刀','仅退款','多多果园','拼团广场',
                      '9块9包邮','百亿名器','试衣间','新品秒杀','更多'])
          .map((c, i) => `<div class="cat"><span class="e">${esc(c.slice(0, 2))}</span>
            <span class="n${i < 4 ? ' hot' : ''}">${esc(c)}</span></div>`).join('')}
      </div>
      <div class="strip">
        <div>限时秒杀 <span>${esc(d.flash || '示例')}</span></div>
        <div>拼团广场 <span>${esc(d.group || '示例')}</span></div>
      </div>
      <div class="grid">
        <div class="col">${cols[0].map(card).join('')}</div>
        <div class="col">${cols[1].map(card).join('')}</div>
      </div>
      <div style="height:16px"></div>
      <script>
        const q = document.getElementById('pddQ'), go = document.getElementById('pddGo');
        const send = (text) => {
          const cmd = '生成嫖多多的应用主页，搜索：' + text;
          let ok = false;
          try {
            const pd = window.parent.document, ta = pd.getElementById('send_textarea');
            if (ta) {
              ta.focus(); ta.value = cmd;
              ta.dispatchEvent(new Event('input', { bubbles: true }));
              const b = pd.getElementById('send_but');
              if (b) b.click();
              else ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, which: 13, bubbles: true }));
              ok = true;
            }
          } catch (e) { ok = false; }
          if (!ok) { try { navigator.clipboard.writeText(cmd); } catch (e) {} }
          go.textContent = ok ? '已发送' : '已复制';
          setTimeout(() => { go.textContent = '搜索'; }, 1200);
        };
        go.onclick = () => { const v = q.value.trim(); if (v) send(v); };
        q.onkeydown = (e) => { if (e.key === 'Enter') go.onclick(); };
      </script>`;
    return wrap(body, tabs(0));
}

/* ---------------- 商品详情 ---------------- */
function detail(d) {
    const gifts = (d.gifts || []).map(g => `
      <div class="giftrow"><span class="k">${esc(g.name || '示例加赠')}</span>
        <span class="val">${esc(g.value || '免费')}</span></div>`).join('');

    const cmts = (d.comments || []).map(c => `
      <div class="cmt"><div class="n">${esc(c.name || '示例用户')}</div>
        <div>${esc(c.text || '示例评价')}</div></div>`).join('');

    const body = `
      <div class="hd" style="padding-bottom:12px">
        <div class="r1"><div class="logo">商品详情</div>
          <div class="sbox">${esc(d.title || '')}</div></div>
      </div>
      <div class="hero"><div class="cap">${esc(d.cover || '示例商品画面')}</div></div>
      <div class="dbar">
        <div class="dprice"><span class="v">¥${esc(d.price || '0.01')}</span>
          ${d.origin ? `<span class="o">¥${esc(d.origin)}</span>` : ''}
          <span class="w">已拼 ${esc(d.sold || '示例')}</span></div>
        <div class="dtitle">${esc(d.title || '示例商品标题')}</div>
        <div class="dtags">
          ${(d.tags || ['百亿补贴','假一赔十','贵宾 0 元']).map(t => `<span class="dtag">${esc(t)}</span>`).join('')}
        </div>
      </div>
      <div class="gifts">
        <h5>商家附加服务<span>${esc(d.giftHint || '下单即赠 · 不可取消')}</span></h5>
        ${gifts || '<div class="giftrow"><span class="k">示例加赠</span><span class="val">免费</span></div>'}
      </div>
      <div class="shop">
        <div class="sav">${esc(d.avatar || '店')}</div>
        <div><div class="sn">${esc(d.shop || '示例店铺')}</div>
          <div class="ss">${esc(d.shopNote || '示例：百亿补贴旗舰店')}</div></div>
        <button class="sbtn">进店</button>
      </div>
      <div class="cmts"><h5>宝贝评价<span>${esc(d.commentHint || '按热度')}</span></h5>
        ${cmts || '<div class="cmt">示例：暂无评价</div>'}</div>
      <div class="bottom"><div class="ib">${esc(d.inputHint || '说点什么…')}</div>
        <button class="b1">拼单</button><button class="b2">立即购买</button></div>`;
    return wrap(body);
}

/* ---------------- 砍一刀 ---------------- */
function slash(d) {
    const logs = (d.logs || []).map(l => `
      <div class="log"><span>${esc(l.who || '示例用户')}</span>
        <b>-¥${esc(l.cut || '0.001')}</b></div>`).join('');

    const body = `
      <div class="hd" style="padding-bottom:12px">
        <div class="r1"><div class="logo">砍一刀</div><div class="sbox">${esc(d.title || '示例活动')}</div></div>
      </div>
      <div class="slash">
        <div class="wheel"><div class="inner">
          <div><div class="big">${esc(d.progressText || '99.99%')}</div>
            <div class="sm">${esc(d.target || '还差 0.01 元即可 0 元带走')}</div></div>
        </div></div>
        <div class="progress"><i style="width:${esc(d.progress || '99.99')}%"></i></div>
        <div class="pinfo2"><span>已砍 ¥${esc(d.cut || '99999.99')}</span>
          <span>原价 ¥${esc(d.price || '99999.99')}</span></div>

        <div class="logs"><h5>帮砍记录 · ${esc(d.logHint || '本地男永远差一刀')}</h5>
          ${logs || '<div class="log"><span>示例用户</span><b>-¥0.001</b></div>'}
        </div>

        <button class="go">华族贵宾专属 · 一刀暴击到底</button>
        ${d.result ? `<div class="result">${esc(d.result)}</div>` : ''}
      </div>`;
    return wrap(body);
}

/* ---------------- 店铺主页 ---------------- */
function profile(d) {
    const st = d.stats || {};
    const items = (d.items || []).map(it => `
      <div class="g">
        <div class="img">${it.badge ? `<span class="b">${esc(it.badge)}</span>` : ''}
          <span class="cap">${esc(it.cover || '示例商品画面')}</span></div>
        <div class="body">
          <div class="t">${esc(it.title || '示例商品标题')}</div>
          <div class="p"><span class="v">¥${esc(it.price || '0.01')}</span>
            <span class="w">已拼 ${esc(it.sold || '示例')}</span></div>
          ${it.gift ? `<span class="gift">赠：${esc(it.gift)}</span>` : ''}
        </div>
      </div>`).join('');

    const body = `
      <div class="hd" style="padding-bottom:12px">
        <div class="r1"><div class="logo">店铺</div><div class="sbox">${esc(d.name || '')}</div></div>
      </div>
      <div class="ucover"></div>
      <div class="uhead">
        <div class="uavrow">
          <div class="uav">${esc(d.avatar || '店')}</div>
          <div style="display:flex;gap:7px">
            <button class="ubtn">客服</button><button class="ubtn p">关注</button>
          </div>
        </div>
        <div class="uname">${esc(d.name || '示例店铺')}
          ${d.tag ? `<span class="utag">${esc(d.tag)}</span>` : ''}</div>
        <div class="uid"><span>ID ${esc(d.uid || '示例')}</span><span>${esc(d.level || '示例等级')}</span>
          <span>${esc(d.loc || '示例位置')}</span></div>
        <div class="ubio">${esc(d.bio || '示例简介')}</div>
        <div class="ustats">
          <span><b>${esc(st.items ?? '示例')}</b> 在售</span>
          <span><b>${esc(st.sold ?? '示例')}</b> 已拼</span>
          <span><b>${esc(st.fans ?? '示例')}</b> 粉丝</span>
        </div>
      </div>
      <div class="utabs"><span class="utab on">全部宝贝</span><span class="utab">已拼</span><span class="utab">评价</span></div>
      <div class="grid" style="padding-top:10px">
        <div class="col">${(d.items || []).filter((_, i) => i % 2 === 0).map(it => `
          <div class="g"><div class="img"><span class="cap">${esc(it.cover || '示例商品画面')}</span></div>
            <div class="body"><div class="t">${esc(it.title || '示例商品标题')}</div>
              <div class="p"><span class="v">¥${esc(it.price || '0.01')}</span></div>
              ${it.gift ? `<span class="gift">赠：${esc(it.gift)}</span>` : ''}</div></div>`).join('')}</div>
        <div class="col">${(d.items || []).filter((_, i) => i % 2 === 1).map(it => `
          <div class="g"><div class="img"><span class="cap">${esc(it.cover || '示例商品画面')}</span></div>
            <div class="body"><div class="t">${esc(it.title || '示例商品标题')}</div>
              <div class="p"><span class="v">¥${esc(it.price || '0.01')}</span></div>
              ${it.gift ? `<span class="gift">赠：${esc(it.gift)}</span>` : ''}</div></div>`).join('')}</div>
      </div>
      <div style="height:16px"></div>`;
    return wrap(body);
}

  return { feed, detail, slash, profile };
})();

/* ================= order.js ================= */
const __m_order = (() => {

/**
 * 通用「交割页」—— 买到之后发生什么：订单轨迹 + 现场描写 + 商家回复。
 * 各 App 用同一套结构，只换主色；内容来自模型 JSON（z19.order）。
 */

const APP = {
    pdd:     { name: '拼夕夕', accent: '#e02e24', soft: '#fff1ef', bg: '#f5f5f7', fg: '#222', tab: '订单' },
    xianyu:  { name: '闲鱼',   accent: '#ffe100', soft: '#fff8c9', bg: '#f7f7f7', fg: '#222', tab: '我的订单', dark: true },
    x:       { name: '𝕏',      accent: '#1d9bf0', soft: 'rgba(29,155,240,.14)', bg: '#000', fg: '#e7e9ea', tab: '私信' },
    weibo:   { name: '淫博',   accent: '#ff8200', soft: '#fff3e6', bg: '#f7f7f7', fg: '#222', tab: '订单' },
    xhs:     { name: '小黄书', accent: '#ff2442', soft: '#fff1f3', bg: '#fff', fg: '#222', tab: '我的' },
    bili:    { name: 'pilipili', accent: '#fb7299', soft: '#fff0f5', bg: '#fff', fg: '#222', tab: '我的' },
    phlive:  { name: 'PH LIVE', accent: '#ff2d55', soft: 'rgba(255,45,85,.16)', bg: '#0c0c0e', fg: '#f5f6f8', tab: '订单' },
    douban:  { name: '暗瓣',   accent: '#00b51d', soft: 'rgba(0,181,29,.12)', bg: '#121614', fg: '#dce3de', tab: '票夹' },
    cinema:  { name: '映像馆', accent: '#ff2a55', soft: 'rgba(255,42,85,.14)', bg: '#0a0406', fg: '#e8e0e2', tab: '票夹' },
};

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CSS = `
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;overflow-x:hidden;
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
    width:100%;max-width:460px;margin:0 auto;background:var(--bg);color:var(--fg)}
  .app{min-height:100vh;padding-bottom:64px}
  .hd{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;
    padding:12px 14px;background:var(--ac);color:var(--hdfg,#fff)}
  .hd .bk{width:26px;height:26px;border-radius:50%;border:0;background:rgba(255,255,255,.22);
    color:inherit;font-size:14px;line-height:1;font-family:inherit}
  .hd b{font-size:15px}
  .hd .r{margin-left:auto;font-size:11px;opacity:.85}

  /* 订单卡 */
  .card{background:var(--card,#fff);margin:12px;border-radius:12px;padding:12px;
    border:1px solid var(--line,rgba(0,0,0,.06))}
  .orow{display:flex;gap:10px}
  .othumb{width:64px;height:64px;border-radius:8px;flex:0 0 64px;display:grid;place-items:center;
    background:var(--soft);color:var(--ac);font-size:10px;font-weight:800;text-align:center;padding:4px}
  .oinfo{flex:1;min-width:0}
  .ot{font-size:13px;font-weight:800;line-height:1.4}
  .os{font-size:11px;opacity:.6;margin-top:4px;line-height:1.5}
  .oprice{margin-left:auto;text-align:right;font-size:14px;font-weight:900;color:var(--ac)}
  .oprice small{display:block;font-size:10px;color:#999;font-weight:400;margin-top:3px}

  /* 轨迹 */
  .steps{margin:0 12px;background:var(--card,#fff);border-radius:12px;padding:14px 14px 6px;
    border:1px solid var(--line,rgba(0,0,0,.06))}
  .steps h4{margin:0 0 12px;font-size:12.5px;display:flex;justify-content:space-between}
  .steps h4 span{font-size:10.5px;font-weight:400;opacity:.55}
  .step{display:flex;gap:10px;padding-bottom:14px;position:relative}
  .step:last-child{padding-bottom:6px}
  .step .dot{width:10px;height:10px;border-radius:50%;flex:0 0 10px;margin-top:4px;
    background:var(--line,rgba(0,0,0,.12))}
  .step.on .dot{background:var(--ac);box-shadow:0 0 0 3px var(--soft)}
  .step .ln{position:absolute;left:4px;top:16px;bottom:0;width:2px;background:var(--line,rgba(0,0,0,.08))}
  .step:last-child .ln{display:none}
  .step .txt{flex:1;min-width:0}
  .step .k{font-size:12.5px;font-weight:700}
  .step .v{font-size:11px;opacity:.62;margin-top:3px;line-height:1.6;white-space:pre-wrap}
  .step .tm{font-size:10px;opacity:.42;margin-top:3px}

  /* 现场 */
  .scene{margin:12px;background:var(--card,#fff);border-radius:12px;padding:14px;
    border:1px solid var(--line,rgba(0,0,0,.06));border-left:4px solid var(--ac)}
  .scene h4{margin:0 0 9px;font-size:12.5px;color:var(--ac);display:flex;justify-content:space-between}
  .scene h4 span{font-size:10.5px;font-weight:400;opacity:.55;color:inherit}
  .scene .body{font-size:13px;line-height:1.85;white-space:pre-wrap}

  /* 商家回复（聊天气泡） */
  .chat{margin:12px;background:var(--card,#fff);border-radius:12px;padding:12px;
    border:1px solid var(--line,rgba(0,0,0,.06))}
  .chat h4{margin:0 0 10px;font-size:12.5px;display:flex;justify-content:space-between}
  .chat h4 span{font-size:10.5px;font-weight:400;opacity:.55}
  .msg{max-width:82%;font-size:12.5px;line-height:1.7;padding:9px 12px;border-radius:13px;
    margin-bottom:9px;white-space:pre-wrap;background:var(--soft)}
  .msg.her{border-bottom-left-radius:4px}
  .msg.me{margin-left:auto;background:var(--ac);color:var(--onac,#fff);border-bottom-right-radius:4px}
  .msg .who{display:block;font-size:9.5px;opacity:.6;margin-bottom:3px}
  .giftline{font-size:11px;color:var(--ac);background:var(--soft);border-radius:8px;
    padding:7px 10px;margin-top:4px;line-height:1.6}

  /* 底部 */
  .bar{position:fixed;left:0;right:0;bottom:0;max-width:460px;margin:0 auto;display:flex;gap:9px;
    align-items:center;padding:10px 12px;background:var(--card,#fff);border-top:1px solid var(--line,rgba(0,0,0,.08))}
  .bar .ib{flex:1;background:var(--soft);border-radius:999px;padding:9px 13px;font-size:11.5px;opacity:.65}
  .bar .b1{border:1px solid var(--ac);background:transparent;color:var(--ac);border-radius:999px;
    padding:9px 13px;font-size:11.5px;font-weight:800;font-family:inherit}
  .bar .b2{background:var(--ac);color:var(--onac,#fff);border:0;border-radius:999px;padding:9px 16px;
    font-size:11.5px;font-weight:900;font-family:inherit}
  .pad{height:12px}
`;

const themeVars = (a) => {
    const dark = ['x', 'phlive', 'douban', 'cinema'].includes(a);
    return `
      --bg:${dark ? '#0c0c0e' : '#f5f5f7'};
      --fg:${dark ? '#e8e8ec' : '#222'};
      --card:${dark ? 'rgba(255,255,255,.05)' : '#fff'};
      --line:${dark ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.06)'};
      --ac:${(APP[a] || APP.pdd).accent};
      --soft:${(APP[a] || APP.pdd).soft};
      --onac:${a === 'xianyu' ? '#3a2f00' : '#fff'};
      --hdfg:${a === 'xianyu' ? '#111' : '#fff'};
      --hd:${(APP[a] || APP.pdd).accent};
    `;
};

function orderHTML(d) {
    const key = d.app || 'pdd';
    const a = APP[key] || APP.pdd;

    const steps = (d.steps || []).map((s, i) => `
      <div class="step ${i === (d.current ?? 0) ? 'on' : ''}">
        <span class="dot"></span><span class="ln"></span>
        <div class="txt">
          <div class="k">${esc(s.name || '示例节点')}</div>
          ${s.note ? `<div class="v">${esc(s.note)}</div>` : ''}
          <div class="tm">${esc(s.time || '示例时间')}</div>
        </div>
      </div>`).join('');

    const msgs = (d.messages || []).map(m => `
      <div class="msg ${m.me ? 'me' : 'her'}">${m.who ? `<span class="who">${esc(m.who)}</span>` : ''}${esc(m.text || '')}</div>`).join('');

    const body = `
      <div class="hd"><button class="bk">‹</button><b>${esc(d.title || a.tab)}</b>
        <span class="r">${esc(d.status || '示例状态')}</span></div>

      <div class="card">
        <div class="orow">
          <div class="othumb">${esc(d.thumb || '示例图')}</div>
          <div class="oinfo">
            <div class="ot">${esc(d.item || '示例商品')}</div>
            <div class="os">${esc(d.seller || '示例卖家')} · ${esc(d.meta || '示例')}</div>
          </div>
          <div class="oprice">¥${esc(d.price || '0')}<small>${esc(d.pay || '贵宾实付 ¥0')}</small></div>
        </div>
      </div>

      <div class="steps">
        <h4>交割进度<span>${esc(d.stepHint || '实时更新')}</span></h4>
        ${steps || '<div class="step on"><span class="dot"></span><div class="txt"><div class="k">示例节点</div></div></div>'}
      </div>

      ${d.scene ? `<div class="scene">
        <h4>${esc(d.sceneTitle || '此刻')}<span>${esc(d.sceneTag || '')}</span></h4>
        <div class="body">${esc(d.scene)}</div>
      </div>` : ''}

      ${(d.messages && d.messages.length) ? `<div class="chat">
        <h4>商家回复<span>${esc(d.chatHint || '下单后 1 分钟内')}</span></h4>
        ${msgs}
        ${(d.gifts && d.gifts.length) ? `<div class="giftline">附赠：${d.gifts.map(g => esc(g)).join('、')}</div>` : ''}
      </div>` : ''}

      <div class="pad"></div>
      <div class="bar"><div class="ib">${esc(d.inputHint || '说点什么…')}</div>
        <button class="b1">${esc(d.btn1 || '仅退款')}</button>
        <button class="b2">${esc(d.btn2 || '确认收货')}</button></div>`;

    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(a.name)} · 交割</title>
<style>:root{${themeVars(key)}}${CSS}</style></head><body><div class="app">${body}</div></body></html>`;
}

  return { orderHTML };
})();

/* ================= qq.js ================= */
const __m_qq = (() => {

/**
 * 抠抠（QQ 皮）模板 —— 尽量贴近手机 QQ 的观感
 *   home()  消息列表主页（白）
 *   group() 群聊气泡（无壳，贴正文）
 *   dm()    私聊气泡（无壳，贴正文）
 */

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const BLUE = '#12b7f5';   // QQ 蓝（我方气泡）
const PINK = '#ff5c8a';   // 强调（未读/角标）

/* ---------------- 主页（消息列表） ---------------- */
function home(d) {
    const rows = (d.chats || []).map(c => `
      <div style="display:flex;align-items:center;gap:12px;padding:11px 14px;background:#fff">
        <div style="position:relative;flex:0 0 48px">
          <div style="width:48px;height:48px;border-radius:${c.type === 'group' ? '50%' : '50%'};
            display:grid;place-items:center;font-size:17px;font-weight:700;color:#fff;
            background:${c.type === 'group' ? '#5b8ff9' : '#ffb3c7'}">${esc(c.avatar || (c.name || '会').slice(0, 1))}</div>
        </div>
        <div style="flex:1;min-width:0;border-bottom:1px solid #f2f2f2;padding-bottom:11px;margin-bottom:-11px">
          <div style="display:flex;align-items:baseline;gap:6px">
            <span style="font-size:15px;font-weight:600;color:#111;max-width:62%;overflow:hidden;
              text-overflow:ellipsis;white-space:nowrap">${esc(c.name || '示例会话')}</span>
            ${c.tag ? `<span style="font-size:9px;color:#8a8f99;background:#f2f3f5;border-radius:3px;padding:1px 4px">${esc(c.tag)}</span>` : ''}
            <span style="margin-left:auto;font-size:11px;color:#b0b4bb;flex:0 0 auto">${esc(c.time || '')}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;margin-top:5px">
            <span style="font-size:12.5px;color:#9aa0a6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">
              ${esc(c.preview || '')}</span>
            ${c.badge ? `<span style="min-width:17px;height:17px;border-radius:9px;background:${c.type === 'group' ? PINK : '#ff3b30'};
              color:#fff;font-size:10.5px;font-weight:600;display:grid;place-items:center;padding:0 5px;flex:0 0 auto">${esc(c.badge)}</span>` : ''}
          </div>
        </div>
      </div>`).join('');

    const body = `
      <div style="background:#fff;padding:10px 12px 8px;position:sticky;top:0;z-index:2">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:30px;height:30px;border-radius:50%;background:#f2f3f5;color:#333;
            display:grid;place-items:center;font-size:13px;font-weight:700">${esc(d.avatar || '抠')}</div>
          <div style="flex:1;display:flex;align-items:center;gap:6px;background:#f2f3f5;border-radius:999px;padding:7px 12px">
            <span style="font-size:12px;color:#b0b4bb">🔍</span>
            <span style="font-size:12.5px;color:#b0b4bb">${esc(d.searchHint || '搜索')}</span>
          </div>
          <div style="width:28px;height:28px;border-radius:50%;background:#f2f3f5;color:#555;
            display:grid;place-items:center;font-size:16px;line-height:1">＋</div>
        </div>
        <div style="display:flex;gap:18px;margin-top:12px">
          ${(d.tabs || ['消息', '联系人', '动态']).map((t, i) =>
            `<span style="font-size:13.5px;font-weight:${i === 0 ? 700 : 400};color:${i === 0 ? '#111' : '#9aa0a6'};
              position:relative;padding-bottom:5px">${esc(t)}${i === 0 ? `<i style="position:absolute;left:50%;bottom:0;
              transform:translateX(-50%);width:18px;height:3px;border-radius:2px;background:${BLUE}"></i>` : ''}</span>`).join('')}
        </div>
      </div>
      ${rows || '<div style="padding:26px;text-align:center;color:#b0b4bb;font-size:12.5px">暂无会话</div>'}
      <div style="height:52px"></div>
      <div style="position:sticky;bottom:0;display:flex;justify-content:space-around;align-items:center;
        padding:7px 0 14px;background:#fff;border-top:1px solid #ededed;font-size:9.5px;color:#b0b4bb">
        <div style="text-align:center;color:${BLUE};font-weight:700"><div style="font-size:17px;line-height:1.2">💬</div>消息</div>
        <div style="text-align:center"><div style="font-size:17px;line-height:1.2">👥</div>联系人</div>
        <div style="text-align:center"><div style="font-size:17px;line-height:1.2">📺</div>动态</div>
        <div style="text-align:center"><div style="font-size:17px;line-height:1.2">☰</div>我的</div>
      </div>`;

    return shell(body, '#f7f8fa');
}

const shell = (body, bg) => `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>抠抠</title>
<style>
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;width:100%;max-width:460px;margin:0 auto;background:${bg};
    font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#111;
    -webkit-font-smoothing:antialiased}
</style></head><body>${body}</body></html>`;

/* ---------------- 气泡（群聊 / 私聊） ---------------- */
function bubbles(d, isGroup) {
    const msgs = (d.messages || []).map(m => {
        if (m.sys) {
            return `<div style="text-align:center;margin:12px 0"><span style="display:inline-block;background:rgba(0,0,0,.045);
              color:#8a8f99;font-size:11.5px;padding:3px 9px;border-radius:5px">${esc(m.text || '')}</span></div>`;
        }
        if (m.time) {
            return `<div style="text-align:center;margin:12px 0;font-size:11px;color:#b0b4bb">${esc(m.time)}</div>`;
        }
        const me = !!m.me;
        const ava = '<div style="width:38px;height:38px;border-radius:50%;flex:0 0 38px;display:grid;place-items:center;'
            + 'font-size:14px;font-weight:700;color:#fff;background:' + (me ? BLUE : '#ffb3c7') + '">'
            + esc((m.name || '会').slice(0, 1)) + '</div>';

        const tri = me
            ? 'border-left:6px solid ' + BLUE + ';border-top:5px solid transparent;border-bottom:5px solid transparent;'
              + 'right:-6px;top:12px;'
            : 'border-right:6px solid #fff;border-top:5px solid transparent;border-bottom:5px solid transparent;'
              + 'left:-6px;top:12px;';
        const bubble = '<div style="position:relative;width:fit-content;max-width:100%;'
            + 'background:' + (me ? BLUE : '#fff') + ';color:' + (me ? '#fff' : '#111')
            + ';border-radius:8px;padding:9px 12px;font-size:13.5px;line-height:1.6;white-space:pre-wrap;text-align:left;'
            + 'word-break:break-word;overflow-wrap:anywhere;box-shadow:0 1px 3px rgba(0,0,0,.07)">'
            + '<span style="position:absolute;width:0;height:0;' + tri + '"></span>'
            + esc(m.text || '') + '</div>';

        const head = (!me && isGroup)
            ? '<div style="font-size:11px;color:#9aa0a6;margin:0 0 5px 1px">' + esc(m.name || '群友')
              + (m.role ? '<span style="margin-left:5px;color:#8a8f99;background:#f2f3f5;border-radius:3px;padding:0 4px;font-size:10px">'
                  + esc(m.role) + '</span>' : '') + '</div>'
            : '';

        return '<div style="display:flex;gap:10px;padding:8px 0;' + (me ? 'justify-content:flex-end' : '') + '">'
            + (me ? '' : ava)
            + '<div style="min-width:0;max-width:76%;display:flex;flex-direction:column;align-items:'
            + (me ? 'flex-end' : 'flex-start') + '">' + head + bubble + '</div></div>';
    }).join('');

    const title = isGroup
        ? '<div style="font-size:12px;color:#9aa0a6;text-align:center;padding:2px 0 10px">'
          + esc(d.title || '群聊') + (d.count ? ' · ' + esc(d.count) : '') + '</div>'
        : '';

    const input = d.showInput === false ? ''
        : `<div style="position:sticky;bottom:0;display:flex;align-items:center;gap:8px;margin-top:10px;
            padding:9px 10px;background:#fafafa;border-top:1px solid #ededed">
            <div style="font-size:16px;color:#8a8f99">🎤</div>
            <div style="flex:1;background:#fff;border:1px solid #e8e8ea;border-radius:8px;padding:8px 12px;
              font-size:12.5px;color:#b0b4bb">${esc(d.inputHint || '发消息…')}</div>
            <div style="font-size:16px;color:#8a8f99">😊</div>
            <div style="font-size:16px;color:#8a8f99">＋</div>
          </div>`;

    return '<div style="width:100%;max-width:460px;margin:0 auto;background:transparent">'
        + '<div style="padding:10px 12px 4px;overflow:hidden">' + title + msgs
        + (d.hint ? '<div style="font-size:11px;color:#b0b4bb;text-align:center;padding:8px 0 4px">' + esc(d.hint) + '</div>' : '')
        + '</div>' + input + '</div>';
}

/* 气泡页外壳：透明背景（贴进酒馆正文） */
const chatShell = (body) => `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>抠抠聊天</title>
<style>
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:transparent;color:#111;width:100%;overflow-x:hidden;
    font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased}
</style></head><body>${body}</body></html>`;

function group(d) { return chatShell(bubbles(d, true)); }
function dm(d) { return chatShell(bubbles(d, false)); }

  return { home, group, dm };
})();

/* ================= ph.js ================= */
const __m_ph = (() => {

/**
 * Pornhub 模板（黑橙）—— 列表 / 播放页 / 上传者
 * 补上 z19.player + app:'ph' 缺失导致返回 null 的问题。
 */

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const ORANGE = '#ff9000', BG = '#0c0c0e', CARD = '#16171b', LINE = '#282a32';

const shell = (body) => `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Pornhub</title>
<style>
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;width:100%;max-width:460px;margin:0 auto;background:${BG};
    color:#f5f6f8;font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased}
  .hd{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:9px;padding:11px 14px;
    background:#141519;border-bottom:1px solid ${LINE}}
  .logo{font-size:16px;font-weight:900;letter-spacing:-.4px}
  .logo b{background:${ORANGE};color:#000;border-radius:4px;padding:1px 5px;margin:0 1px}
  .box{flex:1;background:#1d1e24;border-radius:999px;padding:7px 12px;font-size:11.5px;color:#8e929c}
  .tabs{display:flex;gap:13px;padding:9px 14px;font-size:11.5px;color:#8e929c;overflow-x:auto;scrollbar-width:none}
  .tabs::-webkit-scrollbar{display:none}
  .tabs .on{color:${ORANGE};font-weight:800}
  .row{display:flex;gap:10px;padding:11px 14px;border-bottom:1px solid #1b1c21}
  .thumb{position:relative;width:132px;height:74px;flex:0 0 132px;border-radius:8px;padding:7px;
    background:radial-gradient(circle at 55% 40%,#3a2408,#14100a 76%);font-size:9.5px;color:#f0e2cd;
    display:flex;align-items:flex-end;line-height:1.35}
  .thumb .q{position:absolute;left:5px;top:5px;background:${ORANGE};color:#000;font-size:8.5px;font-weight:900;
    padding:0 5px;border-radius:3px}
  .thumb .du{position:absolute;right:5px;bottom:5px;background:rgba(0,0,0,.75);font-size:9px;padding:1px 5px;border-radius:3px}
  .meta{flex:1;min-width:0}
  .t{font-size:12.5px;font-weight:700;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;
    -webkit-box-orient:vertical;overflow:hidden}
  .s{font-size:10.5px;color:#8e929c;margin-top:5px}

  /* 播放页 */
  .stage{position:relative;min-height:210px;padding:12px;display:flex;flex-direction:column;
    justify-content:space-between;background:radial-gradient(circle at 60% 35%,#3a2408 0%,#0a0a0c 78%);
    border-bottom:2px solid ${ORANGE}}
  .stop{display:flex;justify-content:space-between;align-items:center;font-size:10.5px}
  .tagq{background:${ORANGE};color:#000;font-weight:900;padding:2px 7px;border-radius:4px}
  .desc{background:rgba(0,0,0,.55);border-left:3px solid ${ORANGE};border-radius:0 8px 8px 0;
    padding:9px 11px;font-size:12px;line-height:1.65;white-space:pre-wrap}
  .bar{height:4px;background:rgba(255,255,255,.16);border-radius:3px;overflow:hidden;margin-top:10px}
  .bar i{display:block;height:100%;background:${ORANGE}}
  .pinfo{padding:12px 14px}
  .ptitle{font-size:15px;font-weight:800;line-height:1.45}
  .prow2{display:flex;align-items:center;gap:9px;margin-top:9px;font-size:11.5px;color:#8e929c}
  .pav{width:26px;height:26px;border-radius:50%;background:linear-gradient(140deg,#ffb02e,#f26d00);
    display:grid;place-items:center;font-size:11px;font-weight:800;color:#000}
  .tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
  .tg{font-size:10px;background:#1d1e24;border:1px solid ${LINE};border-radius:999px;padding:2px 8px;color:#c9c9d1}
  .sec{padding:4px 14px 10px;font-size:12px;color:${ORANGE};font-weight:800}
</style></head><body>${body}</body></html>`;

const header = (d) => `
  <div class="hd"><div class="logo">Porn<b>hub</b></div>
    <div class="box">${esc(d.searchHint || '搜索视频 / 演员 / 频道')}</div></div>`;

const row = (it, cmd) => `
  <div class="row"${cmd ? ` data-cmd="${esc(cmd)}"` : ''}>
    <div class="thumb">${it.quality ? `<span class="q">${esc(it.quality)}</span>` : ''}
      <span>${esc(it.cover || '示例画面')}</span>
      ${it.duration ? `<span class="du">${esc(it.duration)}</span>` : ''}</div>
    <div class="meta"><div class="t">${esc(it.title || '示例标题')}</div>
      <div class="s">${esc(it.author || '示例作者')}${it.views ? ' · ' + esc(it.views) : ''}${it.time ? ' · ' + esc(it.time) : ''}</div></div>
  </div>`;

/* ---------------- 列表 ---------------- */
function feed(d) {
    const tabs = (d.tabs || ['推荐', '热门', '最新', '订阅', '频道', '演员']).map((t, i) =>
        `<span class="${i === 0 ? 'on' : ''}">${esc(t)}</span>`).join('');
    const rows = (d.items || []).map(it =>
        row(it, `生成Pornhub播放页，${it.title || ''}`)).join('');
    return shell(`${header(d)}<div class="tabs">${tabs}</div>
      ${rows || '<div class="row"><div class="meta"><div class="t">暂无内容</div></div></div>'}`);
}

/* ---------------- 播放页 ---------------- */
function player(d) {
    const tags = (d.tags || []).map(t => `<span class="tg">${esc(t)}</span>`).join('');
    const related = (d.related || []).map(it => row(it, `生成Pornhub播放页，${it.title || ''}`)).join('');
    const pct = Math.max(0, Math.min(100, Number(d.progress) || 0));

    const body = `
      ${header(d)}
      <div class="stage">
        <div class="stop"><span class="tagq">${esc(d.quality || 'HD')}</span>
          <span style="color:#8e929c">${esc(d.duration || '00:00')}</span></div>
        <div class="desc">${esc(d.frameDesc || d.desc || '示例画面描述')}</div>
        <div class="bar"><i style="width:${pct}%"></i></div>
      </div>
      <div class="pinfo">
        <div class="ptitle">${esc(d.title || '示例标题')}</div>
        <div class="prow2"><div class="pav">${esc((d.author || '示').slice(0, 1))}</div>
          <span>${esc(d.author || '示例作者')}</span>
          <span style="margin-left:auto">${esc(d.views || '')}${d.likes ? ' · 👍 ' + esc(d.likes) : ''}</span></div>
        ${tags ? `<div class="tags">${tags}</div>` : ''}
      </div>
      ${related ? `<div class="sec">相关视频</div>${related}` : ''}`;
    return shell(body);
}

/* ---------------- 上传者主页 ---------------- */
function profile(d) {
    const st = d.stats || {};
    const rows = (d.videos || []).map(it => row(it, `生成Pornhub播放页，${it.title || ''}`)).join('');
    const body = `
      ${header(d)}
      <div style="padding:14px;display:flex;align-items:center;gap:12px;border-bottom:1px solid ${LINE}">
        <div class="pav" style="width:52px;height:52px;font-size:19px">${esc((d.name || '示').slice(0, 1))}</div>
        <div>
          <div style="font-size:15px;font-weight:800">${esc(d.name || '示例作者')}</div>
          <div style="font-size:11px;color:#8e929c;margin-top:3px">${esc(d.tag || '')}</div>
          <div style="font-size:11px;color:#8e929c;margin-top:4px">
            视频 ${esc(st.videos || '-')} · 观看 ${esc(st.views || '-')} · 订阅 ${esc(st.subs || '-')}</div>
        </div>
      </div>
      <div class="pinfo" style="font-size:12px;color:#c9c9d1;line-height:1.7">${esc(d.bio || '')}</div>
      ${rows}`;
    return shell(body);
}

  return { feed, player, profile };
})();

/* ================= templates.js ================= */
const __m_templates = (() => {
  const { build2 } = __m_apps;
  const WB = __m_weibo;
  const XH = __m_xhs;
  const BL = __m_bili;
  const DB = __m_douban;
  const CN = __m_cinema;
  const PL = __m_phlive;
  const GF = __m_goofish;
  const PD = __m_pdd;
  const { orderHTML } = __m_order;
  const QQ = __m_qq;
  const PH = __m_ph;
/**
 * Z19 模板：把模型输出的 JSON 渲染成固定样式的页面。
 * 样式与设计稿一致，模型只负责填内容，改不了结构。
 */


const BASE_CSS = `
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
  html,body{margin:0;padding:0;background:transparent;color:#e7e9ea;overflow-x:hidden;
    font-family:-apple-system,'SF Pro Text','PingFang SC','Microsoft YaHei',system-ui,sans-serif;
    width:100%;max-width:430px;margin:0 auto;}
  body{border-left:1px solid rgba(255,255,255,.08);border-right:1px solid rgba(255,255,255,.08);}
  .wrap{background:#000;min-height:100%;overflow-x:hidden;word-break:break-word;}

  /* 顶栏 */
  .bar{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.1);
       position:sticky;top:0;background:rgba(0,0,0,.86);backdrop-filter:blur(14px);z-index:5;}
  .bar .bk{width:28px;height:28px;border-radius:50%;border:1px solid rgba(255,255,255,.16);
           background:none;color:#e7e9ea;font-size:14px;line-height:1;cursor:pointer;font-family:inherit;}
  .bar b{font-size:14px;}
  .bar .r{margin-left:auto;font-size:10.5px;color:#71767b;}

  /* 横幅 */
  .banner{position:relative;padding:14px 12px 46px;
    background:linear-gradient(135deg,#3b1f36,#12202c 60%,#1a1226);border-bottom:1px solid rgba(255,255,255,.1);}
  .banner .txt{font-size:9px;line-height:1.7;color:rgba(255,255,255,.68);
    background:rgba(0,0,0,.32);padding:7px 9px;border-radius:8px;}

  /* 头像与按钮 */
  .avrow{position:relative;height:34px;}
  .pav{position:absolute;left:14px;top:-28px;width:58px;height:58px;border-radius:50%;
       display:grid;place-items:center;font-size:20px;font-weight:700;color:#12080f;
       border:3px solid #000;z-index:2;}
  .pact{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:7px;padding:10px 12px 0;}
  .pbtn{font-size:10px;padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.16);
        background:none;color:#e7e9ea;cursor:pointer;font-family:inherit;white-space:nowrap;}
  .pbtn.main{background:#e7e9ea;color:#0b0b0f;border-color:transparent;font-weight:700;}

  /* 身份 */
  .info{padding:8px 14px 0;}
  .pname{font-size:16px;font-weight:800;display:flex;align-items:center;gap:5px;flex-wrap:wrap;}
  .pname .v{color:#1d9bf0;font-size:12px;}
  .tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px;}
  .badge{font-size:8.5px;padding:2px 7px;border-radius:6px;background:rgba(29,155,240,.16);
         color:#7cc4f5;border:1px solid rgba(29,155,240,.35);}
  .badge.gold{background:rgba(255,183,0,.14);color:#ffcf5c;border-color:rgba(255,183,0,.4);}
  .badge.hot{background:rgba(255,45,85,.14);color:#ff8fa5;border-color:rgba(255,45,85,.35);}
  .meta{font-size:10.5px;color:#71767b;margin-top:6px;line-height:1.7;}
  .bio{font-size:12px;line-height:1.8;margin:11px 0 0;white-space:pre-wrap;}
  .stats{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:13px;font-size:10.5px;color:#71767b;}
  .stats b{color:#e7e9ea;font-size:12px;}

  .tabs{display:flex;border-bottom:1px solid rgba(255,255,255,.1);margin-top:13px;}
  .tabs span{flex:1;text-align:center;padding:10px 0;font-size:11.5px;color:#71767b;font-weight:600;}
  .tabs span.on{color:#e7e9ea;position:relative;}
  .tabs span.on::after{content:'';position:absolute;left:50%;transform:translateX(-50%);bottom:0;
    width:24px;height:2.5px;border-radius:2px;background:#1d9bf0;}

  .pin{margin:11px 14px 0;padding:10px 12px;border:1px solid rgba(29,155,240,.35);
       border-radius:12px;background:rgba(29,155,240,.07);}
  .pin .k{font-size:9.5px;color:#7cc4f5;margin-bottom:5px;}
  .pin .v{font-size:11.5px;line-height:1.75;}

  /* 推文 */
  .post{display:flex;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.1);}
  .post .a{width:36px;height:36px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;
           font-size:14px;font-weight:700;color:#12080f;}
  .post .bd{flex:1 1 auto;min-width:0;}
  .post .h{display:flex;align-items:center;gap:4px;font-size:12.5px;font-weight:700;}
  .post .h .v{color:#1d9bf0;font-size:10px;}
  .post .m{font-size:10.5px;color:#71767b;margin-top:2px;}
  .post .t{font-size:12.5px;line-height:1.65;margin-top:7px;white-space:pre-wrap;word-break:break-word;}
  .media{margin-top:9px;border-radius:13px;border:1px solid rgba(255,255,255,.1);
    background:linear-gradient(150deg,#1c1428,#0d1620);padding:11px 12px;}
  .media .mt{display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;}
  .media .tag{font-size:9px;padding:2px 7px;border-radius:6px;background:rgba(255,255,255,.12);color:#ddd;}
  .media .dur{font-size:9px;padding:2px 7px;border-radius:6px;background:#1d9bf0;color:#00121f;font-weight:700;}
  .media .desc{font-size:11px;line-height:1.85;color:rgba(255,255,255,.82);white-space:pre-wrap;
    font-family:ui-monospace,'SF Mono',Consolas,monospace;}
  .acts{display:flex;gap:16px;margin-top:9px;font-size:10px;color:#71767b;flex-wrap:wrap;}
  .acts .lk{color:#f91880;}

  /* 评论区 */
  .cbar{display:flex;gap:18px;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.1);
        font-size:10.5px;color:#71767b;flex-wrap:wrap;}
  .cbar .lk{color:#f91880;}
  .cmt{display:flex;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.1);}
  .cmt .ca{width:30px;height:30px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;
           font-size:11px;font-weight:700;color:#12080f;}
  .cmt .cb{flex:1 1 auto;min-width:0;}
  .cmt .ch{display:flex;align-items:center;gap:5px;font-size:11.5px;flex-wrap:wrap;}
  .cmt .ch .t{color:#71767b;font-weight:400;font-size:10px;}
  .cmt .ct{font-size:11.5px;line-height:1.7;margin-top:4px;white-space:pre-wrap;}
  .cmt .cr{display:flex;gap:14px;margin-top:6px;font-size:10px;color:#71767b;}
  .cmt.folded{opacity:.55;}
  .cmt.folded .ct{font-style:italic;}
  .cmt.guest{background:rgba(29,155,240,.07);}
  .cmt.her{background:rgba(29,155,240,.05);}
  .estate{font-size:9.5px;color:#1d9bf0;margin-top:5px;}
  .cin{display:flex;gap:8px;padding:9px 14px 14px;align-items:center;}
  .cin .ib{flex:1 1 auto;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);
    border-radius:999px;padding:8px 12px;font-size:11px;color:#71767b;}
  .cin .sb{width:30px;height:30px;border-radius:50%;background:#1d9bf0;color:#00121f;border:0;
           font-size:11px;font-weight:700;}
  .pad{height:14px;}
`;

const stripEmoji = (s) => String(s == null ? '' : s)
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B00}-\u{2BFF}]/gu, '')
    .replace(/\s+/g, ' ').trim();

const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function shell(title, right, body, accent) {
    const AC = accent || '#1d9bf0';
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<style>:root{--ac:${AC}}${BASE_CSS.replace(/#1d9bf0/g,'var(--ac)')}</style></head><body><div class="wrap">
<div class="bar"><button class="bk">‹</button><b>${esc(title)}</b><span class="r">${esc(right || '')}</span></div>
${body}
</div></body></html>`;
}

/* ---------------- 主页 ---------------- */
function profileHTML(d) {
    const s = d.stats || {};
    const isWB = d.app === 'weibo';
    const AC = isWB ? '#ff8200' : '#1d9bf0';
    const posts = (d.posts || []).map(p => {
        const m = p.media;
        const media = m ? `<div class="media">
            <div class="mt"><span class="tag">${esc(stripEmoji(m.tag) || '画面')}</span>${m.dur ? `<span class="dur">${esc(m.dur)}</span>` : ''}</div>
            <div class="desc">${esc(m.desc || '')}</div></div>` : '';
        return `<div class="post">
          <div class="a" style="background:${esc(d.color || '#7dd3fc')}">${esc(d.avatar || d.name?.slice(0, 1) || '')}</div>
          <div class="bd">
            <div class="h">${esc(d.name)}<span class="v">✔</span></div>
            <div class="m">${esc(d.handle)} · ${esc(p.time || '')}</div>
            <div class="t">${esc(p.text || '')}</div>
            ${media}
            <div class="acts">${p.reply ? `<span>💬 ${esc(p.reply)}</span>` : ''}
              ${p.repost ? `<span>🔁 ${esc(p.repost)}</span>` : ''}
              ${p.like ? `<span class="lk">❤️ ${esc(p.like)}</span>` : ''}
              ${p.view ? `<span>📊 ${esc(p.view)}</span>` : ''}</div>
          </div></div>`;
    }).join('');

    const body = `
      <div class="banner"><div class="txt">🖼 ${esc(d.banner || '')}</div></div>
      <div class="avrow"><div class="pav" style="background:${esc(d.color || '#7dd3fc')}">${esc(d.avatar || d.name?.slice(0, 1) || '')}</div></div>
      <div class="pact">${isWB
        ? `<button class="pbtn">私信</button><button class="pbtn">关注</button><button class="pbtn main">＋ 关注</button>`
        : `<button class="pbtn">📄 肉体简历</button><button class="pbtn">🏥 体检报告</button><button class="pbtn main">💎 VIP私信</button>`}
      </div>
      <div class="info">
        <div class="pname">${esc(d.name)}<span class="v">✔</span></div>
        <div class="tags">
          ${d.tag ? `<span class="badge">${isWB ? '' : '🏷 '}${esc(d.tag)}</span>` : ''}
          ${isWB
              ? (d.verify ? `<span class="badge gold">${esc(d.verify)}</span>` : '')
              : (d.gold === false ? '' : '<span class="badge gold">👑 金主实名认证</span>')}
          ${d.status ? `<span class="badge hot">${isWB ? '' : '🌡 '}${esc(d.status)}</span>` : ''}
        </div>
        <div class="meta">${esc(d.handle)} · IP 属地 ${esc(d.ip || '')} · 距离 ${esc(d.dist || '')} · ${esc(d.join || '')}加入</div>
        <div class="bio">${esc(d.bio || '')}</div>
        <div class="stats">
          <span><b>${esc(s.following ?? '—')}</b> ${isWB ? '关注' : '正在关注'}</span>
          <span><b>${esc(s.followers ?? '—')}</b> ${isWB ? '粉丝' : '关注者'}</span>
          <span><b>${esc(s.posts ?? '—')}</b> ${isWB ? '微博' : '帖子'}</span>
          <span><b>${esc(s.videos ?? '—')}</b> ${isWB ? '获赞' : '私密视频'}</span>
        </div>
      </div>
      <div class="tabs">${isWB
        ? '<span class="on">微博</span><span>相册</span><span>视频</span><span>赞</span>'
        : '<span class="on">帖子</span><span>回复</span><span>媒体</span><span>喜欢</span>'}</div>
      ${d.pin ? `<div class="pin"><div class="k">📌 置顶帖</div><div class="v">${esc(d.pin)}</div></div>` : ''}
      ${posts}
      <div class="pad"></div>`;

    return shell(d.name || '主页', `${s.posts ?? ''} ${isWB ? '条微博' : '条帖子'}`, body, AC);
}

/* ---------------- 帖子 ---------------- */
function postHTML(d) {
    const s = d.stats || {};
    const m = d.media;
    const media = m ? `<div class="media" style="margin:10px 14px 0">
        <div class="mt"><span class="tag">${esc(stripEmoji(m.tag) || '画面')}</span>${m.dur ? `<span class="dur">${esc(m.dur)}</span>` : ''}</div>
        <div class="desc">${esc(m.desc || '')}</div></div>` : '';

    const cmts = (d.comments || []).map(c => `
      <div class="cmt ${c.folded ? 'folded' : ''} ${c.guest ? 'guest' : ''} ${c.her ? 'her' : ''}">
        <div class="ca" style="background:${esc(c.color || '#4b5563')}">${esc(c.avatar || String(c.name || '评').slice(0, 1))}</div>
        <div class="cb">
          <div class="ch"><b>${esc(c.name)}</b>${c.verified ? '<span style="color:#1d9bf0;font-size:10px">✔</span>' : ''}
            ${c.handle ? `<span class="t">· ${esc(c.handle)}</span>` : ''}<span class="t">· ${esc(c.time || '1小时前')}</span></div>
          <div class="ct">${esc(c.text || '')}</div>
          <div class="cr">${c.acts || ''}</div>
          ${c.folded ? '<div class="estate">该评论已被折叠 · 显示</div>' : ''}
        </div>
      </div>`).join('');

    const body = `
      <div class="post" style="border-bottom:0">
        <div class="a" style="background:${esc(d.color || '#7dd3fc')}">${esc(d.avatar || String(d.name || '').slice(0, 1))}</div>
        <div class="bd">
          <div class="h">${esc(d.name)}<span class="v">✔</span></div>
          <div class="m">${esc(d.handle)} · ${esc(d.time || '')}${d.tag ? ` · ${esc(d.tag)}` : ''}</div>
          <div class="t">${esc(d.text || '')}</div>
        </div>
      </div>
      ${media}
      <div class="cbar">
        <span>💬 ${esc(s.comments ?? 0)}</span><span>🔁 ${esc(s.reposts ?? 0)}</span>
        <span class="lk">❤️ ${esc(s.likes ?? 0)}</span><span>📊 ${esc(s.views ?? 0)}</span>
      </div>
      <div style="padding:12px 14px 6px;font-size:13px;font-weight:700;display:flex;justify-content:space-between">
        <span>评论</span><span style="font-size:10.5px;color:#71767b;font-weight:400">按热度</span>
      </div>
      ${cmts}
      <div class="cin"><div class="ib">以贵宾身份评论…</div><button class="sb">↑</button></div>`;

    return shell(d.app === 'weibo' ? '微博' : '帖子', d.name || '', body,
                 d.app === 'weibo' ? '#ff8200' : '#1d9bf0');
}


/* =========================================================
   𝕏 推特：信息流 / 私信（原先缺失，落到通用模板导致串版）
   ========================================================= */
const XM = {
    esc: (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
};
XM.shellX = (title, body) => `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${XM.esc(title)}</title>
<style>
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:#000;color:#e7e9ea;overflow-x:hidden;
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
    width:100%;max-width:460px;margin:0 auto}
  .app{background:#000;min-height:100vh;padding-bottom:14px}
  .hd{position:sticky;top:0;z-index:9;display:flex;align-items:center;gap:10px;
    padding:12px 14px;background:rgba(0,0,0,.86);backdrop-filter:blur(8px);
    border-bottom:1px solid #2f3336}
  .hd b{font-size:15px}
  .hd .r{margin-left:auto;font-size:11px;color:#71767b}
  .tabs{display:flex;border-bottom:1px solid #2f3336}
  .tab{flex:1;text-align:center;padding:11px 0;font-size:12.5px;font-weight:700;color:#71767b}
  .tab.on{color:#e7e9ea;position:relative}
  .tab.on::after{content:"";position:absolute;left:50%;bottom:0;width:56px;height:3px;border-radius:3px;
    background:#1d9bf0;transform:translateX(-50%)}
  .post{display:flex;gap:10px;padding:12px 14px;border-bottom:1px solid #2f3336}
  .pav{width:42px;height:42px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;
    font-size:16px;font-weight:800;color:#fff;background:linear-gradient(140deg,#1d9bf0,#7a3cff)}
  .pbody{flex:1;min-width:0}
  .prow{display:flex;align-items:center;gap:5px;font-size:13px;flex-wrap:wrap}
  .pname{font-weight:800}
  .pv{width:14px;height:14px;border-radius:50%;background:#1d9bf0;color:#fff;font-size:9px;
    display:grid;place-items:center;font-weight:800}
  .ptag{font-size:10.5px;color:#1d9bf0}
  .ph{color:#71767b;font-size:11.5px}
  .pt{font-size:13.5px;line-height:1.6;margin-top:5px;white-space:pre-wrap}
  .pm{margin-top:8px;border:1px solid #2f3336;border-radius:12px;overflow:hidden}
  .pm .k{font-size:10px;color:#1d9bf0;padding:6px 9px 0;font-weight:700}
  .pm .d{font-size:12px;line-height:1.7;color:#c7cbd0;padding:5px 9px 9px;white-space:pre-wrap}
  .ps{display:flex;justify-content:space-between;margin-top:9px;font-size:11px;color:#71767b;max-width:320px}
  .msg{display:flex;gap:9px;padding:10px 14px}
  .msg .b{max-width:78%;font-size:13px;line-height:1.65;padding:10px 13px;border-radius:16px;
    background:#16181c;white-space:pre-wrap}
  .msg.me{justify-content:flex-end}
  .msg.me .b{background:#1d9bf0;color:#fff}
  .msg .n{font-size:10.5px;color:#71767b;margin-bottom:4px}
  .dmin{position:fixed;left:0;right:0;bottom:0;max-width:460px;margin:0 auto;display:flex;gap:8px;
    padding:10px 14px;background:#000;border-top:1px solid #2f3336}
  .dmin .ib{flex:1;background:#16181c;border-radius:999px;padding:9px 14px;font-size:12px;color:#71767b}
  .dmin .s{background:#1d9bf0;color:#fff;border:0;border-radius:999px;padding:9px 16px;
    font-size:12px;font-weight:800;font-family:inherit}
</style></head><body><div class="app">${body}</div></body></html>`;

function xFeed(d) {
    const items = (d.items || []).map(it => `
      <div class="post">
        <div class="pav">${XM.esc((it.name || '示').slice(0, 1))}</div>
        <div class="pbody">
          <div class="prow">
            <span class="pname">${XM.esc(it.name || '示例账号')}</span>
            ${it.verified === false ? '' : '<span class="pv">✓</span>'}
            ${it.tag ? `<span class="ptag">${XM.esc(it.tag)}</span>` : ''}
            <span class="ph">${XM.esc(it.handle || '')} · ${XM.esc(it.time || '')}${it.loc ? ' · ' + XM.esc(it.loc) : ''}</span>
          </div>
          <div class="pt">${XM.esc(it.text || '')}</div>
          ${it.media ? `<div class="pm"><div class="k">${XM.esc(it.media.label || it.media.kind || '媒体')}</div>
            <div class="d">${XM.esc(it.media.desc || '')}</div></div>` : ''}
          <div class="ps"><span>💬 ${XM.esc((it.stats || {}).replies || '')}</span>
            <span>🔁 ${XM.esc((it.stats || {}).reposts || '')}</span>
            <span>❤ ${XM.esc((it.stats || {}).likes || '')}</span>
            <span>📊 ${XM.esc((it.stats || {}).views || '')}</span></div>
        </div>
      </div>`).join('');

    return XM.shellX('𝕏 信息流', `
      <div class="hd"><b>首页</b><span class="r">为你推荐</span></div>
      <div class="tabs"><span class="tab on">为你推荐</span><span class="tab">关注</span></div>
      ${items || '<div class="post"><div class="pbody pt">还没有内容</div></div>'}`);
}

function xChat(d) {
    const msgs = (d.messages || []).map(m => `
      <div class="msg${m.me ? ' me' : ''}">
        <div>
          ${m.who ? `<div class="n">${XM.esc(m.who)}</div>` : ''}
          <div class="b">${XM.esc(m.text || '')}</div>
        </div>
      </div>`).join('');
    return XM.shellX('𝕏 私信', `
      <div class="hd"><b>${XM.esc(d.name || '私信')}</b>
        <span class="r">${XM.esc(d.handle || '')}</span></div>
      ${msgs || '<div class="msg"><div class="b">还没有对话</div></div>'}
      <div style="height:56px"></div>
      <div class="dmin"><div class="ib">${XM.esc(d.inputHint || '发消息…')}</div>
        <button class="s">发送</button></div>`);
}

function build(data) {
    if (!data || typeof data !== 'object') return null;
    const t = String(data.type || '').toLowerCase();

    // 通用：交割页（订单轨迹 + 现场 + 商家回复）
    if (t === 'z19.order') return orderHTML(data);

    // Pornhub：列表 / 播放页 / 上传者
    if (data.app === 'ph') {
        if (t === 'z19.feed') return PH.feed(data);
        if (t === 'z19.player') return PH.player(data);
        if (t === 'z19.detail' || t === 'z19.post') return PH.player(data);
        if (t === 'z19.profile') return PH.profile(data);
    }

    // 抠抠：主页 / 群聊气泡 / 私聊气泡
    if (data.app === 'qq') {
        if (t === 'z19.feed') return QQ.home(data);
        if (t === 'z19.chat') return data.mode === 'group' ? QQ.group(data) : QQ.dm(data);
        if (t === 'z19.detail') return data.mode === 'group' ? QQ.group(data) : QQ.dm(data);
    }

    // 𝕏 推特：信息流 / 私信（此前缺失，会掉到通用模板导致串版）
    if (data.app === 'x') {
        if (t === 'z19.feed') return xFeed(data);
        if (t === 'z19.detail') return xChat(data);
    }

    // 拼夕夕：红金（首页 / 商品详情加赠 / 砍一刀 / 店铺主页）
    if (data.app === 'pdd') {
        if (t === 'z19.feed') return PD.feed(data);
        if (t === 'z19.player') return PD.slash(data);
        if (t === 'z19.profile') return PD.profile(data);
        if (t === 'z19.detail' || t === 'z19.post') return PD.detail(data);
    }

    // 咸鱼：亮黄撞色（首页瀑布 / 商品详情 / 卖家主页）
    if (data.app === 'xianyu') {
        if (t === 'z19.feed') return GF.feed(data);
        if (t === 'z19.profile') return GF.profile(data);
        if (t === 'z19.detail' || t === 'z19.post' || t === 'z19.player') return GF.detail(data);
    }

    // PH LIVE：直播终端（角色印象色 / 浮动弹幕 / 礼物）
    if (data.app === 'phlive') {
        if (t === 'z19.feed') return PL.feed(data);
        if (t === 'z19.profile') return PL.profile(data);
        if (t === 'z19.detail' || t === 'z19.post' || t === 'z19.player') return PL.live(data);
    }

    // 恐怖映像馆：暗黑影厅（放映孔 / 胶片 / 弧幕）
    if (data.app === 'cinema') {
        if (t === 'z19.feed') return CN.feed(data);
        if (t === 'z19.player') return CN.screenView(data);
        if (t === 'z19.detail' || t === 'z19.post') return CN.screenView(data);
    }

    // 暗瓣电影：深绿暗色影评卡
    if (data.app === 'douban') {
        if (t === 'z19.feed') return DB.feed(data);
        if (t === 'z19.player') return DB.player(data);
        if (t === 'z19.detail' || t === 'z19.post' || t === 'z19.profile') return DB.film(data);
    }

    // BiliTube：白底双列 + 深色播放页（弹幕/三连/分P）
    if (data.app === 'bili') {
        if (t === 'z19.feed') return BL.feed(data);
        if (t === 'z19.profile') return BL.space(data);
        if (t === 'z19.detail' || t === 'z19.post' || t === 'z19.player') return BL.video(data);
    }

    // 小黄书：白底双列瀑布 + 笔记详情
    if (data.app === 'xhs') {
        if (t === 'z19.feed') return XH.feed(data);
        if (t === 'z19.profile') return XH.profile(data);
        if (t === 'z19.detail') return XH.detail(data);
        if (t === 'z19.post') return XH.detail(data);
    }

    // 淫博：走白底微博版式
    if (data.app === 'weibo') {
        if (t === 'z19.profile') return WB.profile(data);
        if (t === 'z19.post') return WB.post(data);
        if (t === 'z19.feed') return WB.feed(data);
    }

    if (t === 'z19.profile') return profileHTML(data);
    if (t === 'z19.post') return postHTML(data);
    const other = build2(data);
    if (other) return other;
    return null;
}

  return { profileHTML, postHTML, xFeed, xChat, build };
})();

/* ================= index.js ================= */
const { build: buildFromJSON } = __m_templates;

/**
 * Z19 · HTML 消息渲染器（无边框版）
 * 把消息里的 ```html 代码块直接渲染进消息流，不加任何外框/工具栏。
 */




const TAG = '[Z19Render]';
const MARK = 'data-z19-rendered';
const MAX_H = 4000;

/* 是否是我们的 JSON 界面数据（任意 z19.* 类型） */
function looksLikeJsonUI(text) {
    const body = String(text || '').trim()
        .replace(/^```[a-zA-Z]*\s*/, '').replace(/```\s*$/, '').trim();
    if (!body) return false;
    const low = body.toLowerCase();
    if (!/z19\.(feed|detail|post|profile|player|order|reply|chat)/.test(low)) return false;
    // 只要出现对象括号就当作候选（允许模型在块内先写一句废话）
    return /[{｛]/.test(body);
}

/* 容错解析：去围栏 / 去语言标记 / 尾逗号 / 中文引号 / 前后杂字 */
function parseLoose(text) {
    let t = String(text || '').trim();

    // 去掉 ```json ... ``` 围栏
    t = t.replace(/^```[a-zA-Z]*\s*/, '').replace(/```\s*$/, '').trim();

    // 去掉开头的语言标记（有的模型会留一个 json 单词）
    if (/^json\s*[\r\n{]/i.test(t)) t = t.replace(/^json\s*/i, '');

    // 截取第一个 { 到最后一个 }
    const a = t.indexOf('{');
    const b = t.lastIndexOf('}');
    if (a >= 0 && b > a) t = t.slice(a, b + 1);

    const attempts = [
        () => JSON.parse(t),
        () => JSON.parse(t.replace(/,\s*([}\]])/g, '$1')),                       // 尾逗号
        () => JSON.parse(t.replace(/[\u201c\u201d]/g, '"')                       // 中文双引号
                           .replace(/[\u2018\u2019]/g, "'")
                           .replace(/,\s*([}\]])/g, '$1')),
        () => JSON.parse(t.replace(/\/\/.*$/gm, '')                               // 行注释
                           .replace(/[\u201c\u201d]/g, '"')
                           .replace(/,\s*([}\]])/g, '$1')),
    ];
    for (const fn of attempts) {
        try { return fn(); } catch (e) { /* 下一个 */ }
    }
    return null;
}

function looksLikeHtml(text) {
    if (!text) return false;
    if (looksLikeJsonUI(text)) return true;
    const t = text.trim();
    if (t.length < 60) return false;
    const low = t.toLowerCase();
    const hit = low.includes('<!doctype html') || low.includes('<html') ||
        (low.includes('<div') && low.includes('<style')) ||
        (low.includes('<script') && low.includes('<style'));
    return hit;
}

/* 让 iframe 高度跟随内容，不留内部滚动条 */
function fitFrame(frame) {
    let ro = null;
    const measure = () => {
        try {
            const doc = frame.contentDocument;
            if (!doc) return;
            const b = doc.body;
            if (!b) return;
            // 有 .device（手机页）就按它的位置+高度算，避免 body padding 造成上下空白
            const dev = doc.querySelector('.device');
            let height;
            if (dev) {
                const r = dev.getBoundingClientRect();
                height = Math.ceil(r.bottom + 4);     // 从文档顶部算到她下沿
            } else {
                const rect = b.getBoundingClientRect();
                height = Math.ceil(Math.max(b.scrollHeight, b.offsetHeight, rect.height));
            }
            if (height > 0) frame.style.height = Math.min(height, MAX_H) + 'px';
        } catch (e) { /* 跨域忽略 */ }
    };

    frame.addEventListener('load', () => {
        measure();
        setTimeout(measure, 120);
        setTimeout(measure, 600);
        try {
            const doc = frame.contentDocument;
            if (doc && 'ResizeObserver' in window && doc.body) {
                ro = new ResizeObserver(() => measure());
                ro.observe(doc.body);
            }
        } catch (e) { /* ignore */ }
    });

    // 兜底轮询：页面里切换视图（比如手机里换 App）时高度会变
    let n = 0;
    const tick = setInterval(() => { measure(); if (++n > 40) clearInterval(tick); }, 500);
}

function buildRenderer(htmlText) {
    const frame = document.createElement('iframe');
    frame.className = 'z19-frame';
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads');
    frame.setAttribute('referrerpolicy', 'no-referrer');
    frame.setAttribute('scrolling', 'no');
    frame.style.height = '600px';
    frame.srcdoc = htmlText;
    fitFrame(frame);
    return frame;
}

function renderMessage(mesTextEl) {
    if (!mesTextEl || mesTextEl.hasAttribute(MARK)) return;

    const mes = mesTextEl.closest('.mes');
    if (mes && mes.classList.contains('streaming')) return;

    const codes = Array.from(mesTextEl.querySelectorAll('pre > code'));
    if (!codes.length) { mesTextEl.setAttribute(MARK, '1'); return; }

    let replaced = 0;
    for (const code of codes) {
        const pre = code.closest('pre');
        if (!pre || pre.dataset.z19Done === '1') continue;
        const text = code.textContent || '';
        if (!looksLikeHtml(text)) continue;

        pre.dataset.z19Done = '1';
        pre.style.display = 'none';

        let html = text;
        // 模型输出的是 JSON（任意 z19.* 类型）→ 用本地模板渲染
        if (looksLikeJsonUI(text)) {
            const data = parseLoose(text);
            if (data) {
                try {
                    const rendered = buildFromJSON(data);
                    if (rendered) html = rendered;
                    else console.warn(TAG, '模板未匹配:', data && data.type, data && data.app);
                } catch (e) {
                    console.error(TAG, '渲染失败', e, data);
                }
            } else {
                console.warn(TAG, 'JSON 解析失败，按原文渲染');
            }
        }

        pre.parentNode.insertBefore(buildRenderer(html), pre.nextSibling);
        replaced++;
    }

    if (replaced > 0) {
        mesTextEl.setAttribute(MARK, '1');
        console.debug(TAG, 'rendered', replaced);
    }
}

function scanAll() {
    document.querySelectorAll('#chat .mes_text').forEach(renderMessage);
}

let timer = null;
function schedule(delay = 260) {
    clearTimeout(timer);
    timer = setTimeout(() => {
        try { scanAll(); } catch (e) { console.error(TAG, e); }
    }, delay);
}

export async function init() {
    console.log(TAG, 'loaded');
    document.documentElement.dataset.z19renderer = '1';

    ['CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED', 'MESSAGE_RENDERED',
     'MESSAGE_UPDATED', 'MESSAGE_SWIPED', 'CHAT_CHANGED', 'GENERATION_ENDED',
     'GENERATION_STOPPED'].forEach(name => {
        const ev = event_types[name];
        if (ev) eventSource.on(ev, () => schedule(320));
    });

    const chat = document.getElementById('chat');
    if (chat) {
        new MutationObserver(() => schedule(420))
            .observe(chat, { childList: true, subtree: false });
    }

    schedule(600);
    setTimeout(scanAll, 2000);
}
