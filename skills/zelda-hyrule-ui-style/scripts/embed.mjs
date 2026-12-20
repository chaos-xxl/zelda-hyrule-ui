#!/usr/bin/env node
// Node 18+. No package install or network. Only named, verified kit files are embedded.
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {resolve,basename,extname,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
const folder=dirname(fileURLToPath(import.meta.url))
const assets=resolve(folder,'../assets')
const manifest=JSON.parse(readFileSync(resolve(folder,'materials.json'),'utf8'))
const mime={'.ttf':'font/ttf','.svg':'image/svg+xml','.png':'image/png'}
const catalog=new Map()
for (const [rel,hash] of Object.entries(manifest.files)) {
  const name=basename(rel)
  if (!/^(fonts|svg|img)\/[A-Za-z0-9_-]+\.(svg|png|ttf)$/.test(rel)||catalog.has(name)) throw Error('Invalid manifest entry: '+rel)
  catalog.set(name,{rel,hash})
}
function get(name){
  const entry=catalog.get(name)
  if(!entry)throw Error('Unknown asset: '+name+'. Run --list. Use the original file name only.')
  const data=readFileSync(resolve(assets,entry.rel))
  if(createHash('sha256').update(data).digest('hex')!==entry.hash) throw Error('Changed or incomplete asset: '+entry.rel+'. Check source and version.')
  return data
}
// These are the exact double-quoted XML shapes of this hash-verified kit,
// not a general-purpose SVG parser or a sanitizer for user-supplied assets.
function inline(name,data,prefix){
  if(extname(name)!=='.svg')throw Error('Inline svg marker needs an SVG file: '+name)
  const raw=data.toString('utf8').trim()
  if(!raw.startsWith('<svg ')||/<(script|foreignObject)\b|\shref=|\son\w+=/i.test(raw))throw Error('Unexpected SVG format: '+name)
  const ids=new Map()
  const labeled=raw.replace(/(\s)id="([^"]+)"/g,(_,space,id)=>{
    if(ids.has(id))throw Error('Duplicate id in '+name)
    const key=prefix+ids.size
    ids.set(id,key)
    return space+'id="'+key+'"'
  })
  return labeled.replace(/url\(#([^)]+)\)/g,(_,id)=>{
    if(!ids.has(id))throw Error('Unknown SVG reference in '+name)
    return 'url(#'+ids.get(id)+')'
  })
}
const usage='node embed.mjs --list | --verify | template.html output.html'
try {
  const [key,to,...extra]=process.argv.slice(2)
  if(extra.length)throw Error(usage)
  if(key==='--list'&&!to) console.log([...catalog.keys()].sort().join('\n'))
  else if(key==='--verify'&&!to) {
    for (const name of catalog.keys()) get(name)
    console.log('Verified '+catalog.size+' kit files at '+manifest.commit)
  } else if(!to&&(!key||key==='--help'))console.log(usage)
  else {
    if(!key||!to||!/\.(?:htm|html)$/i.test(to)||key.startsWith('--'))throw Error(usage)
    const input=readFileSync(key,'utf8')
    const used=new Map()
    let instance=0,prefix='hyrulekit-'
    while(input.includes(prefix))prefix+='x'
    const packed=input.replace(/\{\{(asset|svg):([^{}]*?)\}\}/g,(_,kind,name)=>{
      if(!used.has(name))used.set(name,get(name))
      if(kind==='svg')return inline(name,used.get(name),prefix+(instance++)+'-')
      return 'data:'+mime[extname(name)]+';base64,'+used.get(name).toString('base64')
    })
    if(!used.size||/\{\{\s*(?:asset|svg)\b/i.test(packed))throw Error('Missing or malformed {{asset:filename.ext}} or {{svg:filename.svg}} marker')
    writeFileSync(to,packed,{flag:'wx'})
    console.log('Wrote '+to+' ('+Buffer.byteLength(packed)+' bytes). '+[...used.keys()].join(', '))
  }
}catch(err) {
  console.error(err.code==='EEXIST'?'The output already exists. Use a new path.':err.message)
  process.exitCode=1
}
