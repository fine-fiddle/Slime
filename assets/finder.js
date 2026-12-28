// Include the actual recipe behind each premade base in ingredient searches.
const baseRecipes = {
  'white glue slime':'Classic white slime',
  'clear glue slime':'Clear slime',
  'thick and glossy slime':'Thick and glossy slime',
  'fluffy slime':'Fluffy slime',
  'glitter slime':'Glitter slime'
}
const ingredientAliases = {
  'school glue':'PVA glue',
  'white school glue':'PVA glue, white glue',
  'clear school glue':'PVA glue, clear glue',
  'cornstarch':'corn starch, cornflour, corn flour',
  'wheat flour':'plain flour, all-purpose flour, all purpose flour, ready-to-eat flour',
  'table salt':'fine salt, sodium chloride',
  'vegetable oil':'cooking oil',
  'borax':'sodium tetraborate, sodium borate, slime activator',
  'borate contact lens solution':'contact solution, boric acid, sodium borate, saline, slime activator',
  'baking soda':'bicarbonate of soda, sodium bicarbonate',
  'shaving foam':'shaving cream',
  'soft air-dry clay':'modeling clay, air dry clay, foam clay',
  'vegetable glycerin':'glycerine, glycerol',
  'food coloring':'food colouring, dye',
  'instant snow':'polymer snow, sodium polyacrylate',
  'unflavored gelatin':'gelatine',
  'tapioca starch':'tapioca flour',
  'tiny foam beads':'microbeads',
  'whole flaxseeds':'flax seeds, linseed'
}
const normalize = value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const table = $('#recipe-table'), nameField = $('#name-filter'), ingredient = $('#ingredient-filter')
const options = $('#options'), chosen = $('#chosen'), browse = $('#browse'), reset = $('#reset-filters')
const pins = new Set()
const recipes = [...table.tBodies[0].rows].map(row=>{
  const name = row.querySelector('.recipe-name').textContent
  const buttons = [...row.querySelectorAll('.ingredients button')]
  const items = new Set(buttons.map(button=>button.textContent))
  return {row, name, names:normalize(name+' '+row.dataset.aliases), items, buttons}
})
for(const recipe of recipes){
  for(const item of recipe.items){
    if(!Object.hasOwn(baseRecipes,item))continue
    const base=recipes.find(r=>r.name===baseRecipes[item])
    for(const key of base.items)recipe.items.add(key)
  }
}
const vocabulary = [...new Set(recipes.flatMap(recipe=>[...recipe.items]))].sort()
const searchTerms = new Map(vocabulary.map(item=>[item,' '+normalize(item+' '+(ingredientAliases[item]||''))]))
const activeFilters = () => pins.size || nameField.value.trim() || ingredient.value.trim()
let activeOption = -1
function filterRecipes(returnToTop=true){
  // A shorter result set might otherwise leave the reader partway through a chapter.
  if(returnToTop && $('#recipes').getBoundingClientRect().top<0)$('#recipes').scrollIntoView()

  const name = normalize(nameField.value).split(' ').filter(word=>word!=='slime'&&word!=='slimes')
  const term = normalize(ingredient.value)
  const typed = item=>!term || searchTerms.get(item).includes(' '+term)
  const counts = new Map()
  let visible = 0, includesBase = false
  for(const recipe of recipes){
    const matches = name.every(word=>recipe.names.includes(word)) && [...pins].every(pin=>recipe.items.has(pin))
    recipe.row.hidden = !matches || ![...recipe.items].some(typed)
    if(matches){
      for(const item of recipe.items)counts.set(item,(counts.get(item)||0)+1)
    }
    if(recipe.row.hidden)continue
    visible++
    if(recipe.items.size>recipe.buttons.length)includesBase=true
    for(const button of recipe.buttons)button.setAttribute('aria-pressed',String(pins.has(button.textContent)))
  }
  $('#count').textContent = (activeFilters()?visible+' of ':'')+recipes.length+' recipes'
  $('#empty-recipes').hidden = visible>0
  reset.disabled = !activeFilters()
  if(returnToTop) saveFilters()
  $('#base-note').hidden = !includesBase || !(pins.size || term)
  // Count options against the other filters, so only valid combinations appear.
  const available = vocabulary.filter(item=>!pins.has(item)&&counts.has(item)&&typed(item))
  available.sort((a,b)=>Number(b.startsWith(term))-Number(a.startsWith(term)) || counts.get(b)-counts.get(a))
  options.replaceChildren()
  for(const [i,item] of available.entries()){
    const option = document.createElement('div')
    option.setAttribute('role','option')
    option.id='ingredient-'+i
    option.dataset.item=item
    option.textContent=item
    const number=document.createElement('span')
    number.textContent=counts.get(item)
    option.append(number)
    options.append(option)
  }
  showOptions(false)
}

function showOptions(open){
  open = open && options.childElementCount>0
  options.hidden=!open
  ingredient.setAttribute('aria-expanded',String(open))
  browse.setAttribute('aria-expanded',String(open))
  ingredient.removeAttribute('aria-activedescendant')
  if(activeOption>=0)options.children[activeOption]?.removeAttribute('aria-selected')
  activeOption=-1
  options.scrollTop=0
}
function toggleIngredient(item){
  if(pins.has(item))pins.delete(item)
  else pins.add(item)
  ingredient.value=''
  renderPins()
  filterRecipes()
  ingredient.focus({preventScroll:true})
}
function renderPins(){
  chosen.replaceChildren()
  for(const key of pins){
    const chip=document.createElement('button')
    chip.type='button'
    chip.setAttribute('aria-label','Remove '+key)
    chip.textContent=key
    const x=document.createElement('span')
    x.textContent='×'
    chip.append(x)
    chip.onclick=()=>toggleIngredient(key)
    chosen.append(chip)
  }
}
nameField.oninput=()=>filterRecipes()
ingredient.oninput=()=>{filterRecipes();showOptions(true)}
ingredient.onclick=()=>showOptions(true)
browse.onclick=()=>{ingredient.focus();showOptions(options.hidden)}
options.onmousedown=e=>e.preventDefault()
options.onclick=e=>{
  const option=e.target.closest('[role=option]')
  if(option)toggleIngredient(option.dataset.item)
}
document.addEventListener('click',e=>{if(!e.target.closest('.ingredient-picker'))showOptions(false)})
ingredient.onblur=()=>showOptions(false)
browse.onmousedown=e=>e.preventDefault()
ingredient.onkeydown=e=>{
  if(e.key==='Escape'&&!options.hidden){
    e.preventDefault();e.stopPropagation();showOptions(false)
  }else if(e.key==='Enter'&&!options.hidden){
    const option=options.children[activeOption] || [...options.children].find(el=>el.dataset.item===normalize(ingredient.value))
    if(option)toggleIngredient(option.dataset.item)
    else showOptions(false)
  }else if(['ArrowDown','ArrowUp'].includes(e.key)&&options.childElementCount){
    e.preventDefault()
    if(options.hidden)showOptions(true)
    const n=options.childElementCount
    if(activeOption>=0)options.children[activeOption].removeAttribute('aria-selected')
    activeOption=e.key==='ArrowDown'?(activeOption+1)%n:activeOption<=0?n-1:activeOption-1
    const option=options.children[activeOption]
    option.setAttribute('aria-selected','true')
    ingredient.setAttribute('aria-activedescendant',option.id)
    option.scrollIntoView({block:'nearest'})
  }
}
reset.onclick=$('#start-over').onclick=()=>{
  pins.clear()
  chosen.replaceChildren()
  nameField.value=ingredient.value=''
  filterRecipes()
  nameField.focus()
}
table.tBodies[0].onclick=e=>{
  const item=e.target.closest('button')
  if(item)toggleIngredient(item.textContent)
  else if(!e.target.closest('a')&&!window.getSelection().toString())e.target.closest('tr')?.querySelector('a').click()
}
const sortHeader = $('#sort-name').closest('th')
function sortRecipes(direction){
  const th=sortHeader
  th.setAttribute('aria-sort',direction===1?'ascending':'descending')
  const sorted=[...recipes].sort((a,b)=>direction*a.name.localeCompare(b.name))
  table.tBodies[0].append(...sorted.map(recipe=>recipe.row))
}
$('#sort-name').onclick=()=>{
  sortRecipes(sortHeader.getAttribute('aria-sort')==='ascending'?-1:1)
  saveFilters()
}

// Replace the current history entry so Back never steps through keystrokes.
function saveFilters(){
  if(location.protocol==='file:')return
  const url=new URL(location.href)
  const query=url.searchParams
  for(const key of ['name','ingredient','with','order'])query.delete(key)
  if(nameField.value)query.set('name',nameField.value)
  if(ingredient.value)query.set('ingredient',ingredient.value)
  for(const item of pins)query.append('with',item)
  const order=sortHeader.getAttribute('aria-sort')
  if(order!=='none')query.set('order',order)
  history.replaceState(null,'',url)
}

const query=new URLSearchParams(location.search)
nameField.value=query.get('name')||''
ingredient.value=query.get('ingredient')||''
for(const item of query.getAll('with'))if(vocabulary.includes(item))pins.add(item)
if(query.get('order')==='ascending')sortRecipes(1)
if(query.get('order')==='descending')sortRecipes(-1)
renderPins()
filterRecipes(false)
