#!/usr/bin/env node
// Run from a project with Playwright + Chromium. For trusted, local single-file pages.
import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import {createRequire} from 'node:module'
const load=createRequire(path.resolve('package.json'))
const usage='node check-html.mjs result.html [new-screenshots-directory]'

function inspect(){
  const round=Math.round
  const issues=[],review=[]
  const html=document.documentElement
  const summary={width:innerWidth,documentWidth:html.scrollWidth,controls:0,fonts:[...document.fonts].map(f=>({family:f.family,status:f.status})),issues,review}
  const isRendered=el=>el.checkVisibility?el.checkVisibility({opacityProperty:true,visibilityProperty:true}):!!el.getClientRects().length
  if(!document.body||!document.body.children.length&&!document.body.innerText.trim())issues.push('Empty page')
  if(!document.querySelector('meta[name="viewport" i]')?.content.includes('device-width'))review.push('Check viewport on a real phone')
  if(!html.lang)review.push('Missing document language')
  if(!document.title.trim())review.push('Missing document title')
  if(html.scrollWidth>innerWidth+1)issues.push('Horizontal document overflow')
  if(/\{\{\s*(asset|svg):/i.test(html.innerHTML))issues.push('Unresolved asset marker')
  const allIds=new Set()
  for(const el of document.querySelectorAll('[id]')){
    if(allIds.has(el.id))issues.push('Duplicate id: '+el.id.slice(0,55))
    allIds.add(el.id)
  }
  for(const f of summary.fonts)if(f.status==='error')issues.push('Failed font: '+f.family)
  for(const img of document.images)if(!img.naturalWidth&&img.loading!=='lazy')issues.push('Image failed: '+(img.alt||img.src.slice(0,54)))
  const name=el=>(el.getAttribute('aria-label')||el.innerText||el.id||el.name||el.tagName).trim().slice(0,58)
  function obstruction(el,rect,includeSelf=false){
    let diff=0
    for(let p=includeSelf?el:el.parentElement;p;p=p.parentElement){
      if(p===html)break
      const cs=getComputedStyle(p),b=p.getBoundingClientRect()
      if(['hidden','clip'].includes(cs.overflowX))diff=Math.max(diff,b.left-rect.left,rect.right-b.right)
      if(['hidden','clip'].includes(cs.overflowY))diff=Math.max(diff,b.top-rect.top,rect.bottom-b.bottom)
    }
    return round(diff)
  }
  const query='button,a[href],summary,select,input,textarea,[role="button"],[role="tab"],[role="radio"],[role="switch"],[tabindex="0"]'
  const nodes=[...document.querySelectorAll(query)]
  for (const node of nodes){
    if(node.matches('input[type=hidden]')||node.closest('[inert]'))continue
    if(node.closest('details:not([open])')&&!node.closest('summary'))continue
    let el=node
    if(node.matches('input[type=radio],input[type=checkbox]')){
      const label=[...node.labels].find(l=>isRendered(l)&&l.getBoundingClientRect().width>1)
      if(label&&(node.getBoundingClientRect().width<24||!isRendered(node)))el=label
    }
    const r=el.getBoundingClientRect()
    if(!isRendered(el)||r.width<2&&r.height<2)continue
    summary.controls++
    const target=name(el)
    let clipped=obstruction(el,r)
    if(clipped>2)issues.push('Clipped control: '+target+' ('+clipped+'px)')
    if(r.width<24||r.height<24)review.push('Check target/spacing: '+target)
    if(el.scrollWidth>el.clientWidth+2&&['hidden','clip'].includes(getComputedStyle(el).overflowX))review.push('Check label: '+target)
  }
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
  const range=document.createRange()
  while(walker.nextNode()){
    const item=walker.currentNode
    if(!item.textContent.trim()||!(item.parentElement instanceof HTMLElement)||!isRendered(item.parentElement))continue
    if(item.parentElement.closest('details:not([open])')&&!item.parentElement.closest('summary'))continue
    range.selectNodeContents(item)
    const r=range.getBoundingClientRect()
    if(r.width>1&&r.height>1&&obstruction(item.parentElement,r,true)>3)review.push('Check clipped text: '+item.textContent.trim().slice(0,46))
  }
  if(document.getAnimations().some(a=>a.playState==='running'&&a.effect?.getTiming().iterations===Infinity))
    review.push('Continuous animation with reduced motion')
  return summary
}
async function main(){
 const [file,directory,...extra]=process.argv.slice(2)
 if(file==='--help'){console.log(usage);return}
 if(extra.length||!file||!/\.html?$/i.test(file)||!fs.statSync(file).isFile())throw Error(usage)
 const url=pathToFileURL(path.resolve(file))
 const {chromium}=load('playwright')
 let browser
 try{
   browser=await chromium.launch({args:['--mute-audio']})
   if(directory)fs.mkdirSync(directory,{recursive:false})
   const results=[]
   for(const width of [320,390,768,1440]){
     const context=await browser.newContext({viewport:{width,height:width<600?844:900},reducedMotion:'reduce',offline:true,serviceWorkers:'block'})
     const page=await context.newPage()
     const issues=new Set()
     page.setDefaultTimeout(10000)
     context.on('page',other=>{ if(other!==page)issues.add('Unexpected popup') })
     page.on('pageerror',e=>issues.add('Page error: '+e.message.slice(0,120)))
     await context.route('**/*',route=>{
       const request=route.request(),u=new URL(request.url())
       if(u.protocol==='file:'&&u.pathname===url.pathname&&request.isNavigationRequest())return route.continue()
       if(['data:','blob:'].includes(u.protocol))return route.continue()
       issues.add('External dependency blocked: '+(u.host||u.protocol)+' ('+request.resourceType()+')')
       return route.abort()
     })
     await page.goto(url.href,{waitUntil:'load'})
     await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))})
     const result=await page.evaluate(inspect)
     if(directory)await page.screenshot({path:path.join(directory,width+'.png'),animations:'disabled'})
     result.issues.push(...issues)
     results.push(result)
     await context.close()
   }
   console.log(JSON.stringify({browser:browser.version(),results},null,2))
   if(results.some(r=>r.issues.length))process.exitCode=1
 }finally{await browser?.close()}
}
main().catch(e=>{console.error(e.message);process.exitCode=2})
