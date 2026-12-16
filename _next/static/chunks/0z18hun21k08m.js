(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,76895,a=>{var b=a.i(18050);let c=`
/* ── Screen preview ──────────────────────────────────────────────── */
.worksheet-page { padding: 0; }
.worksheet {
  background: #fff;
  color: #111;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 6px;
  padding: 24px 28px;
  margin: 0 auto 24px;
  max-width: 8in;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  font-size: 12px;
  line-height: 1.4;
}
.worksheet .ws-header { margin-bottom: 14px; }
.worksheet .ws-titles {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}
.worksheet h1 {
  margin: 0 0 6px 0;
  font-size: 16pt;
  font-weight: 700;
  line-height: 1.2;
}
.worksheet .ws-title-sep { color: #888; font-weight: 400; }
.worksheet .ws-title-es { font-style: italic; font-weight: 600; }
.worksheet .ws-page-note { font-size: 10pt; color: #555; white-space: nowrap; }
.worksheet .ws-instructions {
  background: #f6f6f6;
  border-left: 3px solid #999;
  padding: 8px 12px;
  margin: 8px 0;
}
.worksheet .ws-instructions p { margin: 4px 0; }
.worksheet .ws-instructions .ws-es { font-style: italic; color: #444; }
.worksheet .ws-rules {
  border: 1px solid #c00;
  background: #fff6f6;
  padding: 6px 12px 6px 12px;
  margin: 8px 0;
}
.worksheet .ws-rules-title {
  font-weight: 700;
  font-size: 10.5pt;
  color: #b00000;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin-bottom: 2px;
}
.worksheet .ws-rules ul { margin: 0; padding-left: 18px; }
.worksheet .ws-rules li { margin: 2px 0; }
.worksheet .ws-rules .ws-es { font-style: italic; color: #444; }
.worksheet .ws-date {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 6px 0 14px;
  font-size: 11pt;
}
.worksheet .ws-date .ws-blank {
  display: inline-block;
  border-bottom: 1px solid #555;
  width: 2in;
  height: 1.1em;
}
.worksheet .ws-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 16px;
}
.worksheet .ws-table th,
.worksheet .ws-table td {
  border: 1px solid #555;
  padding: 6px 8px;
  text-align: left;
  vertical-align: top;
}
.worksheet .ws-table th {
  background: #eee;
  font-size: 10.5pt;
}
.worksheet .ws-table .ws-col-en { font-weight: 700; }
.worksheet .ws-table .ws-col-es {
  font-size: 9pt;
  font-style: italic;
  font-weight: 400;
  color: #555;
}
.worksheet .ws-table td {
  font-size: 11pt;
  height: 1.5em;
}
.worksheet .ws-table .ws-empty {
  text-align: center;
  color: #888;
  font-style: italic;
}
.worksheet .ws-table tfoot .ws-total-row td {
  background: #eee;
  font-weight: 700;
  font-size: 11pt;
}
.worksheet .ws-table .ws-example-label td {
  background: #e8eef7;
  font-weight: 700;
  font-size: 8.5pt;
  letter-spacing: 0.03em;
  color: #1a3a6b;
  text-align: center;
  padding: 2px 6px;
  height: auto;
}
.worksheet .ws-table .ws-example-row td {
  background: #f3f7fd;
  font-style: italic;
  color: #1a3a6b;
}
.worksheet .ws-footer {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11pt;
}
.worksheet .ws-footer .ws-blank {
  display: inline-block;
  border-bottom: 1px solid #555;
  min-width: 3in;
  height: 1.1em;
  margin-left: 6px;
}
.worksheet .ws-footer .ws-es {
  font-style: italic;
  color: #444;
}

/* ── Print ───────────────────────────────────────────────────────── */
@media print {
  /* Reset the dashboard layout shells the same way the SOP / cheat-sheet
     export pages do, otherwise the printer sees one viewport-tall page. */
  html, body {
    height: auto !important;
    min-height: 0 !important;
    overflow: visible !important;
    background: #fff !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  body > div, body > div > div, body > div > div > div, .MuiBox-root {
    display: block !important;
    flex: none !important;
    min-height: 0 !important;
    height: auto !important;
    overflow: visible !important;
    margin: 0 !important;
    padding: 0 !important;
    width: auto !important;
    max-width: none !important;
    background: transparent !important;
  }
  main {
    display: block !important;
    flex: none !important;
    min-height: 0 !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    background: #fff !important;
  }
  nav, .MuiAppBar-root, .MuiDrawer-root, .no-print {
    display: none !important;
  }

  @page { size: letter; margin: 0.4in; }

  .worksheet-page, .worksheet-list { display: block !important; }

  .worksheet {
    border: none !important;
    border-radius: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
    max-width: none !important;
    page-break-after: always;
    break-after: page;
  }
  .worksheet:last-child {
    page-break-after: auto;
    break-after: auto;
  }

  /* Tighter print typography so a typical day fits one page. */
  .worksheet h1 { font-size: 16pt !important; }
  .worksheet .ws-instructions { background: #f3f3f3 !important; }
  .worksheet .ws-table th, .worksheet .ws-table td {
    border-color: #000 !important;
  }
  .worksheet .ws-table td { height: 0.32in !important; }

  /* Force the example-row shading to actually render on paper. */
  .worksheet .ws-table .ws-example-label td,
  .worksheet .ws-table .ws-example-row td {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  .worksheet .ws-table .ws-example-row td { height: 0.32in !important; }

  /* Keep the totals row shaded and readable on paper. */
  .worksheet .ws-table tfoot .ws-total-row td {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    height: 0.32in !important;
  }
}
`;a.s(["H",0,c,"Y",0,function({spec:a}){let c=a.rows.length+(a.blankRowsAfter??0),d=[];for(let b of a.rows)d.push({kind:"filled",row:b});for(let b=0;b<(a.blankRowsAfter??0);b++)d.push({kind:"blank"});return(0,b.jsxs)("article",{className:"worksheet",children:[(0,b.jsxs)("header",{className:"ws-header",children:[(0,b.jsxs)("div",{className:"ws-titles",children:[(0,b.jsxs)("h1",{children:[a.titleEn,(0,b.jsx)("span",{className:"ws-title-sep",children:" / "}),(0,b.jsx)("span",{className:"ws-title-es",children:a.titleEs})]}),a.pageNote&&(0,b.jsx)("div",{className:"ws-page-note",children:a.pageNote})]}),(0,b.jsxs)("div",{className:"ws-instructions",children:[(0,b.jsx)("p",{className:"ws-en",children:a.instructionsEn}),(0,b.jsx)("p",{className:"ws-es",children:a.instructionsEs})]}),(a.rulesEn?.length||a.rulesEs?.length)&&(0,b.jsxs)("div",{className:"ws-rules",children:[(0,b.jsx)("div",{className:"ws-rules-title",children:"Rules / Reglas"}),(0,b.jsx)("ul",{children:(a.rulesEn??[]).map((c,d)=>(0,b.jsxs)("li",{children:[(0,b.jsx)("span",{className:"ws-en",children:c}),a.rulesEs?.[d]&&(0,b.jsxs)("span",{className:"ws-es",children:[" — ",a.rulesEs[d]]})]},`en-${d}`))})]}),(0,b.jsxs)("div",{className:"ws-date",children:[(0,b.jsx)("span",{children:"Date / Fecha:"}),(0,b.jsx)("span",{className:"ws-blank"})]})]}),(0,b.jsxs)("table",{className:"ws-table",children:[(0,b.jsx)("thead",{children:(0,b.jsx)("tr",{children:a.columns.map(a=>(0,b.jsxs)("th",{style:a.width?{width:a.width}:void 0,children:[(0,b.jsx)("div",{className:"ws-col-en",children:a.en}),a.es&&(0,b.jsx)("div",{className:"ws-col-es",children:a.es})]},a.key))})}),(0,b.jsxs)("tbody",{children:[a.exampleRow&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("tr",{className:"ws-example-label",children:(0,b.jsx)("td",{colSpan:a.columns.length,children:"EXAMPLE / EJEMPLO — already filled in, for reference only · solo de referencia"})}),(0,b.jsx)("tr",{className:"ws-example-row",children:a.columns.map(c=>(0,b.jsx)("td",{children:a.exampleRow?.[c.key]??""},c.key))})]}),d.map((c,d)=>(0,b.jsx)("tr",{children:a.columns.map(a=>(0,b.jsx)("td",{children:"filled"===c.kind?c.row[a.key]??"":""},a.key))},d)),0===c&&(0,b.jsx)("tr",{children:(0,b.jsx)("td",{colSpan:a.columns.length,className:"ws-empty",children:"(no rows)"})})]}),a.totalsRow&&(0,b.jsx)("tfoot",{children:(0,b.jsx)("tr",{className:"ws-total-row",children:a.columns.map(c=>(0,b.jsx)("td",{children:a.totalsRow?.[c.key]??""},c.key))})})]}),(a.footerEn||a.footerEs)&&(0,b.jsxs)("footer",{className:"ws-footer",children:[a.footerEn&&(0,b.jsxs)("div",{children:[a.footerEn," ",(0,b.jsx)("span",{className:"ws-blank"})]}),a.footerEs&&(0,b.jsxs)("div",{className:"ws-es",children:[a.footerEs," ",(0,b.jsx)("span",{className:"ws-blank"})]})]})]})}])},96574,a=>{var b=a.i(18050),c=a.i(71645),d=a.i(22016),e=a.i(76552),f=a.i(26291),g=a.i(34251),h=a.i(37828),i=a.i(63745),j=a.i(66796),k=a.i(3974),l=a.i(42439),m=a.i(48831),n=a.i(76895),o=a.i(15615);let p={all:"All marketplaces",amazon:"Amazon",walmart:"Walmart"},q={amazon:"Amazon",walmart:"Walmart"},r=[{key:"sku",en:"SKU",es:"SKU",width:"15%"},{key:"product",en:"Product",es:"Producto",width:"28%"},{key:"qr",en:"QR Label",es:"Etiqueta QR",width:"13%"},{key:"box_size",en:"Box Size",es:"Tamaño de caja",width:"12%"},{key:"units",en:"Units per Box",es:"Unidades por caja",width:"12%"},{key:"boxes",en:"# Boxes",es:"# Cajas",width:"10%"},{key:"bags",en:"# Bags",es:"# Bolsas",width:"10%"}],s=[{key:"sku",en:"SKU",es:"SKU",width:"12%"},{key:"product",en:"Product",es:"Producto",width:"22%"},{key:"qr",en:"QR Label",es:"Etiqueta QR",width:"10%"},{key:"box_size",en:"Box Size",es:"Tamaño de caja",width:"10%"},{key:"dims",en:"Box Dimensions",es:"Dimensiones de caja",width:"13%"},{key:"weight",en:"Weight",es:"Peso",width:"9%"},{key:"units",en:"Units per Box",es:"Unidades por caja",width:"9%"},{key:"boxes",en:"# Boxes",es:"# Cajas",width:"8%"},{key:"bags",en:"# Bags",es:"# Bolsas",width:"7%"}];a.s(["default",0,function(){let[a,t]=(0,c.useState)(!1),[u,v]=(0,c.useState)([]),[w,x]=(0,c.useState)({}),[y,z]=(0,c.useState)("all"),[A,B]=(0,c.useState)("amazon"),[C,D]=(0,c.useState)(!0),[E,F]=(0,c.useState)(null);if((0,c.useEffect)(()=>{t(!0);let a=new URLSearchParams(window.location.search),b=a.get("mp");("amazon"===b||"walmart"===b)&&z(b);let c=a.get("format");if(("amazon"===c||"walmart"===c)&&B(c),o.E){let b=a.get("plan");if(b)try{x(JSON.parse(b))}catch{}}(async()=>{try{let[a,b]=await Promise.all([fetch(o.E?(0,o.P)("third-party-sellers"):"/api/third-party-sellers"),o.E?null:fetch("/api/third-party-sellers/plan")]),c=await a.json();if(!c.success)throw Error(c.error||"Failed to load specs");if(v(c.products),b){let a=await b.json();a.success&&x(a.boxes||{})}}catch(a){F(a.message)}finally{D(!1)}})()},[]),!a)return null;let G=u.filter(a=>(w[a.SKU]||0)>0&&"Yes"!==a.Archived&&("all"===y||"amazon"===y&&"Yes"===a["Sell on Amazon"]||"walmart"===y&&"Yes"===a["Sell on Walmart"])).sort((a,b)=>a.SKU.localeCompare(b.SKU)),H=G.reduce((a,b)=>a+(w[b.SKU]||0),0),I=G.reduce((a,b)=>{let c=parseFloat(b["Carton Qty"]);return a+(w[b.SKU]||0)*(Number.isFinite(c)?c:0)},0),J=new Date().toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"}),K={titleEn:"Shipment Pack Sheet",titleEs:"Hoja de empaque de envío",instructionsEn:"walmart"===A?"Pull each SKU below and pack the number of boxes shown, using the box size listed. Record the box dimensions and weight for each carton. Bags = total units across those boxes.":"Pull each SKU below and pack the number of boxes shown, using the box size listed. Bags = total units across those boxes.",instructionsEs:"walmart"===A?"Recoge cada SKU de abajo y empaca el número de cajas indicado, usando el tamaño de caja listado. Anota las dimensiones y el peso de cada caja. Bolsas = unidades totales en esas cajas.":"Recoge cada SKU de abajo y empaca el número de cajas indicado, usando el tamaño de caja listado. Bolsas = unidades totales en esas cajas.",columns:"walmart"===A?s:r,rows:G.map(a=>{let b,c=w[a.SKU]||0,d=parseFloat(a["Carton Qty"]),e=Number.isFinite(d)?d:0;return{sku:a.SKU,product:a["Common Name"],qr:a["QR Tag"]||"—",box_size:a["Box Size"]||"—",dims:(b=[a["Carton Length"],a["Carton Width"],a["Carton Height"]].map(a=>(a||"").trim())).every(Boolean)?b.join(" × "):"—",weight:(a["Carton Weight"]||"").trim()||"—",units:e||"—",boxes:c,bags:e>0?c*e:"—"}}),totalsRow:{sku:"",product:`TOTAL — ${G.length} SKU${1===G.length?"":"s"}`,qr:"",box_size:"",dims:"",weight:"",units:"",boxes:H.toLocaleString(),bags:I.toLocaleString()},footerEn:"Packed by:",footerEs:"Empacado por:",pageNote:`${q[A]} pack sheet \xb7 ${p[y]} \xb7 ${J}`};return(0,b.jsxs)(e.f,{className:"worksheet-page",children:[(0,b.jsx)("style",{children:n.H}),(0,b.jsxs)(e.f,{className:"no-print",children:[(0,b.jsxs)(f.f,{sx:{mb:1},children:[(0,b.jsx)(d.default,{href:"/dashboard/third-party-sellers",style:{color:"inherit",textDecoration:"none"},children:"3rd Party Sellers"}),(0,b.jsx)(j.f,{color:"text.primary",children:"Pack Sheet"})]}),(0,b.jsxs)(i.f,{direction:{xs:"column",sm:"row"},justifyContent:"space-between",alignItems:{sm:"center"},sx:{mb:3},children:[(0,b.jsxs)(e.f,{children:[(0,b.jsx)(j.f,{variant:"h4",sx:{fontWeight:600},children:"Shipment Pack Sheet"}),(0,b.jsxs)(j.f,{variant:"body2",color:"text.secondary",children:[q[A]," format — the current order, every SKU with a box count. Scope: ",p[y],". Print and hand to the warehouse."]})]}),(0,b.jsxs)(i.f,{direction:"row",spacing:1,children:[(0,b.jsx)(g.f,{variant:"outlined",startIcon:(0,b.jsx)(l.f,{}),component:d.default,href:"/dashboard/third-party-sellers",children:"Back"}),(0,b.jsx)(g.f,{variant:"contained",startIcon:(0,b.jsx)(m.f,{}),onClick:()=>window.print(),disabled:0===G.length,children:"Print"})]})]}),E&&(0,b.jsx)(k.f,{severity:"error",sx:{mb:2},children:E}),C?(0,b.jsx)(e.f,{sx:{display:"flex",justifyContent:"center",py:6},children:(0,b.jsx)(h.f,{})}):0===G.length?(0,b.jsxs)(k.f,{severity:"info",children:["No SKUs planned","all"!==y?` for ${p[y]}`:""," yet — add box counts on the 3rd Party Sellers page first."]}):null]}),!C&&G.length>0&&(0,b.jsx)("div",{className:"worksheet-list",children:(0,b.jsx)(n.Y,{spec:K})})]})}])},42439,a=>{var b=a.i(55742),c=a.i(18050);let d=(0,b.f)((0,c.jsx)("path",{d:"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"}),"ArrowBack");a.s(["f",0,d])},48831,a=>{var b=a.i(55742),c=a.i(18050);let d=(0,b.f)((0,c.jsx)("path",{d:"M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3m-3 11H8v-5h8zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-1-9H6v4h12z"}),"Print");a.s(["f",0,d])},26291,a=>{var b=a.i(71645),c=a.i(7670),d=a.i(19130),e=a.i(5538),f=a.i(40799),g=a.i(94425),h=a.i(26863),i=a.i(67239),j=a.i(75149),k=a.i(54624),l=a.i(18050);let m=(0,k.f)((0,l.jsx)("path",{d:"M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"}),"MoreHoriz");var n=a.i(54033);let o=(0,f.f)(n.f,{name:"MuiBreadcrumbCollapsed"})((0,j.f)(({theme:a})=>({display:"flex",marginLeft:`calc(${a.spacing(1)} * 0.5)`,marginRight:`calc(${a.spacing(1)} * 0.5)`,..."light"===a.palette.mode?{backgroundColor:a.palette.grey[100],color:a.palette.grey[700]}:{backgroundColor:a.palette.grey[700],color:a.palette.grey[100]},borderRadius:2,"&:hover, &:focus":{..."light"===a.palette.mode?{backgroundColor:a.palette.grey[200]}:{backgroundColor:a.palette.grey[600]}},"&:active":{boxShadow:a.shadows[0],..."light"===a.palette.mode?{backgroundColor:(0,i.r)(a.palette.grey[200],.12)}:{backgroundColor:(0,i.r)(a.palette.grey[600],.12)}}}))),p=(0,f.f)(m)({width:24,height:16}),q=function(a){let{slots:b={},slotProps:c={},...d}=a;return(0,l.jsx)("li",{children:(0,l.jsx)(o,{focusRipple:!0,...d,ownerState:a,children:(0,l.jsx)(p,{as:b.CollapsedIcon,ownerState:a,...c.collapsedIcon})})})};var r=a.i(40672),s=a.i(19727);function t(a){return(0,s.f)("MuiBreadcrumbs",a)}let u=(0,r.f)("MuiBreadcrumbs",["root","ol","li","separator"]),v=(0,f.f)(h.f,{name:"MuiBreadcrumbs",slot:"Root",overridesResolver:(a,b)=>[{[`& .${u.li}`]:b.li},b.root]})({}),w=(0,f.f)("ol",{name:"MuiBreadcrumbs",slot:"Ol"})({display:"flex",flexWrap:"wrap",alignItems:"center",padding:0,margin:0,listStyle:"none"}),x=(0,f.f)("li",{name:"MuiBreadcrumbs",slot:"Separator"})({display:"flex",userSelect:"none",marginLeft:8,marginRight:8}),y=b.forwardRef(function(a,f){var h,i;let j=(0,g.f)({props:a,name:"MuiBreadcrumbs"}),{children:k,className:m,component:n="nav",slots:o={},slotProps:p={},expandText:r="Show path",itemsAfterCollapse:s=1,itemsBeforeCollapse:u=1,maxItems:y=8,separator:z="/",...A}=j,[B,C]=b.useState(!1),D={...j,component:n,expanded:B,expandText:r,itemsAfterCollapse:s,itemsBeforeCollapse:u,maxItems:y,separator:z},E=(a=>{let{classes:b}=a;return(0,d.f)({root:["root"],li:["li"],ol:["ol"],separator:["separator"]},t,b)})(D),F=(0,e.f)({elementType:o.CollapsedIcon,externalSlotProps:p.collapsedIcon,ownerState:D}),G=b.useRef(null),H=b.Children.toArray(k).filter(a=>b.isValidElement(a)).map((a,b)=>(0,l.jsx)("li",{className:E.li,children:a},`child-${b}`));return(0,l.jsx)(v,{ref:f,component:n,color:"textSecondary",className:(0,c.U)(E.root,m),ownerState:D,...A,children:(0,l.jsx)(w,{className:E.ol,ref:G,ownerState:D,children:(h=B||y&&H.length<=y||u+s>=H.length?H:[...H.slice(0,u),(0,l.jsx)(q,{"aria-label":r,slots:{CollapsedIcon:o.CollapsedIcon},slotProps:{collapsedIcon:F},onClick:()=>{C(!0);let a=G.current.querySelector("a[href],button,[tabindex]");a&&a.focus()}},"ellipsis"),...H.slice(H.length-s,H.length)],i=E.separator,h.reduce((a,b,c)=>(c<h.length-1?a=a.concat(b,(0,l.jsx)(x,{"aria-hidden":!0,className:i,ownerState:D,children:z},`separator-${c}`)):a.push(b),a),[]))})})});a.s(["f",0,y],26291)},63745,a=>{var b=a.i(71645),c=a.i(7670),d=a.i(76423),e=a.i(19727),f=a.i(19130),g=a.i(1434),h=a.i(84429),i=a.i(39416),j=a.i(17494),k=a.i(43982),l=a.i(10900),m=a.i(18050);let n=(0,j.f)(),o=(0,g.f)("div",{name:"MuiStack",slot:"Root"});function p(a){return(0,h.f)({props:a,name:"MuiStack",defaultTheme:n})}let q=({ownerState:a,theme:b})=>{let c={display:"flex",flexDirection:"column",...(0,k.K)({theme:b},(0,k.P)({values:a.direction,breakpoints:b.breakpoints.values}),a=>({flexDirection:a}))};if(a.spacing){let e=(0,l.e)(b),f=Object.keys(b.breakpoints.values).reduce((b,c)=>(("object"==typeof a.spacing&&null!=a.spacing[c]||"object"==typeof a.direction&&null!=a.direction[c])&&(b[c]=!0),b),{}),g=(0,k.P)({values:a.direction,base:f}),h=(0,k.P)({values:a.spacing,base:f});"object"==typeof g&&Object.keys(g).forEach((a,b,c)=>{if(!g[a]){let d=b>0?g[c[b-1]]:"column";g[a]=d}}),c=(0,d.U)(c,(0,k.K)({theme:b},h,(b,c)=>a.useFlexGap?{gap:(0,l.U)(e,b)}:{"& > :not(style):not(style)":{margin:0},"& > :not(style) ~ :not(style)":{[`margin${({row:"Left","row-reverse":"Right",column:"Top","column-reverse":"Bottom"})[c?g[c]:a.direction]}`]:(0,l.U)(e,b)}}))}return(0,k.O)(b.breakpoints,c)};var r=a.i(12178),s=a.i(94425);let t=function(a={}){let{createStyledComponent:d=o,useThemeProps:g=p,componentName:h="MuiStack"}=a,j=d(q);return b.forwardRef(function(a,d){let k,l=g(a),{component:n="div",direction:o="column",spacing:p=0,divider:q,children:r,className:s,useFlexGap:t=!1,...u}=(0,i.f)(l),v=(0,f.f)({root:["root"]},a=>(0,e.f)(h,a),{});return(0,m.jsx)(j,{as:n,ownerState:{direction:o,spacing:p,useFlexGap:t},ref:d,className:(0,c.U)(v.root,s),...u,children:q?(k=b.Children.toArray(r).filter(Boolean)).reduce((a,c,d)=>(a.push(c),d<k.length-1&&a.push(b.cloneElement(q,{key:`separator-${d}`})),a),[]):r})})}({createStyledComponent:(0,r.f)("div",{name:"MuiStack",slot:"Root"}),useThemeProps:a=>(0,s.f)({props:a,name:"MuiStack"})});a.s(["f",0,t],63745)},1434,a=>{let b=(0,a.i(16506).U)();a.s(["f",0,b])},84429,94231,a=>{var b=a.i(12678);function c(a){let{theme:c,name:d,props:e}=a;return c&&c.components&&c.components[d]&&c.components[d].defaultProps?(0,b.f)(c.components[d].defaultProps,e):e}a.s(["f",0,c],94231);var d=a.i(61801);a.s(["f",0,function({props:a,name:b,defaultTheme:e,themeId:f}){let g=(0,d.f)(e);return f&&(g=g[f]||g),c({theme:g,name:b,props:a})}],84429)}]);})()