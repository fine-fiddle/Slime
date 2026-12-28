const $ = s=>document.querySelector(s), search=$('#search'), hits=$('#hits'), nav=$('nav'), side=$('aside'), toggle=$('#toggle')
const openMenu=state=>{side.classList.toggle('open',state);toggle.setAttribute('aria-expanded',String(state))}
toggle.onclick=()=>{openMenu(!side.classList.contains('open'));if(side.classList.contains('open'))search.focus()}
const root=document.body.dataset.root
function render(){
 const q=search.value.trim().toLowerCase()
 hits.hidden=!q;nav.hidden=!!q;hits.replaceChildren()
 if(!q)return
 const match=[]
 for(const r of records){
  const title=r.title.toLowerCase(), priority=(title+' '+(r.aliases||'')).toLowerCase()
  const text=r.body.toLowerCase()
  let rank=title===q?0:priority.includes(q)?1:text.includes(q)?2:3
  if(rank===3&&!q.split(/\s+/).every(w=>(priority+' '+text).includes(w)))continue
  match.push({...r,rank})
 }
 const status=document.createElement('small')
 status.textContent=match.length===1?'1 result':match.length+' results'
 status.setAttribute('role','status')
 hits.append(status)
 for(const r of match.sort((a,b)=>a.rank-b.rank)){
  const a=document.createElement('a')
  a.href=root+r.path;a.textContent=r.title
  const span=document.createElement('span')
  if(r.title!==r.chapter){span.textContent=r.chapter;a.append(span)}
  hits.append(a)
 }
 if(!match.length)hits.append('Try a shorter name or ingredient.')
 side.scrollTop=0
}
search.oninput=render
search.onkeydown=e=>{if(e.key==='Enter')hits.querySelector('a')?.click()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){search.value='';render();openMenu(false);search.blur()}
 if(e.key==='/'&&!e.target.matches('input')){e.preventDefault();openMenu(true);search.focus()}
})
document.addEventListener('click',e=>{
 if(!side.contains(e.target)||e.target.closest('a'))openMenu(false)
 if(e.target.closest('aside a')){search.value='';render();side.scrollTop=0}
})

// Old links to the single-page edition still resolve under the project URL.
if (!root) {
  const visitBookmark = () => {
    const id = location.hash.slice(1)
    if (Object.hasOwn(bookmarks, id)) location.replace(bookmarks[id])
  }
  visitBookmark()
  window.addEventListener('hashchange', visitBookmark)
}

const printButton = $('#print')
if (printButton) {
  printButton.hidden = false
  printButton.onclick = () => window.print()
}

// Only carry the finder query back to the same site. Recipe URLs stay shareable.
if (root && document.referrer) {
  const from = new URL(document.referrer)
  const home = new URL('../', location.href)
  if (from.origin === home.origin && [home.pathname, home.pathname + 'index.html'].includes(from.pathname) && from.search) {
    for (const link of document.querySelectorAll('.back-link, #finder-link, .brand a:not(.mascot)')) {
      link.search = from.search
    }
    const back = $('.back-link')
    if (back) back.lastChild.textContent = ' Back to results'
  }
}
