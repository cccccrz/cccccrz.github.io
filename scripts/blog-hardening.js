'use strict';
// Local override for the pinned upstream AmazingRemake 1.3.1 theme.
// Leave the vendor submodule and all post source files untouched.
const OLD='https://cdnjs.loli.net/ajax/libs/jquery/3.3.1/jquery.min.js';
const NEW='/js/vendor/jquery-3.8.0.min.js';
const SRI='sha256-Qsm+tn0R947bY3ltDZv7B00PwaILR61y/Lf7Dz3Gpv4=';
const SAFE_QUOTE = `function getYiyan(){
  $.getJSON("https://v1.hitokoto.cn/", function(data) {
    var box=document.getElementById("hitokoto");
    if(!box || !data || typeof data.hitokoto !== "string") return;
    var quote=document.createElement("strong");
    quote.style.color="#3273dc";
    quote.textContent=data.hitokoto;
    var source=document.createElement("span");
    source.style.display="block";
    source.textContent="来源《"+(typeof data.from==="string"?data.from:"未知")+"》";
    var creator=document.createElement("span");
    creator.style.display="block";
    creator.textContent="提供者-"+(typeof data.creator==="string"?data.creator:"未知");
    box.replaceChildren(quote,source,creator);
  }).fail(function(){
    var box=document.getElementById("hitokoto");
    if(box) box.textContent="一言暂不可用";
  });
}
$(function(){getYiyan();$("#hitokoto").on("click",getYiyan);});`;
function harden(html) {
  if(typeof html!=='string'||!/<html\b/i.test(html)||!/<\/head>/i.test(html))return html;
  let result=html.replace('<script src="'+OLD+'"></script>','<script src="'+NEW+'" integrity="'+SRI+'"></script>');
  result=result.replace('width=device-width, initial-scale=1, maximum-scale=1','width=device-width, initial-scale=1');
  result=result.replace(/(<script\b[^>]*>)function getYiyan\(\)\{[\s\S]*?<\/script>/g,(_,tag)=>tag+SAFE_QUOTE+'</script>');
  result=result.replace(/❤️感谢\s*<strong><span id="busuanzi_value_site_uv">99\+<\/span><\/strong>\s*小伙伴的\s*<strong><span id="busuanzi_value_site_pv">99\+<\/span><\/strong>\s*次光临！❤️/g,
    '访客数（UV）：<strong><span id="busuanzi_value_site_uv" title="第三方统计未返回时显示 —">—</span></strong> · 浏览次数（PV）：<strong><span id="busuanzi_value_site_pv" title="第三方统计未返回时显示 —">—</span></strong>');
  result=result.replace('<span id="busuanzi_value_page_pv">0</span>','<span id="busuanzi_value_page_pv" title="第三方统计未返回时显示 —">—</span>');
  // Clipboard buttons are installed at DOM ready. Defer (not async) so
  // ClipboardJS runs before the existing deferred main.js in document order.
  result = result.replace('<script src="https://cdnjs.loli.net/ajax/libs/clipboard.js/2.0.4/clipboard.min.js" async></script>',
    '<script src="https://cdnjs.loli.net/ajax/libs/clipboard.js/2.0.4/clipboard.min.js" defer></script>');
  // Preserve published fragment URLs when marked 6.3 decodes HTML entities
  // before making heading IDs. Only these three canonical articles and known
  // historical fragments are affected; article Markdown remains untouched.
  const legacyFragments = [
    ['/2023/05/10/QGC%E5%BC%80%E5%8F%91%E6%8C%87%E5%8D%97/', [
      ['上游QGC发布-分支策略','上游QGC发布-x2F-分支策略'],
      ['自定义构建-发布类型','自定义构建-x2F-发布类型']
    ]],
    ['/2023/05/09/QGC%E5%BC%80%E5%8F%91%E7%8E%AF%E5%A2%83%E6%90%AD%E5%BB%BA/', [['Q-A','Q-amp-A']]],
    ['/2023/06/09/QGC%20%E9%94%99%E8%AF%AF%E6%97%A5%E5%BF%97/', [['Q-A','Q-amp-A']]]
  ];
  for (const [url, fragments] of legacyFragments) {
    if (!result.includes('<link rel="canonical" href="https://cccccrz.github.io'+url+'">')) continue;
    for (const [current, historical] of fragments) {
      result = result.replace('id="'+current+'"','id="'+historical+'"')
        .replaceAll('href="#'+current+'"','href="#'+historical+'"');
    }
  }
  // Theme upgrades must not silently restore unsafe output.
  if(result.includes(OLD)||result.includes('maximum-scale=1')||result.includes('data.hitokoto+"</strong>"')||/id="busuanzi_value_site_(?:uv|pv)">99\+/.test(result))throw new Error('Blog hardening output invariant failed; review upgraded theme templates.');
  return result;
}
if(typeof hexo!=='undefined')hexo.extend.filter.register('after_render:html',harden,100);
if(typeof module!=='undefined')module.exports={harden,SAFE_QUOTE,NEW,SRI};
