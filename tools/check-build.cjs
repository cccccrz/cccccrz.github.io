'use strict';
// Run after Hexo generation; no network requests and no visitor statistics calls.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.join(__dirname, '../public');
const read = f => fs.readFileSync(path.join(root, f),'utf8');
const pages=[];
function walk(dir) {
  for (const e of fs.readdirSync(dir,{withFileTypes:true})) {
    const full=path.join(dir,e.name);
    if(e.isDirectory())walk(full);
    else if(e.name.endsWith('.html'))pages.push(path.relative(root,full));
  }
}
walk(root);
assert(pages.includes('index.html'));
assert(pages.includes(path.join('projects','index.html')));
assert(pages.includes(path.join('message','index.html')));
for(const page of pages) {
  const html=read(page);
  assert(!html.includes('pjax@0.2.8')&&!html.includes('new Pjax('), page+' PJAX unexpectedly enabled');
  assert(!html.includes('maximum-scale=1')&&!html.includes('jquery/3.3.1/jquery.min.js'),page+' outdated theme output');
  assert(html.includes('/js/vendor/jquery-3.8.0.min.js'),page+' missing local jQuery');
  assert(html.includes('访客数（UV）')&&html.includes('浏览次数（PV）'),page+' incorrect counter labels');
  assert(!/id="busuanzi_value_site_(?:uv|pv)">99\+/.test(html), page+' fake counter');
}
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'js/vendor/jquery-3.8.0.min.js'))).digest('hex'),'42c9beb67d11f78edb63796d0d9bfb074d0fc1a20b47ad72fcb7fb0f3dc6a6fe');
assert(read('message/index.html').includes('https://github.com/cccccrz/cccccrz.github.io/issues'));
assert(read('projects/index.html').includes('elettronica-open-atlas'));
const index=JSON.parse(read('content.json'));
assert(index.posts.length>0&&index.pages.some(x=>x.title==='项目')&&index.pages.some(x=>x.title==='留言与反馈'));
console.log('Verified '+pages.length+' rendered HTML pages, '+index.posts.length+' indexed articles.');
for(const [file, ids] of [
  ['2023/05/10/QGC开发指南/index.html',['上游QGC发布-x2F-分支策略','自定义构建-x2F-发布类型']],
  ['2023/05/09/QGC开发环境搭建/index.html',['Q-amp-A']],
  ['2023/06/09/QGC 错误日志/index.html',['Q-amp-A']]
]) {
  const html=read(file);
  for(const id of ids) assert(html.includes('id="'+id+'"')&&html.includes('href="#'+id+'"'),file+' lost published fragment '+id);
}
