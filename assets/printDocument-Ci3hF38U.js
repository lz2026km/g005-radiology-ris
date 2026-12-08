function o(n){return String(n??"").replace(/[<>&"']/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[e]??e)}const s=(n,e,r)=>`
@page { size: ${n} ${e}; margin: ${r}; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: white; color: rgb(17, 24, 39); }
body {
  font-family: "Microsoft YaHei", "PingFang SC", "Segoe UI", sans-serif;
  font-size: 13px;
  line-height: 1.7;
  padding: 0;
}
.print-org { font-size: 20px; font-weight: 700; text-align: center; letter-spacing: 4px; margin: 0 0 4px; }
.print-sub { font-size: 11px; text-align: center; color: rgb(100, 116, 139); margin-bottom: 14px; }
.print-title { font-size: 17px; font-weight: 700; text-align: center; margin: 8px 0 14px; }
.print-sec-title { font-size: 15px; font-weight: 700; margin: 12px 0 6px; }
.print-meta {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px 16px;
  border: 1px solid rgb(203, 213, 225);
  border-radius: 6px;
  padding: 10px 14px;
  margin-bottom: 16px;
  font-size: 12px;
}
.print-meta-item { display: flex; gap: 6px; min-width: 0; }
.print-meta-item b { font-weight: 600; white-space: nowrap; color: rgb(71, 85, 105); }
.print-meta-item span { overflow-wrap: anywhere; }
.print-sec {
  font-size: 14px;
  font-weight: 700;
  margin: 14px 0 6px;
  padding-left: 8px;
  border-left: 3px solid rgb(30, 58, 138);
}
.print-body { white-space: pre-wrap; overflow-wrap: anywhere; }
.print-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 28px;
  padding-top: 8px;
  border-top: 1px solid rgb(203, 213, 225);
  font-size: 12px;
  color: rgb(71, 85, 105);
}
.print-empty { color: rgb(100, 116, 139); margin: 8px 0; }
.print-sign { display: flex; justify-content: space-between; gap: 24px; margin-top: 24px; font-size: 14px; }
.print-barcode { font-family: "Courier New", monospace; font-size: 16px; letter-spacing: 2px; margin-top: 6px; }
.print-label-card {
  border: 1px solid rgb(17, 24, 39);
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 12px;
  break-inside: avoid;
  page-break-inside: avoid;
}
.print-label-name { font-size: 18px; font-weight: 700; margin-bottom: 6px; }
.print-label-line { margin: 2px 0; font-size: 12px; }
table.print-table { width: 100%; border-collapse: collapse; margin: 8px 0 16px; }
table.print-table thead { display: table-header-group; }
table.print-table tr { break-inside: avoid; page-break-inside: avoid; }
table.print-table th,
table.print-table td {
  border: 1px solid rgb(148, 163, 184);
  padding: 6px 8px;
  text-align: left;
  vertical-align: top;
  font-size: 12px;
  overflow-wrap: anywhere;
}
table.print-table th { background: rgb(241, 245, 249); font-weight: 700; }
table.print-table tbody tr:nth-child(even) td { background: rgb(248, 250, 252); }
.print-section { break-after: page; page-break-after: always; }
.print-section:last-child { break-after: auto; page-break-after: auto; }
@media print {
  a { color: inherit; text-decoration: none; }
  .print-no-print { display: none !important; }
}
`;function d(n,e,r={}){const t=r.pageSize??"A4",i=r.landscape?"landscape":"portrait",a=r.margin??"14mm",p=r.lang??"zh-CN";return`<!doctype html>
<html lang="${o(p)}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${o(n)}</title>
<style>${s(t,i,a)}${r.styles??""}</style>
</head>
<body>${e}</body>
</html>`}let l=!1;function g(n,e,r={}){if(typeof document>"u"||l)return!1;const t=document.createElement("iframe");t.setAttribute("aria-hidden","true"),t.setAttribute("title",n),t.style.position="fixed",t.style.right="0",t.style.bottom="0",t.style.width="0",t.style.height="0",t.style.border="0",document.body.appendChild(t);const i=t.contentWindow,a=i?.document;if(!i||!a||typeof i.print!="function")return t.remove(),!1;const p=()=>{l=!1,t.remove()};l=!0;try{return a.open(),a.write(d(n,e,r)),a.close(),window.setTimeout(()=>{try{i.focus(),i.print()}finally{window.setTimeout(p,1e3)}},150),!0}catch{return p(),!1}}function b(n,e,r={}){if(!e||e.length===0)return!1;const t=e.map(i=>{const a=typeof i=="string"?{html:i}:i;return`<section class="print-section">${a.title?`<div class="print-sec-title">${o(a.title)}</div>`:""}${a.html}</section>`}).join("");return g(n,t,r)}function c(n,e,r={}){if(e.length===0)return`<p class="print-empty">${o(r.emptyText??"")}</p>`;const t=n.map(a=>`<th>${o(a)}</th>`).join(""),i=e.map(a=>`<tr>${a.map(p=>`<td>${o(p)}</td>`).join("")}</tr>`).join("");return`<table class="print-table"><thead><tr>${t}</tr></thead><tbody>${i}</tbody></table>`}function m(n,e={}){return n.length===0?`<p class="print-empty">${o(e.emptyText??"")}</p>`:`<table class="print-table"><tbody>${n.map(([t,i])=>`<tr><th>${o(t)}</th><td>${o(i)||"-"}</td></tr>`).join("")}</tbody></table>`}export{m as a,b,c,o as e,g as p};
