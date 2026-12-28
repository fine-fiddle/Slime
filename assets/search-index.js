const records = [
  {
    "title": "Classic white slime",
    "chapter": "Recipe",
    "aliases": "PVA slime, classic slime, Gak, flubber, borax slime, glue slime",
    "body": "white school glue, borax, water Stretchy, smooth and opaque",
    "path": "recipes/classic-white-slime.html"
  },
  {
    "title": "Butter slime",
    "chapter": "Recipe",
    "aliases": "frosting slime",
    "body": "white glue slime, soft air-dry clay Spreads in smooth ridges",
    "path": "recipes/butter-slime.html"
  },
  {
    "title": "Oobleck",
    "chapter": "Recipe",
    "aliases": "goop, magic mud, cornflour slime, cornstarch slime",
    "body": "cornstarch, water Firm on impact, runny at rest",
    "path": "recipes/oobleck.html"
  },
  {
    "title": "Cloud slime",
    "chapter": "Recipe",
    "aliases": "drizzle slime",
    "body": "white glue slime, instant snow, water Fluffy, slow falling strands",
    "path": "recipes/cloud-slime.html"
  },
  {
    "title": "Fluffy slime",
    "chapter": "Recipe",
    "aliases": "shaving foam slime, shaving cream slime",
    "body": "white school glue, water, baking soda, shaving foam, borate contact lens solution Airy, springy peaks",
    "path": "recipes/fluffy-slime.html"
  },
  {
    "title": "Clear slime",
    "chapter": "Recipe",
    "aliases": "crystal slime, glass slime, clear PVA slime",
    "body": "clear school glue, borax, water Glossy, transparent stretch",
    "path": "recipes/clear-slime.html"
  },
  {
    "title": "Bingsu slime",
    "chapter": "Recipe",
    "aliases": "",
    "body": "clear glue slime, bingsu beads Papery crackle",
    "path": "recipes/bingsu-slime.html"
  },
  {
    "title": "Galaxy slime",
    "chapter": "Recipe",
    "aliases": "space slime",
    "body": "clear glue slime, food coloring, glitter slime Swirls of sparkling color",
    "path": "recipes/galaxy-slime.html"
  },
  {
    "title": "Salt dough",
    "chapter": "Recipe",
    "aliases": "classic salt dough, saltdough, salto, play dough, playdough, flour clay, salt dough fossils, salt dough ornaments",
    "body": "wheat flour, table salt, water Firm, holds a detailed imprint",
    "path": "recipes/salt-dough.html"
  },
  {
    "title": "Agar fluid gel",
    "chapter": "Recipe",
    "aliases": "blended agar, spreadable agar",
    "body": "agar powder, water Smooth, holds a swirled ridge",
    "path": "recipes/agar-fluid-gel.html"
  },
  {
    "title": "Agar jelly",
    "chapter": "Recipe",
    "aliases": "agar agar, crush jelly",
    "body": "agar powder, water Brittle gel that breaks apart",
    "path": "recipes/agar-jelly.html"
  },
  {
    "title": "Alginate worms and blobs",
    "chapter": "Recipe",
    "aliases": "alginate slime, spherification, popping boba",
    "body": "sodium alginate, calcium chloride, water Firm skin, liquid center",
    "path": "recipes/alginate-worms-and-blobs.html"
  },
  {
    "title": "Arrowroot oobleck",
    "chapter": "Recipe",
    "aliases": "arrowroot starch slime, arrowroot flour oobleck",
    "body": "arrowroot starch, water Drips in soft clumps",
    "path": "recipes/arrowroot-oobleck.html"
  },
  {
    "title": "Avalanche slime",
    "chapter": "Recipe",
    "aliases": "layered slime",
    "body": "clear glue slime, white glue slime, food coloring Slow, cascading layers",
    "path": "recipes/avalanche-slime.html"
  },
  {
    "title": "Basil seed slime",
    "chapter": "Recipe",
    "aliases": "sabja slime, sweet basil slime",
    "body": "sweet basil seeds, cornstarch, water Pulls into speckled sheets",
    "path": "recipes/basil-seed-slime.html"
  },
  {
    "title": "Block bead slime",
    "chapter": "Recipe",
    "aliases": "mini block slime",
    "body": "white glue slime, plastic block beads Angular, firm crunch",
    "path": "recipes/block-bead-slime.html"
  },
  {
    "title": "Bubble pop slime",
    "chapter": "Recipe",
    "aliases": "popping slime, clicky slime, noise putty",
    "body": "thick and glossy slime Air pockets pop when pressed",
    "path": "recipes/bubble-pop-slime.html"
  },
  {
    "title": "Butter × snow fizz",
    "chapter": "Recipe",
    "aliases": "butter snowfizz",
    "body": "white glue slime, soft air-dry clay, plastic snow flakes Creamy with a muted crackle",
    "path": "recipes/butter-snow-fizz.html"
  },
  {
    "title": "Chia seed gel",
    "chapter": "Recipe",
    "aliases": "soaked chia, chia mucilage",
    "body": "chia seeds, water Slippery with tiny seed centers",
    "path": "recipes/chia-seed-gel.html"
  },
  {
    "title": "Chia seed slime",
    "chapter": "Recipe",
    "aliases": "chia starch slime",
    "body": "chia seeds, cornstarch, water Speckled, slow-flowing folds",
    "path": "recipes/chia-seed-slime.html"
  },
  {
    "title": "Clay-free butter slime",
    "chapter": "Recipe",
    "aliases": "cornstarch butter slime",
    "body": "white glue slime, cornstarch Matte, thick spread",
    "path": "recipes/clay-free-butter-slime.html"
  },
  {
    "title": "Clean mud",
    "chapter": "Recipe",
    "aliases": "ghost mud, toilet paper slime, soap pulp",
    "body": "toilet paper, bar soap, water Soft, moldable paper pulp",
    "path": "recipes/clean-mud.html"
  },
  {
    "title": "Clear contact solution slime",
    "chapter": "Recipe",
    "aliases": "crystal clear slime, clear saline slime",
    "body": "clear school glue, baking soda, borate contact lens solution, water Clear, stretchy film",
    "path": "recipes/clear-contact-solution-slime.html"
  },
  {
    "title": "Cloud cream slime",
    "chapter": "Recipe",
    "aliases": "cloud crème, cloud creme, snow butter",
    "body": "white glue slime, instant snow, water, soft air-dry clay Soft, creamy swirls",
    "path": "recipes/cloud-cream-slime.html"
  },
  {
    "title": "Cloud dough slime",
    "chapter": "Recipe",
    "aliases": "",
    "body": "white glue slime, instant snow, water, soft air-dry clay Dense, holds a scoop",
    "path": "recipes/cloud-dough-slime.html"
  },
  {
    "title": "Cloud over clear",
    "chapter": "Recipe",
    "aliases": "nebula slime",
    "body": "clear glue slime, white glue slime, instant snow, water Light, softly grainy layers",
    "path": "recipes/cloud-over-clear.html"
  },
  {
    "title": "Condensed milk slime",
    "chapter": "Recipe",
    "aliases": "milk slime",
    "body": "sweetened condensed milk, cornstarch, sugar Thick, sticky ribbons",
    "path": "recipes/condensed-milk-slime.html"
  },
  {
    "title": "Conditioner dough",
    "chapter": "Recipe",
    "aliases": "conditioner cloud dough, conditioner slime",
    "body": "hair conditioner, cornstarch Soft, smooth and moldable",
    "path": "recipes/conditioner-dough.html"
  },
  {
    "title": "Contact solution slime",
    "chapter": "Recipe",
    "aliases": "contact lens slime, saline slime",
    "body": "white school glue, baking soda, borate contact lens solution, water Soft, stretchy sheets",
    "path": "recipes/contact-solution-slime.html"
  },
  {
    "title": "Cooked play dough",
    "chapter": "Recipe",
    "aliases": "cooked salt dough, saltdough, salto, stovetop playdough, cream of tartar dough",
    "body": "wheat flour, table salt, cream of tartar, vegetable oil, water Smooth and springy, rolls into ropes",
    "path": "recipes/cooked-play-dough.html"
  },
  {
    "title": "Cooked starch goo",
    "chapter": "Recipe",
    "aliases": "cornstarch paste, cooked cornflour slime",
    "body": "cornstarch, water Glossy paste that holds a trail",
    "path": "recipes/cooked-starch-goo.html"
  },
  {
    "title": "Cornstarch glue dough",
    "chapter": "Recipe",
    "aliases": "cornstarch and glue slime, glue putty",
    "body": "school glue, cornstarch Moldable, short pull",
    "path": "recipes/cornstarch-glue-dough.html"
  },
  {
    "title": "Cornstarch salt clay",
    "chapter": "Recipe",
    "aliases": "cornstarch salt dough, cornflour salt dough, saltdough, salto, play dough, playdough, salt ceramic, flourless salt dough",
    "body": "cornstarch, table salt, water Thick cooked clay, dries firm",
    "path": "recipes/cornstarch-salt-clay.html"
  },
  {
    "title": "DIY clay slime",
    "chapter": "Recipe",
    "aliases": "clay kit",
    "body": "white glue slime, soft air-dry clay Squishable, softens as mixed",
    "path": "recipes/diy-clay-slime.html"
  },
  {
    "title": "DIY topping kit",
    "chapter": "Recipe",
    "aliases": "slime drizzle kit",
    "body": "white glue slime, clear glue slime Smooth, layered ribbons",
    "path": "recipes/diy-topping-kit.html"
  },
  {
    "title": "Fimo crunch",
    "chapter": "Recipe",
    "aliases": "clay slice slime",
    "body": "clear glue slime, finished polymer clay slices Flat, sliding crunch",
    "path": "recipes/fimo-crunch.html"
  },
  {
    "title": "Fishbowl slime",
    "chapter": "Recipe",
    "aliases": "fishbowl bead slime",
    "body": "clear glue slime, flat plastic beads Smooth, sliding clicks",
    "path": "recipes/fishbowl-slime.html"
  },
  {
    "title": "Fizzing oobleck",
    "chapter": "Recipe",
    "aliases": "fizzing slime, volcano experiment",
    "body": "cornstarch, water, baking soda, vinegar Thick puddle with tiny bubbles",
    "path": "recipes/fizzing-oobleck.html"
  },
  {
    "title": "Flaxseed slime",
    "chapter": "Recipe",
    "aliases": "flax seed slime, linseed slime",
    "body": "whole flaxseeds, xanthan gum, cornstarch, water Slippery seeds in a slow pull",
    "path": "recipes/flaxseed-slime.html"
  },
  {
    "title": "Floam",
    "chapter": "Recipe",
    "aliases": "foam bead slime",
    "body": "white glue slime, foam beads Bumpy, soft crackle",
    "path": "recipes/floam.html"
  },
  {
    "title": "Fluorescent oobleck",
    "chapter": "Recipe",
    "aliases": "black light slime, glowing oobleck",
    "body": "cornstarch, tonic water Firms on impact, glows under UV",
    "path": "recipes/fluorescent-oobleck.html"
  },
  {
    "title": "Frogspawn slime",
    "chapter": "Recipe",
    "aliases": "boba bead slime",
    "body": "clear glue slime, large round acrylic beads Chunky, distinct clacks",
    "path": "recipes/frogspawn-slime.html"
  },
  {
    "title": "Fruit chew slime",
    "chapter": "Recipe",
    "aliases": "Starburst slime, fruit candy putty",
    "body": "fruit chews, vegetable oil, powdered sugar Firm putty that pulls in bands",
    "path": "recipes/fruit-chew-slime.html"
  },
  {
    "title": "Gelatin slime",
    "chapter": "Recipe",
    "aliases": "fake snot, gelatine slime",
    "body": "unflavored gelatin, light corn syrup, water Sticky, springy threads",
    "path": "recipes/gelatin-slime.html"
  },
  {
    "title": "Glimmer slime",
    "chapter": "Recipe",
    "aliases": "glimmer bead slime",
    "body": "clear glue slime, sparkling plastic beads Sparkly, fine crunch",
    "path": "recipes/glimmer-slime.html"
  },
  {
    "title": "Glitter slime",
    "chapter": "Recipe",
    "aliases": "sparkle slime",
    "body": "glitter glue, baking soda, borate contact lens solution Sparkles in a stretchy gel",
    "path": "recipes/glitter-slime.html"
  },
  {
    "title": "Glow-in-the-dark slime",
    "chapter": "Recipe",
    "aliases": "glow slime, phosphorescent slime",
    "body": "glow glue, baking soda, borate contact lens solution Stretchy with a fading glow",
    "path": "recipes/glow-in-the-dark-slime.html"
  },
  {
    "title": "Glycerin glue dough",
    "chapter": "Recipe",
    "aliases": "glycerine starch dough",
    "body": "school glue, vegetable glycerin, cornstarch Soft, flexible dough",
    "path": "recipes/glycerin-glue-dough.html"
  },
  {
    "title": "Guar gum slime",
    "chapter": "Recipe",
    "aliases": "hydrated guar, guar goo",
    "body": "guar gum, water Smooth, slippery pour",
    "path": "recipes/guar-gum-slime.html"
  },
  {
    "title": "Gummy candy slime",
    "chapter": "Recipe",
    "aliases": "gummy bear slime, gummy putty",
    "body": "gelatin gummy bears, cornstarch, powdered sugar Dense, sticky pull",
    "path": "recipes/gummy-candy-slime.html"
  },
  {
    "title": "Heat-sensitive slime",
    "chapter": "Recipe",
    "aliases": "thermochromic slime, mood slime, color changing slime",
    "body": "thermochromic glue, slime activator Changes color with warmth",
    "path": "recipes/heat-sensitive-slime.html"
  },
  {
    "title": "Iceberg slime",
    "chapter": "Recipe",
    "aliases": "crust slime",
    "body": "clear glue slime, fluffy slime Crackly skin over soft slime",
    "path": "recipes/iceberg-slime.html"
  },
  {
    "title": "Icee slime",
    "chapter": "Recipe",
    "aliases": "sorbet slime",
    "body": "clear glue slime, instant snow, water Soft slush with a fine sizzle",
    "path": "recipes/icee-slime.html"
  },
  {
    "title": "Iota carrageenan gel",
    "chapter": "Recipe",
    "aliases": "iota milk jelly",
    "body": "iota carrageenan, dairy milk Springy, bendable gel",
    "path": "recipes/iota-carrageenan-gel.html"
  },
  {
    "title": "Jelly cube slime",
    "chapter": "Recipe",
    "aliases": "sponge cube slime",
    "body": "clear glue slime, soft foam cubes Squishy, crushable pockets",
    "path": "recipes/jelly-cube-slime.html"
  },
  {
    "title": "Jelly slime",
    "chapter": "Recipe",
    "aliases": "",
    "body": "clear glue slime, instant snow, water Grainy, gummy bounce",
    "path": "recipes/jelly-slime.html"
  },
  {
    "title": "Jelly × bingsu",
    "chapter": "Recipe",
    "aliases": "jelly bingsu slime",
    "body": "clear glue slime, instant snow, water, bingsu beads Gummy with a papery crunch",
    "path": "recipes/jelly-bingsu.html"
  },
  {
    "title": "Jiggly slime",
    "chapter": "Recipe",
    "aliases": "",
    "body": "white glue slime, water Soft, springy wobble",
    "path": "recipes/jiggly-slime.html"
  },
  {
    "title": "Kappa carrageenan gel",
    "chapter": "Recipe",
    "aliases": "kappa milk jelly",
    "body": "kappa carrageenan, dairy milk Firm gel with a brittle break",
    "path": "recipes/kappa-carrageenan-gel.html"
  },
  {
    "title": "Lambda carrageenan slime",
    "chapter": "Recipe",
    "aliases": "lambda thickened milk",
    "body": "lambda carrageenan, dairy milk Thick but still pourable",
    "path": "recipes/lambda-carrageenan-slime.html"
  },
  {
    "title": "Lotion dough",
    "chapter": "Recipe",
    "aliases": "lotion cloud dough, lotion slime",
    "body": "body lotion, cornstarch Creamy, holds a thumbprint",
    "path": "recipes/lotion-dough.html"
  },
  {
    "title": "Marbled slime",
    "chapter": "Recipe",
    "aliases": "two-tone slime",
    "body": "white glue slime, food coloring Streaks of contrasting color",
    "path": "recipes/marbled-slime.html"
  },
  {
    "title": "Marshmallow creme slime",
    "chapter": "Recipe",
    "aliases": "marshmallow fluff slime, marshmallow cream slime",
    "body": "marshmallow creme, powdered sugar Soft, stretchy ribbons",
    "path": "recipes/marshmallow-creme-slime.html"
  },
  {
    "title": "Marshmallow slime",
    "chapter": "Recipe",
    "aliases": "marshmallow putty",
    "body": "marshmallows, vegetable oil, cornstarch Fluffy putty that firms up",
    "path": "recipes/marshmallow-slime.html"
  },
  {
    "title": "Metallic slime",
    "chapter": "Recipe",
    "aliases": "silver slime, gold slime",
    "body": "metallic glue, clear school glue, slime activator Shiny, rippling folds",
    "path": "recipes/metallic-slime.html"
  },
  {
    "title": "Methylcellulose movie slime",
    "chapter": "Recipe",
    "aliases": "methyl cellulose, E461, prop goo, special effects slime",
    "body": "methylcellulose, water Slick, translucent drips",
    "path": "recipes/methylcellulose-movie-slime.html"
  },
  {
    "title": "Microfloam",
    "chapter": "Recipe",
    "aliases": "micro floam",
    "body": "clear glue slime, tiny foam beads Fine, even bumps",
    "path": "recipes/microfloam.html"
  },
  {
    "title": "Microfloam swirl",
    "chapter": "Recipe",
    "aliases": "duo slime, swirl slime",
    "body": "white glue slime, tiny foam beads Smooth stripes, fine bumps",
    "path": "recipes/microfloam-swirl.html"
  },
  {
    "title": "No-cook play dough",
    "chapter": "Recipe",
    "aliases": "soft salt dough, saltdough, salto, cold play dough, no cook playdough, oil dough",
    "body": "wheat flour, table salt, vegetable oil, water Soft, easy to pinch and roll",
    "path": "recipes/no-cook-play-dough.html"
  },
  {
    "title": "Pearl slime",
    "chapter": "Recipe",
    "aliases": "pearlescent slime",
    "body": "pearlescent glue, slime activator Soft, shifting shimmer",
    "path": "recipes/pearl-slime.html"
  },
  {
    "title": "Potato starch oobleck",
    "chapter": "Recipe",
    "aliases": "potato oobleck",
    "body": "potato starch, water Firms up, then slips like silk",
    "path": "recipes/potato-starch-oobleck.html"
  },
  {
    "title": "Psyllium slime",
    "chapter": "Recipe",
    "aliases": "fiber slime, fibre slime, Metamucil slime",
    "body": "psyllium husk powder, water Translucent and jiggly",
    "path": "recipes/psyllium-slime.html"
  },
  {
    "title": "Pudding putty",
    "chapter": "Recipe",
    "aliases": "pudding slime, pudding dough",
    "body": "instant pudding mix, cornstarch, water Soft dough that holds a print",
    "path": "recipes/pudding-putty.html"
  },
  {
    "title": "Rainbow slime",
    "chapter": "Recipe",
    "aliases": "unicorn slime",
    "body": "white glue slime, food coloring Bright, striped ribbons",
    "path": "recipes/rainbow-slime.html"
  },
  {
    "title": "Rice flour play dough",
    "chapter": "Recipe",
    "aliases": "rice flour salt dough, saltdough, salto, rice playdough, wheat free play dough",
    "body": "rice flour, table salt, cream of tartar, vegetable oil, water Soft, less stretchy than wheat dough",
    "path": "recipes/rice-flour-play-dough.html"
  },
  {
    "title": "Salt dough with cornstarch",
    "chapter": "Recipe",
    "aliases": "flour and cornstarch salt dough, saltdough, salto, play dough, playdough, cornflour salt dough, air dry clay",
    "body": "wheat flour, table salt, cornstarch, rice flour, water, vegetable oil Fine detail for thin shapes",
    "path": "recipes/salt-dough-with-cornstarch.html"
  },
  {
    "title": "Sand slime",
    "chapter": "Recipe",
    "aliases": "",
    "body": "school glue, damp play sand, slime activator Gritty with an even drag",
    "path": "recipes/sand-slime.html"
  },
  {
    "title": "Seedless starch putty",
    "chapter": "Recipe",
    "aliases": "xanthan putty, seedless slime",
    "body": "xanthan gum, cornstarch, water Kneadable, slowly slumps",
    "path": "recipes/seedless-starch-putty.html"
  },
  {
    "title": "Shampoo and salt",
    "chapter": "Recipe",
    "aliases": "salt slime, shampoo slime",
    "body": "shampoo, table salt Can thicken or turn runny",
    "path": "recipes/shampoo-and-salt.html"
  },
  {
    "title": "Shampoo slime dough",
    "chapter": "Recipe",
    "aliases": "shampoo and cornstarch slime",
    "body": "shampoo, cornstarch, water Glossy dough that slowly flows",
    "path": "recipes/shampoo-slime-dough.html"
  },
  {
    "title": "Slay slime",
    "chapter": "Recipe",
    "aliases": "slight clay slime",
    "body": "white glue slime, soft air-dry clay Satiny, long bubbly stretches",
    "path": "recipes/slay-slime.html"
  },
  {
    "title": "Slushee slime",
    "chapter": "Recipe",
    "aliases": "slush bead slime",
    "body": "clear glue slime, slushee beads Small, firm bumps",
    "path": "recipes/slushee-slime.html"
  },
  {
    "title": "Snow fizz slime",
    "chapter": "Recipe",
    "aliases": "snowfizz slime",
    "body": "white glue slime, plastic snow flakes Coarse crunch, tiny pops",
    "path": "recipes/snow-fizz-slime.html"
  },
  {
    "title": "Soap flake slime",
    "chapter": "Recipe",
    "aliases": "bar soap slime, soap shavings slime",
    "body": "bar soap, water Slippery ropes or soft gel",
    "path": "recipes/soap-flake-slime.html"
  },
  {
    "title": "Soap jelly",
    "chapter": "Recipe",
    "aliases": "jelly soap, body wash jelly",
    "body": "unflavored gelatin, body wash, vegetable glycerin, water Wobbles and tears when pulled",
    "path": "recipes/soap-jelly.html"
  },
  {
    "title": "Sugar bead slime",
    "chapter": "Recipe",
    "aliases": "nonpareil slime",
    "body": "clear glue slime, tiny round plastic beads Fine, sandy crust",
    "path": "recipes/sugar-bead-slime.html"
  },
  {
    "title": "Sun slime",
    "chapter": "Recipe",
    "aliases": "photochromic slime, UV slime, color changing slime",
    "body": "photochromic glue, slime activator Changes color in sunlight",
    "path": "recipes/sun-slime.html"
  },
  {
    "title": "Taffy slime",
    "chapter": "Recipe",
    "aliases": "saltwater taffy slime",
    "body": "saltwater taffy, powdered sugar Soft, stretchy candy folds",
    "path": "recipes/taffy-slime.html"
  },
  {
    "title": "Tapioca oobleck",
    "chapter": "Recipe",
    "aliases": "tapioca starch slime, tapioca flour oobleck",
    "body": "tapioca starch, water Crumbly under pressure",
    "path": "recipes/tapioca-oobleck.html"
  },
  {
    "title": "Thick and glossy slime",
    "chapter": "Recipe",
    "aliases": "T&G, TNG, thickie, thicky slime",
    "body": "white school glue, bottled slime activator Dense, shiny, slow to slump",
    "path": "recipes/thick-and-glossy-slime.html"
  },
  {
    "title": "Two-ingredient glue slime",
    "chapter": "Recipe",
    "aliases": "activator slime, Magical Liquid slime",
    "body": "school glue, bottled slime activator Smooth, cohesive stretch",
    "path": "recipes/two-ingredient-glue-slime.html"
  },
  {
    "title": "Water slime",
    "chapter": "Recipe",
    "aliases": "",
    "body": "clear glue slime, water Loose, rippling puddle",
    "path": "recipes/water-slime.html"
  },
  {
    "title": "Whipped soap flakes",
    "chapter": "Recipe",
    "aliases": "bar soap foam",
    "body": "bar soap, water Frothy and light",
    "path": "recipes/whipped-soap-flakes.html"
  },
  {
    "title": "Whipped soap foam",
    "chapter": "Recipe",
    "aliases": "bubble foam, hand soap foam",
    "body": "foaming hand soap, water Airy peaks of tiny bubbles",
    "path": "recipes/whipped-soap-foam.html"
  },
  {
    "title": "Xanthan and locust bean gel",
    "chapter": "Recipe",
    "aliases": "elastic gum blend, carob bean gum gel",
    "body": "xanthan gum, locust bean gum, water Elastic, springy sheet",
    "path": "recipes/xanthan-and-locust-bean-gel.html"
  },
  {
    "title": "Xanthan gum slime",
    "chapter": "Recipe",
    "aliases": "xanthan goo, xanthan gel",
    "body": "xanthan gum, water Stringy drips, easy to stir",
    "path": "recipes/xanthan-gum-slime.html"
  },
  {
    "title": "The slime encyclopedia",
    "chapter": "About this guide",
    "body": "Pull glue slime slowly and you can stretch it into a window. Tap oobleck and a puddle feels solid. Leave a ball of Silly Putty on a tray and come back to a pancake. This is a field guide to what gives each material its feel, how people make it and what to try when a batch behaves differently than expected. Three starting points · Make oobleck with cornstarch and water · Make classic glue and borax slime · See how Silly Putty was made Before mixing , read safety, cleanup and first aid . Homemade slime is for play, including batches made with food. Supervise children and skip loose slime for anyone likely to swallow it. For children's homemade crafts, Health Canada recommends avoiding borax, boric acid and contact lens solution. Try starch or xanthan . Borate recipes here are for adults or equipped classrooms. Industrial examples are historical references.",
    "path": "guide/about.html#the-slime-encyclopedia",
    "legacy": "README--the-slime-encyclopedia"
  },
  {
    "title": "Find a chapter",
    "chapter": "About this guide",
    "body": "If you want to… Open Mix a stretchy base, identify an activator or fix a rubbery batch Glue slime and activators Tell butter from slay, make cloud drizzle or choose a crunch Field guide to slime textures Use flour, salt, starch, seeds, fiber, gelatin or candy Oobleck and kitchen slimes Make a liquid with a skin, a springy jelly or a self-siphoning stream Gums, gels and movie goo Investigate shampoo recipes, soft dough, foam and clean mud Soap slimes and soft doughs Layer colors, trap bubbles or explore glow and magnets Color, light, sound and motion Follow a toy from a patent or mixing tank to the shelf Commercial slimes and bouncing putties Look up an ingredient or measure stretch and spread How slime behaves Check a hazard, store a batch or deal with a splash Safety and first aid",
    "path": "guide/about.html#find-a-chapter",
    "legacy": "README--find-a-chapter"
  },
  {
    "title": "Choose by ingredients",
    "chapter": "About this guide",
    "body": "You have Try this first What to expect Table salt and flour or cornstarch Salt dough and play dough Soft coils to reshape or firm clay for impressions Cornstarch and water Cold oobleck or cooked goo A puddle that resists a tap or a smooth paste that holds a trail Washable school glue and a compatible activator Pick one activation method A gel that lifts together and stretches into a film School glue and dry cornstarch Glue dough Short, moldable putty without an added borate activator Chia, basil or flaxseed Seed gels Speckled, slippery ribbons Xanthan gum and starch Seedless starch putty A soft, cohesive heap Guar gum Hydrated and cross-linked guar Pourable ooze or the chemistry of the original Mattel toy Sodium alginate and calcium chloride Alginate worms A skin around a liquid core Finished slime Clay , instant snow or beads A spread, a drizzle or a crackle Reading a slime name. A clear galaxy bingsu has a transparent base , a swirled color effect and hollow plastic pieces . Each changes a different property. Makers combine these features freely, so the guide groups related names and gives ways to identify them by feel. Names and product formulas vary between shops. Reading a recipe. Unless otherwise specified, use level US measures. One cup is about 240 mL, a tablespoon (tbsp) 15 mL and a teaspoon (tsp) 5 mL. Fluid ounces measure volume. Grams measure mass. Check whether amounts refer to liquid glue, finished slime, dry powder or hydrated material. Follow the recipe's endpoint before adding more. Fix a batch · Sticky, runny, stringy or stiff · Snow residue, clay tears or bead fallout · Oobleck that splashes or crumbles · Storage and disposal",
    "path": "guide/about.html#choose-by-ingredients",
    "legacy": "README--choose-by-ingredients"
  },
  {
    "title": "Slime name index",
    "chapter": "About this guide",
    "body": "Initial Names and related materials A Agar fluid gel · Agar jelly · Alginate worms and blobs · Arrowroot oobleck · Avalanche slime B Basil seed slime · Bingsu slime · Block bead slime · Boba beads · Boba gel · Bubble pop slime · Butter slime · Butter × snow fizz C Candy · Carrageenan · Chew · Chia seed gel · Chia seed slime · Classic white slime · Clay-free butter slime · Clean mud · Clear contact solution slime · Clear slime · Cloud cream slime · Cloud dough slime · Cloud over clear · Cloud slime · Coated · Color-changing · Condensed milk slime · Conditioner dough · Contact solution slime · Cooked play dough · Cooked starch goo · Cornstarch glue dough · Cornstarch salt clay · Crunchy · Crystal slime D DIY clay slime · DIY topping kit · Duos E Ecto-Plazm · “Edible” slime F Factory-made wet slime · Fake snot · Fiber · Fimo crunch · Fishbowl slime · Fizzing oobleck · Flaxseed slime · Floam · Flubber · Fluffy slime · Fluorescent oobleck · Frogspawn slime · Frosting · Fruit chew slime G Gak · Galaxy slime · Gelatin slime · Glass · Glimmer slime · Glitter slime · Glow-in-the-dark slime · Glycerin glue dough · Goop · Gravel · Guar gum slime · Gummy bears · Gummy candy slime · Gunge H Heat-sensitive slime · Hybrids I Iceberg slime · Icee slime · Instant Glop · Instant snow · Iota carrageenan gel J Jelly cube slime · Jelly slime · Jelly × bingsu · Jiggly slime K Kappa carrageenan gel · Kinetic Sand L Lambda carrageenan slime · Lava rock · Liquid Glass · Liquid starch · Locust bean gum · Lotion dough M Magnetic · Marbled slime · Marshmallow creme slime · Marshmallow slime · Mattel Slime · Metallic slime · Methylcellulose movie slime · Microfloam · Microfloam swirl · Mood N Nebula · Nickelodeon green slime · No-cook play dough · Noise putty · Nonpareil O Oobleck · Ooz Ball P Pearl slime · Photochromic · Play dough · Polyox · Popping · Potato starch oobleck · Psyllium slime · Pudding putty · Pumice · PVA R Rainbow slime · Retromutagen Ooze · Rice flour play dough S Salt dough · Salt dough with cornstarch · Sand slime · Scented · Seedless starch putty · Self-siphoning gel · Shampoo and salt · Shampoo slime dough · Shaving foam · Silica crunch · Silly Putty · Slay slime · Slushee slime · Snow butter · Snow fizz slime · Soap flake slime · Soap jelly · Soluble film · Sorbet · Sugar bead slime · Sun slime · Super Stuff T Taffy slime · Tapioca oobleck · Television slime · Thermochromic · Thick and glossy slime · Thinking Putty · Two-ingredient glue slime U Unicorn · UV V Volcano W Water slime · Whipped soap flakes · Whipped soap foam X Xanthan and locust bean gel · Xanthan gum slime",
    "path": "guide/about.html#slime-name-index",
    "legacy": "README--slime-name-index"
  },
  {
    "title": "About the reference",
    "chapter": "About this guide",
    "body": "This collection covers materials people pour, stretch, squish, spread or bounce for play, including some close relatives of slime. New shop names and hybrids appear constantly. A new color, scent or theme usually belongs under an existing base. Sources appear beside the claims they support. Museum histories and patents document particular toys and processes. Chemistry references explain the materials. Maker recipes and shop listings document methods and names. A patent example or homemade imitation doesn't disclose a current proprietary formula. The recipes and suggested comparisons haven't been independently bench-tested for this guide. To add an entry, describe how it feels, identify its base and ingredients, give a method with quantities or document why it's specialist-only, and include an observable endpoint, safety notes and a source. Add aliases to the index .",
    "path": "guide/about.html#about-the-reference",
    "legacy": "README--about-the-reference"
  },
  {
    "title": "Choosing, handling and storing slime",
    "chapter": "Safety & first aid",
    "body": "Slime encyclopedia · First aid · Cleanup",
    "path": "guide/safety.html#choosing-handling-and-storing-slime",
    "legacy": "safety--choosing-handling-and-storing-slime"
  },
  {
    "title": "Choose for the player",
    "chapter": "Safety & first aid",
    "body": "Likely to chew, swallow or put hands in the mouth? Skip loose slime, even recipes described as edible or taste-safe. Try watching an adult pour oobleck instead. Sticky, stretchy food can choke, too. Making something for children at home? Health Canada advises using recipes without borax, boric acid or contact lens solution. Try plain cornstarch and water or xanthan goo with close supervision. For a purchased toy, respect its age grading, warnings and directions. Sensitive skin, eczema or cuts? Avoid direct contact. Swirl a sample in a closed transparent tub, or manipulate a sealed, double-bagged sample with an adult supervising. Keep plastic bags away from small children. Check for food allergies and avoid fragrances, dyes and preservatives that bother the player. Children or pets nearby? Keep powders, solutions, finished batches and scraps out of reach. Small charms, hard toppings, foam beads and rubbery gel pieces are choking hazards. Skip water beads entirely. They can expand inside the body and block the intestine. Keep strong magnets out of play.",
    "path": "guide/safety.html#choose-for-the-player",
    "legacy": "safety--choose-for-the-player"
  },
  {
    "title": "Salt dough safety",
    "chapter": "Safety & first aid",
    "body": "Keep salt dough and play dough away from mouths. Too much salt can cause poisoning . Skip these recipes for anyone likely to taste the dough. Keep finished ornaments, scraps and trash out of pets’ reach. Drying leaves the salt behind. For uncooked crafts, choose commercially treated flour explicitly labeled ready to eat. The FDA warns against using raw flour for play or trying to make it safe by heating it at home . For cooked dough, an adult prepares the batch and lets it cool completely before play. Never dust a play surface with raw flour. If someone swallows salty dough, contact a poison center promptly. If a pet eats dough or an ornament, call a veterinarian immediately .",
    "path": "guide/safety.html#salt-dough-safety",
    "legacy": "safety--salt-dough-safety"
  },
  {
    "title": "At the table",
    "chapter": "Safety & first aid",
    "body": "Cover a washable tray, tie hair back and move food and drinks away. Wash hands before and after. Keep craft and lab utensils separate from food equipment. Label everything, including clear solutions. Never store a chemical in a beverage container. Read each label. “Nontoxic” for the intended use of a glue doesn't establish the safety of a mixture or make it food. A “no borax powder” recipe can still supply borate through a liquid. See activators . Have an adult handle powders, heating, blending and measuring. Avoid raising dust. Cool cooked mixtures all the way through before touching, especially sticky syrups and microwave gels. Use eye protection against splashes. Follow the lab precautions for borates. Keep slime off the face, away from eyes and out of the mouth. Never blow into slime with a straw. Keep sessions brief. Stop at the first sign of stinging, itching or redness. Poison Control documents dermatitis, blisters and burns after slime exposure. Consider a spoon or spatula for repeated experiments. Use only the ingredients specified for the method. Skip laundry detergent , pods, household cleaners, pesticides and improvised preservatives. Don't combine cleaning products or heat glue slime.",
    "path": "guide/safety.html#at-the-table",
    "legacy": "safety--at-the-table"
  },
  {
    "title": "If something goes wrong",
    "chapter": "Safety & first aid",
    "body": "Eye splash — Start rinsing immediately with plenty of room-temperature running water for at least 15–20 minutes. Remove contact lenses if present. Get poison-center advice. Severe or persistent symptoms need urgent medical assessment. Skin exposure to irritants — Remove contaminated clothing, rinse with running water for at least 15 minutes and use mild soap for stuck material. Seek care for significant burns, blistering or persistent irritation. Swallowed slime or ingredients — Wipe out the mouth. Don't induce vomiting. Call a poison center promptly with the labels, amounts and time if known. In the US call 1-800-222-1222 . Elsewhere contact your local poison center. Suspected magnet or expanding water-bead ingestion needs immediate medical attention, even without symptoms. Choking, difficulty breathing, seizures, collapse or inability to wake — Call local emergency services immediately. See Poison Control first aid and its slime-specific advice .",
    "path": "guide/safety.html#if-something-goes-wrong",
    "legacy": "safety--if-something-goes-wrong"
  },
  {
    "title": "Cleanup and storage",
    "chapter": "Safety & first aid",
    "body": "Scoop up the bulk with a card or spatula. Wipe the tray and tools before washing. Collect beads, glitter and crumbs on a damp towel. Bag ordinary spent slime for household trash where locally allowed. Keep slime, starch slurry, snow and gels out of drains, toilets and waterways. Follow labels and local rules for leftover chemicals and lab waste. On washable fabric, lift off loose material without rubbing it in. Follow the care label and glue maker's advice. Test a hidden spot before spot cleaning. Keep stained clothes out of the dryer until the mark is gone. Make food-based, starch and unpreserved gum batches for one session. Discard after play. For reusable craft slime, use a clean, closed, labeled tub away from heat, food, children and pets. Date it and record ingredients. Keep purchased toys in their own containers and follow their labels. There is no reliable universal shelf life. A lid limits drying but doesn't sterilize a batch. Discard dirty, shared-and-contaminated, moldy, unexpectedly discolored or foul-smelling slime. Don't try to rescue spoiled slime with activator. Royal Society of Chemistry handling and disposal notes · Back to the guide",
    "path": "guide/safety.html#cleanup-and-storage",
    "legacy": "safety--cleanup-and-storage"
  },
  {
    "title": "Glue slime and activators",
    "chapter": "Glue & activators",
    "body": "Slime encyclopedia · Safety · Texture variations · Troubleshooting A spoonful of glue trails a thin string back into the bowl. After activation, the spoon can lift the whole batch. Pull slowly and a good batch stretches into a sheet. Pull sharply and the same sheet may tear. Makers call versions of this material classic slime , flubber or homemade Gak . These names don't establish the formula of a branded toy . For adults and educators. Borates can irritate skin and eyes. Use splash goggles, protective gloves, dedicated utensils and a tray. Avoid dust and skin contact. Prefer prepared solutions. Leave handling concentrated chemicals to trained adults following the label and local safety rules. For children's homemade crafts, Health Canada recommends avoiding borax, boric acid and contact lens solution. Oobleck and xanthan putty are alternatives.",
    "path": "guide/glue.html#glue-slime-and-activators",
    "legacy": "glue--glue-slime-and-activators"
  },
  {
    "title": "What PVA means",
    "chapter": "Glue & activators",
    "body": "Two different polymers go by “PVA.” Polyvinyl acetate (PVAc) is the adhesive polymer in many white glues. Tiny particles dispersed in water scatter light, making the glue look white. Polyvinyl alcohol (PVOH or PVA) is a water-soluble polymer. It can act as a protective colloid , helping keep those particles dispersed. Its chains carry many hydroxyl (–OH) groups. Partly hydrolyzed polymers have both alcohol and acetate groups. In a compatible glue, borate forms temporary bridges between hydroxyl-bearing segments of chains. Water stays in the resulting network. The bridges can exchange partners, so the material can hold its shape briefly yet spread on the table. The pH, amount of water, length of the chains and number of available groups all matter. You can't assume that any adhesive labeled PVA will work. Choose washable liquid school glue labeled for slime. Skip glue sticks, wood glue, instant glue and solvent adhesives. See the Royal Society of Chemistry's polymer explanation and C&EN's corrected chemistry graphic . The story behind the corrections explains why simple drawings of these bonds deserve caution.",
    "path": "guide/glue.html#what-pva-means",
    "legacy": "glue--what-pva-means"
  },
  {
    "title": "Choosing an activator",
    "chapter": "Glue & activators",
    "body": "An activator is the addition that turns the base into a cohesive gel. Pick one method. Different liquids can contain very different concentrations. Neither the stock solution volume nor the bottle size tells you how much to add. On hand What it does Method Plain borax decahydrate Dissolves to give a source of borate School glue and borax Slime activator sold for a particular glue Premixed formulation, ingredients and strength vary Bottled activator Multipurpose lens solution with boric acid and sodium borate Supplies boron compounds. Baking soda raises pH, making more borate available Contact solution Borate-containing liquid laundry starch Borate does the cross-linking Liquid starch Plain saline, salt water or baking soda alone Lacks the borate needed here Choose another method Dry cornstarch Thickens and fills the mix Glue dough No added borax powder does not guarantee a borate-free recipe. Formulations change. Check the current label for borax, sodium tetraborate, sodium borate and boric acid. If uncertain and avoiding borates, pick a different base.",
    "path": "guide/glue.html#choosing-an-activator",
    "legacy": "glue--choosing-an-activator"
  },
  {
    "title": "School glue and borax",
    "chapter": "Glue & activators",
    "body": "Classic white or clear slime · Adult preparation · Two containers Container Ingredients A, activator ¼ level US teaspoon plain borax (sodium tetraborate decahydrate) and ½ cup (120 mL) warm water B, base ½ cup (120 mL) washable white or clear school glue and ½ cup (120 mL) warm water. Optional drop of food coloring Label A. Stir until the powder dissolves completely. Let it cool. Use the liquid only. Don't add dry powder to glue. Never substitute boric acid, a pest-control product or a detergent blend. In B, stir the glue and water until uniform. Color now for an even tint. Put a little plain base aside if you want to adjust the batch later. Stir A into B a teaspoon (5 mL) at a time. Scrape the sides and bottom between additions. Once strands gather around the spoon, switch to drops. Stop when the mass lifts together and the bowl starts to clear. You may have activator left. Fold the soft mass with a spatula, then knead through a closed plastic bag for a minute or two. Wait before deciding it needs more. The center should stretch with the edges. Tiny rubbery lumps usually mean local overdosing. Amounts adapted from Little Bins for Little Hands . The small increments here give more control. A spoon measure of powder is approximate and doesn't specify a lab concentration. Follow the product directions for leftover solution and cleanup .",
    "path": "guide/glue.html#school-glue-and-borax",
    "legacy": "glue--school-glue-and-borax"
  },
  {
    "title": "Bottled activator",
    "chapter": "Glue & activators",
    "body": "Two-component craft method · Follow the current package Use the washable glue and matching slime activator specified by the manufacturer. Measure the label's batch of glue into a bowl. Stir in any compatible color. Measure the indicated activator separately, stir it in progressively and fold until the mass releases from the bowl. Knead before adding the last portion. For a kit, follow its order of mixing and age guidance. Elmer's Magical Liquid replaces both baking soda and contact solution. Even within that product line the concentration has changed. Avoid copying an older capful count.",
    "path": "guide/glue.html#bottled-activator",
    "legacy": "glue--bottled-activator"
  },
  {
    "title": "Contact lens solution",
    "chapter": "Glue & activators",
    "body": "White stretch slime · Contains borates Mix ½ cup (120 mL) washable school glue with ½ cup (120 mL) water . Stir in ½ teaspoon baking soda until dispersed. Measure 2 tablespoons (30 mL) multipurpose contact lens solution listing both boric acid and sodium borate. Add it in portions, stirring thoroughly. Slow to drops as the mass gathers. Fold and knead as above. Stop at a cohesive stretch even if liquid remains. Use a dedicated bottle for the craft. Avoid plain saline, rewetting drops and peroxide cleaning systems. The published Science Buddies activity uses 2 tablespoons. Its companion experiment compares the spread of batches with different amounts.",
    "path": "guide/glue.html#contact-lens-solution",
    "legacy": "glue--contact-lens-solution"
  },
  {
    "title": "Clear slime",
    "chapter": "Glue & activators",
    "body": "Crystal or glass slime · Contains borates Use the borax method with clear glue, or use ½ cup (120 mL) clear slime-compatible glue, ½ cup (120 mL) warm water, ½ teaspoon baking soda and up to 1 tablespoon (15 mL) of the multipurpose solution specified above . Fold in that order, adding the solution gradually. Avoid whisking. Spread a small sample thin against the side of the tub. If you can see pinpricks of air, give it time. Leave it covered and undisturbed in a clean shallow tub. Small bubbles often rise out over 1–3 days. Kneading brings them back. Opaque glue, clay, lotion and foam can leave a permanent haze. Don't keep a contaminated batch for the sake of clarity. Clear recipe and settling time · Jiggly and water slime · Layered effects",
    "path": "guide/glue.html#clear-slime",
    "legacy": "glue--clear-slime"
  },
  {
    "title": "Liquid starch",
    "chapter": "Glue & activators",
    "body": "Historical household method · Contains borates Older tutorials used liquid laundry starch such as a borate-containing Sta-Flo formulation. They mixed ½ cup glue with ½ cup water , then gradually stirred in ¼–½ cup liquid starch (60–120 mL), folding until cohesive. This documents the method for recognizing recipes. For a new batch choose a product labeled for slime. Avoid off-label laundry chemicals, aerosols and detergent pods. Making a paste from culinary starch won't reproduce this activator. Compare the liquid starch example with the maker's discussion of borate sources .",
    "path": "guide/liquid-starch.html",
    "legacy": "glue--liquid-starch"
  },
  {
    "title": "Cornstarch and glue",
    "chapter": "Glue & activators",
    "body": "No added borate activator · Short, moldable dough Start with ¼ cup (60 mL) washable school glue. For a more flexible dough stir in 1 tablespoon (15 mL) glycerin first. Gradually work in about ¾ cup (180 mL by volume) cornstarch. Stop when the mass rolls into a ball that slowly flattens out. If it crumbles, work in a few drops of glue. Use for one session. The starch absorbs some of the liquid and packs the mix with particles. Expect a soft putty that tears much sooner than classic slime. A third variation folds a little starch into already activated slime for a denser, matte finish. That one retains the base's borates. STEAM Powered Family's three trials illustrate the difference.",
    "path": "guide/glue.html#cornstarch-and-glue",
    "legacy": "glue--cornstarch-and-glue"
  },
  {
    "title": "Polyvinyl alcohol lab slime",
    "chapter": "Glue & activators",
    "body": "Classroom demonstration · Trained preparation · No take-home samples The Royal Society of Chemistry practical isolates the polymer from the other ingredients in school glue. Its high-molecular-weight example uses 40 mL of prepared 4% aqueous PVOH and 10 mL of prepared 4% aqueous borax decahydrate solution . Stir the second into the first vigorously until gelled. Knead inside a closed bag. Compare a slow pull with a quick tug. Use the practical's risk assessment, splash protection, gloves, technician-prepared stocks and lab disposal procedures. Solid borax carries reproductive hazard warnings. Avoid dust and contact. The polymer grade determines the required concentration and preparation. These stock percentages and volumes belong together. Don't use the 4:1 volume ratio for retail glue or lens solution.",
    "path": "guide/polyvinyl-alcohol-lab-slime.html",
    "legacy": "glue--polyvinyl-alcohol-lab-slime"
  },
  {
    "title": "Soluble film slime",
    "chapter": "Glue & activators",
    "body": "A variation starts with a piece of clean water-soluble PVOH film . In Katz's classroom demonstration , an educator dissolves a 20 cm square (about 1.4 g) of a specified thin film in 25 mL water, then stirs in 5 mL of 4% borax solution. The grade determines whether the film dissolves cold or needs warm water. Film thickness changes how much polymer goes into the cup. Use only purpose-supplied, unused film and follow the lab precautions for polyvinyl alcohol slime . Never cut open detergent capsules .",
    "path": "guide/soluble-film-slime.html",
    "legacy": "glue--soluble-film-slime"
  },
  {
    "title": "Troubleshooting",
    "chapter": "Glue & activators",
    "body": "Test adjustments on a spoonful first. Use the original recipe's ingredients. Keep a note of amounts that actually went in. Observation First check Next step Thin as glue after mixing Does the glue support slime? Does the activator actually contain the right ingredients? Test a little fresh compatible glue with the same activator. If nothing gathers, change the incompatible ingredient. Tacky web that sticks to the spatula Has activator reached the middle? Fold, rest briefly, then work in a drop or two of the same activator at a time if still sticky. Slippery strands in a puddle Excess activator can look like under-mixing Separate free liquid. Fold small portions of reserved base into the strands. Rubbery ball that snaps even with a slow pull Cold, dried out or heavily activated? Let it reach room temperature in its tub. For drying try drops of water. For excess activator try reserved base. Severe clumping can be irreversible. Milky clear slime Air bubbles or opaque ingredients? Let bubbles rise . Start with a clean bowl and clear ingredients if the haze persists. Beads dropping, snow wet or cloud tearing Check a sample of plain base Use the texture-specific guide before adding more activator. See photographs of under- and over-activated starch slime . Discard spoiled batches. Storage and cleanup · Slime encyclopedia",
    "path": "guide/glue.html#troubleshooting",
    "legacy": "glue--troubleshooting"
  },
  {
    "title": "A field guide to slime textures",
    "chapter": "Texture guide",
    "body": "Slime encyclopedia · Glue recipes · Color and effects · Safety A jar labeled clear glue bingsu tells you two things. The gel is transparent and the crunch comes from little plastic tubes. Slay tells you there’s a little clay. Cherry might tell you nothing about the texture at all. Start with what you want the slime to do. Try this Look for What changes the feel Poke deep holes that close slowly Thick and glossy A dense glue base Make the whole dish wobble Jiggly or water More water Leave a handprint in a mound of foam Fluffy Trapped air Spread a ridged ribbon with a spatula Slay or butter Soft modeling clay Squeeze something like a slush drink Jelly or icee Swollen instant snow Let fine strands fall in a slow cascade Cloud Lots of hydrated snow and repeated stretching Press a soft, quiet lump into shapes Cloud dough Snow and clay Crush individual pockets Jelly cubes Soft sponge pieces Hear fine crackles or larger clicks Crunchy slime Foam, flakes, beads or grains Watch two textures become one Duos and kits Layers or separate portions Before mixing · Use the safety guide . The variations here are for adult makers working with glue slime. Wear splash goggles and protective gloves when preparing borate slime. Use a spatula, gloves or a sealed bag for the texture tests. For children's activities, consider borate-free alternatives . Beads, foam, charms and scraps are choking hazards. Keep them away from young children, pets and anyone likely to mouth them. Never use expanding water beads. Work over a tray and collect every loose piece for the trash. Nothing here is food. How to use the amounts · Unless a recipe starts from glue, use ½ US cup (120 mL) of finished, rested slime . Keep some extra plain base for adjustments. One teaspoon is about 5 mL and one tablespoon about 15 mL. The small additions below are suggested trials. Glue, clay and snow brands vary. Test after each addition and stop at the described feel. The linked maker guides document terminology and examples, and shops use some names differently.",
    "path": "guide/textures.html#a-field-guide-to-slime-textures",
    "legacy": "textures--a-field-guide-to-slime-textures"
  },
  {
    "title": "Smooth bases",
    "chapter": "Texture guide",
    "body": "",
    "path": "guide/textures.html#smooth-bases",
    "legacy": "textures--smooth-bases"
  },
  {
    "title": "Classic white and clear",
    "chapter": "Texture guide",
    "body": "Start with white school glue slime for an opaque, stretchy sheet or clear slime to see suspended pieces. Crystal clear or glass describes the appearance of a well-rested transparent batch. Mixing traps tiny bubbles that scatter light. A clear sample that looks milky after play may become transparent again in a closed tub. To compare clicks with pops , poke the smooth surface briskly with several fingertips. Then stretch the slime into a sheet, fold it to trap air and press the pockets flat. Repeated folding adds volume, called inflation . Leave room in the container.",
    "path": "guide/textures.html#classic-white-and-clear",
    "legacy": "textures--classic-white-and-clear"
  },
  {
    "title": "Thick and glossy",
    "chapter": "Texture guide",
    "body": "T&G , TNG and thickie are common labels for dense, shiny slime with deep pokes and a slow slump. Use a compatible, thicker white glue sold for slime and a matching bottled activator whose recipe needs little added water. Mix slowly and let bubbles rise. A smooth strand should stretch under a steady pull. A hard lump that breaks even on a slow pull has gone too far. Formulas differ. The Slime Kitchen uses all-purpose glue for its thick base. Slime Obsidian blends white and clear glues. Chew or taffy describes resistance that softens as the batch warms in the hands. Momo’s Lychee Chew leaves its extra ingredient unspecified. Putty can describe a very firm, slow-stretch craft slime, as in Pilot’s pigment putty . The word alone says little about chemistry. See Silly Putty for the silicone family.",
    "path": "guide/textures.html#thick-and-glossy",
    "legacy": "textures--thick-and-glossy"
  },
  {
    "title": "Jiggly and water slime",
    "chapter": "Texture guide",
    "body": "For jiggly slime , fold 1 teaspoon of room-temperature water into a soft base in a bowl. Press and fold until it takes up the water, then tap the bowl. Repeat in small increments for a looser wobble. Stop if water pools or the gel disintegrates. One published approach also includes foam. Water slime sits at the runniest end of the range. It spreads into a puddle, ripples and can sometimes lift into a thin sheet. Try nudging it side to side on a rimmed tray. See Momo's Fairy Water for an example. Diluting ordinary slime can approximate the wobble, but some gels fall apart long before they reach this consistency.",
    "path": "guide/textures.html#jiggly-and-water-slime",
    "legacy": "textures--jiggly-and-water-slime"
  },
  {
    "title": "Foam and clay",
    "chapter": "Texture guide",
    "body": "",
    "path": "guide/textures.html#foam-and-clay",
    "legacy": "textures--foam-and-clay"
  },
  {
    "title": "Fluffy slime",
    "chapter": "Texture guide",
    "body": "Shaving foam brings in many small air bubbles at once. The result takes a finger impression and feels springy. Expect it to lose much of its height by the next day as bubbles drain and collapse. For an adult-made batch, follow the contact solution precautions . Use plain shaving foam and skip this method if fragrances or surfactants irritate your skin. Keep aerosols away from heat, flames and faces. In a large bowl mix ⅔ cup (160 mL) white school glue, ¼ cup (60 mL) water and ½ teaspoon baking soda. Fold in 2 cups (480 mL) dispensed shaving foam. Use the fluffy volume straight out of the can. Gradually stir in up to 1 tablespoon (15 mL) multipurpose contact lens solution listing boric acid and sodium borate. Work the mixture for several minutes. If it still smears, add a few drops at a time, up to another 1½ teaspoons (7.5 mL) in this formula. Stop when it gathers and holds a soft peak. Never use peroxide lens cleaner. Adapted from The Best Ideas for Kids . A similar name can describe a different material. Momo's Cold Foam gets its fluff from stretching a light clay slime.",
    "path": "guide/textures.html#fluffy-slime",
    "legacy": "textures--fluffy-slime"
  },
  {
    "title": "Slay and butter",
    "chapter": "Texture guide",
    "body": "Use soft, lightweight air-dry modeling clay intended for slime. Tear off little pieces, flatten them on the slime and fold until no clay streaks remain. Test a small piece first. Some clays make a rubbery or crumbly batch. Texture What to try with 120 mL of white base Stop when Slay or slight clay Begin with 1 teaspoon of clay, working toward 1 tablespoon The surface turns satiny and the slime still makes long, bubbly stretches Butter or frosting Increase the total clay to roughly 40–60 mL, in small portions A spatula pushes it into a broad smear that keeps ridges DIY clay Shape the clay separately, seal it against drying, then press it into the slime at playtime The sculpture blends away into slay or butter, depending on its size Compare Slimeyland’s slay and butter definitions , Slimeatory’s clay ratio and PeachyBbies' clay kits . Clay-free butter is another maker term. For a matte, thicker spread, an adult can fold a teaspoon of cornstarch into a small dab of base, then work it through the rest without raising dust. Repeat sparingly. Too much starch shortens the stretch. This cornstarch variation keeps the base’s borates. Discard after the session. Compare unactivated glue dough and starch suspended directly in water, or oobleck .",
    "path": "guide/textures.html#slay-and-butter",
    "legacy": "textures--slay-and-butter"
  },
  {
    "title": "Instant snow",
    "chapter": "Texture guide",
    "body": "Choose instant snow intended for slime . Its superabsorbent polymer swells into soft grains as it takes up water. Similar swelling made Instant Glop slushy. Snow fizz uses dry plastic flakes, a different product. An adult should hydrate the powder separately according to its label, avoiding dust and keeping it away from eyes and mouths. Let it finish expanding. Use only fluffy hydrated snow with no standing water. All the snow amounts below are measured after expansion.",
    "path": "guide/textures.html#instant-snow",
    "legacy": "textures--instant-snow"
  },
  {
    "title": "Jelly and icee",
    "chapter": "Texture guide",
    "body": "Try these in sequence with the same 120 mL of clear base. Jelly — Fold in a teaspoon of hydrated snow at a time until the clear gel looks translucent and finely grainy. A poke still makes the whole mound wobble. The continuous stretch and gummy rebound come from having plenty of gel between the grains. Icee — Continue adding snow by the spoonful. Press and stretch between additions. Stop when the gel feels slushy, mounds softly and makes a fine sizzling sound when compressed. The snow grains are now much easier to feel. No freezing is involved. Slimeyland distinguishes these by snow proportion. Momo’s Sakura Sorbet uses sorbet for a two-color icee. Pilot’s Special Gummy is labeled coated jelly . Coated often signals a less tacky finish on clear or jelly slime. Check the maker's description for actual ingredients.",
    "path": "guide/textures.html#jelly-and-icee",
    "legacy": "textures--jelly-and-icee"
  },
  {
    "title": "Cloud slime",
    "chapter": "Texture guide",
    "body": "For a falling drizzle , start with a stretchy white base. Work in hydrated snow 1 tablespoon at a time. Check the texture around ¼ cup (60 mL) of snow per ½ cup (120 mL) of base. How much it can hold depends on both products. Pull a wide ribbon slowly, fold it back and repeat to fluff it. Hold it above the tray, ease your hands apart and let it fall. Look for a curtain of fine strands piling into soft folds. If it falls as one heavy rope, try stretching it more before adding snow. Loose grains and short, ragged chunks mean it needs more plain base. Little Bins for Little Hands gives a measured example with snow prepared separately. Slimeatory uses the drizzle as the endpoint.",
    "path": "guide/textures.html#cloud-slime",
    "legacy": "textures--cloud-slime"
  },
  {
    "title": "Cloud cream and cloud dough",
    "chapter": "Texture guide",
    "body": "Cloud cream or cloud crème keeps more body when squeezed. Try combining equal spoonfuls of cloud and butter for a smooth, soft swirl. Slimeatory uses this blend. Slimeyland reserves snow butter for its version with added clay. Cloud dough is denser and holds a rounded scoop. Knead small bits of soft clay into cloud until a pressed groove stays visible. PeachyBbies uses both snow and clay. The same name also turns up on loose sensory doughs made from flour and oil.",
    "path": "guide/textures.html#cloud-cream-and-cloud-dough",
    "legacy": "textures--cloud-cream-and-cloud-dough"
  },
  {
    "title": "Crunchy slime",
    "chapter": "Texture guide",
    "body": "Start with a stretchy, slightly tacky gel that lifts cleanly. Press a hollow in the middle, put a teaspoon of the chosen mix-in inside and fold the edges over. Knead slowly over a deep tray. Add more in small portions only while the base still holds the pieces during a slow stretch. A packed or full crunch has just enough gel to bind the pieces. A semi or partial crunch leaves stretches of smooth slime between them. Use clean, rounded, non-expanding supplies sold for slime. Skip abrasive pieces, sharp edges, glass, loose powders and materials treated with cleaners. With sensitive hands, stick to smooth bases. See Slime Obsidian’s guide to mix-ins and PeachyBbies' glossary .",
    "path": "guide/textures.html#crunchy-slime",
    "legacy": "textures--crunchy-slime"
  },
  {
    "title": "Floam",
    "chapter": "Texture guide",
    "body": "Add lightweight foam balls to white or clear slime, a tablespoon at a time. For a first comparison try 2 tablespoons of beads in 120 mL of base, then double the beads in a second sample. Squeeze slowly to hear a soft crackle. Microfloam uses tiny beads for an even, fine bumpiness. Large beads make individual bumps easier to feel. Mixed sizes fill the gaps. Heavy loading makes a moldable mass with less stretch. Compare a step-by-step floam recipe , a clear microfloam example and commercial Floam .",
    "path": "guide/textures.html#floam",
    "legacy": "textures--floam"
  },
  {
    "title": "Jelly cubes",
    "chapter": "Texture guide",
    "body": "Fold a few soft, absorbent foam cubes sold for slime into clear base. Let them soften in the gel. Squeeze one between two fingers to feel the collapse. Some cubes break into flecks permanently. The cubes distinguish this from jelly , which gets its texture from tiny snow grains. Avoid household cleaning sponges and eraser pads.",
    "path": "guide/textures.html#jelly-cubes",
    "legacy": "textures--jelly-cubes"
  },
  {
    "title": "Bingsu and snow fizz",
    "chapter": "Texture guide",
    "body": "Name Material and method Signature Bingsu Fold in soft, short hollow plastic pieces, often iridescent, sold as bingsu beads . Clear shows the shine. White glue versions exist too. A papery crackle as the little tubes flex and move Snow fizz or snowfizz Knead fine, flexible plastic imitation snow flakes into clear or white slime, dry from the packet. Check for scratchy edges. A dense, coarse crunch with tiny pops when pulled apart Fimo crunch Fold smooth, finished polymer clay slices into slime. A sparse scattering gives a decorated surface. Many slices create a crunch throughout. Flat shapes slide past each other in the gel Slimeatory includes clay slices and plastic snow in its crunchy family. The sizzle here comes from manipulating the texture. There is no chemical fizzing step.",
    "path": "guide/textures.html#bingsu-and-snow-fizz",
    "legacy": "textures--bingsu-and-snow-fizz"
  },
  {
    "title": "Bead slimes",
    "chapter": "Texture guide",
    "body": "Use the folding method with a single kind of smooth, solid plastic bead to start. These are small parts even when buried in slime. Name What to look for Test Fishbowl Smooth, flat, often transparent beads Roll the slime slowly to hear the broad faces slide and click Sugar bead or nonpareil Tiny round beads, often colored like sprinkles Press a thin layer into the surface for a sandy crust Glimmer Fine, sparkling beads Stretch a clear sheet to see the sparkles and squeeze for a fine crunch Slushee or slush bead Small hard pellets sold as slushee beads Feel for many separate little bumps. Some shops also use slushee for soft icee . Frogspawn or boba Larger round acrylic beads. Frogspawn supplies include frosted spheres. Fold in just a few and move them past one another for distinct clacks Block bead Small cubes or rectangular beads, sometimes mini blocks in white glue The corners feel pronounced. OG Slimes warns of abrasion . Skip these for sensitive skin.",
    "path": "guide/textures.html#bead-slimes",
    "legacy": "textures--bead-slimes"
  },
  {
    "title": "Sand and stone",
    "chapter": "Texture guide",
    "body": "Sand slime has a uniform drag under a spatula. Use clean, dust-free play sand rated for the activity. For a small trial, stir a teaspoon of damp sand into ½ cup of glue before activation. Mix until evenly suspended, then finish the base. Little Bins for Little Hands adds several tablespoons for a grainier batch. Keep grit away from eyes and scratch-prone surfaces. For sand that cuts and crumbles, see Kinetic Sand . Gravel, pumice, lava rock and silica crunch describe coarse shop variants. Makers suspend larger pieces in a binding gel. Compare clear slime with gravel , white glue with pumice and lava rock mixed with silica . These can be abrasive. Leave dusty or sharp minerals, landscaping products and desiccant packets out of homemade slime. Rounded plastic beads give a chunky alternative.",
    "path": "guide/textures.html#sand-and-stone",
    "legacy": "textures--sand-and-stone"
  },
  {
    "title": "Hybrids and kits",
    "chapter": "Texture guide",
    "body": "A plus sign or × on a jar often means two textures, such as jelly × bingsu . Read the description to see whether they arrive mixed, layered or in two tubs. Sample each half first. Once the portions are kneaded together, the original layers are gone. Duo or swirl — Coil equal ropes of two compatible slimes side by side. Try a smooth white base and microfloam. Fold once to leave distinct stripes, then knead to distribute the beads more sparsely. Cloud over clear — Set one scoop of cloud on an equal scoop of clear. Watch the strands trail through the lower layer, then combine to make a lighter, softly grainy gel. The Slime Kitchen calls this Nebula . Butter × snow fizz — Work a small spoonful of snow fizz into a larger spoonful of butter. Press and compare the muted crackle with the original snow fizz. Clay can loosen the grip on flakes, so keep the trial small. DIY topping kit — Package a little contrasting slime separately to drizzle over the base, as in PeachyBbies’ DIY kits . A solid clay topper changes the final texture much more than a ribbon of colored clear slime.",
    "path": "guide/textures.html#hybrids-and-kits",
    "legacy": "textures--hybrids-and-kits"
  },
  {
    "title": "Texture troubleshooting",
    "chapter": "Texture guide",
    "body": "Symptom What to check first Beads scatter or fall out Stretch more slowly. Let inflated slime settle. If pieces still escape, remove some or fold in plain, flexible base. Extra activator often makes the grip worse. A clear batch clouds up Let it rest sealed. Air can escape. Opaque clay, white glue and suspended snow will remain. Foam shrinks overnight A normal loss of bubbles. For repeatable inflation, try slay and stretch it into sheets. Cloud sheds or crumbles Check that the snow was fully hydrated. Fold in a little more plain slime. Stop adding snow. Clay slime tears Compare with your reserved plain base. If only the clay sample tears, blend it with more base or try a different clay next time. The whole batch sticks or snaps Return to base troubleshooting before adding anything else. More on bead fallout and wet snow residue · Cleanup and storage · Back to the encyclopedia",
    "path": "guide/textures.html#texture-troubleshooting",
    "legacy": "textures--texture-troubleshooting"
  },
  {
    "title": "Oobleck and kitchen slimes",
    "chapter": "Oobleck & kitchen slime",
    "body": "Slime encyclopedia · Safety and first aid · Gums and gels · Glue slimes Try rolling a ball of oobleck. It holds together as long as you keep it moving, then runs through your fingers the moment you stop. You can make a spoonable paste with exactly the same two ingredients by changing the proportions and adding heat. For this kind of play Try Time to allow Tap a hard surface, then sink a finger into it Oobleck or other starches A few minutes Draw trails with a spoon Cooked starch or condensed milk Cooking and cooling Press a thumbprint into soft dough Pudding putty A few minutes Make imprints or roll coils Salt dough and play dough A few minutes to mix, a day or more to dry keepsakes Pull a speckled ribbon Basil , chia or flax Minutes for basil, overnight for chia or flax Lift a wobbly sheet or trail sticky threads Psyllium or gelatin Heating and cooling Stretch a sticky foam Marshmallow creme or marshmallows Creme works cold Pull and fold a dense candy putty Gummies or fruit chews Heating and cooling",
    "path": "guide/kitchen.html#oobleck-and-kitchen-slimes",
    "legacy": "kitchen--oobleck-and-kitchen-slimes"
  },
  {
    "title": "Before you mix",
    "chapter": "Oobleck & kitchen slime",
    "body": "Some recipes online use the terms edible slime or taste-safe slime . Treat all of these batches as play materials. Supervise children closely and skip these activities with anyone likely to put materials in their mouth. The CDC lists seeds, gummies and marshmallows among choking hazards for young children . Check ingredient labels for allergies, including milk, egg and seeds. Use clean bowls, a washable tray and clean hands. Keep craft supplies away. Have an adult measure ingredients and pour powders close to the bowl to avoid raising dust. Use pure food starch. The FDA advises against using raw flour dough for play . An adult handles all heat. Use a roomy pan or microwave-safe bowl, dry oven mitts and a long-handled spoon. Hot gels and melted sugar cling to skin and can burn badly. Spread heated mixtures thinly on a heatproof tray and let them cool completely, including the center, before anyone touches them. Make enough for one session. Scrape leftovers into the trash, wipe bowls and surfaces, then wash with soap and water. Keep thick mixtures out of drains. Starch settles into a compact layer and seed gels swell. Wash hands again after play. Measurements use level US kitchen measures, rounded to 1 cup ≈ 240 mL, 1 tbsp ≈ 15 mL, 1 tsp ≈ 5 mL . A cup of powder is a volume. Its weight depends on how tightly it packs. The linked recipes are starting points, some scaled down for a small tray.",
    "path": "guide/kitchen.html#before-you-mix",
    "legacy": "kitchen--before-you-mix"
  },
  {
    "title": "Oobleck",
    "chapter": "Oobleck & kitchen slime",
    "body": "Also called goop , magic mud or cornflour slime . The name comes from the substance that rains down in Dr. Seuss's Bartholomew and the Oobleck . Measure 1 cup cornstarch (called cornflour in the UK) and ½ cup cool water. For color, add a drop of food coloring to the water. Put the starch in a shallow bowl. Stir in most of the water slowly, scraping up dry pockets from the bottom. Add the rest a teaspoon at a time. Stop when a spoon slides through slowly but meets sudden resistance if you tap the surface. Squeeze a handful, then relax your grip. If it crumbles even at rest, add a teaspoon of water. If it splashes easily and never firms up, add a tablespoon of starch. Stir settled batches gently before adjusting. The Exploratorium's Outrageous Ooze is a shear-thickening suspension . Tiny solid granules can move past each other at low stress. Stir faster and more grains press into frictional contact, increasing resistance. A sudden impact can jam a region briefly. Release the stress and the mixture flows again. Cornell's account of the friction experiments explains how researchers distinguished grain contact from the effect of water moving between grains.",
    "path": "guide/kitchen.html#oobleck",
    "legacy": "kitchen--oobleck"
  },
  {
    "title": "Other starch ooblecks",
    "chapter": "Oobleck & kitchen slime",
    "body": "Use the same tap-and-drip test. Start below the listed water volume and work up to it. These proportions and texture observations come from STEAM Powered Family's comparison and separate tapioca trial . Different bags can take different amounts of water. Pure starch Starch volume Cool water What to feel for Potato starch 2 cups 1 cup A silky slip on release Tapioca starch 2¼ cups 1 cup Almost dry and crumbly when squeezed, then flowing Arrowroot starch 2¼ cups ⅔ cup Clumps that persist briefly as it falls",
    "path": "guide/kitchen.html#other-starch-ooblecks",
    "legacy": "kitchen--other-starch-ooblecks"
  },
  {
    "title": "Cooked starch goo",
    "chapter": "Oobleck & kitchen slime",
    "body": "For a glossy paste that holds a trail, whisk 25 g cornstarch into 250 mL cold water in a small pan. An adult heats gently, stirring across the bottom until the mixture bubbles and thickens evenly. Remove from the heat and cool completely on a tray. Draw a channel through it with a spoon. A little cool water stirred into the finished paste loosens a batch that set too firmly. This adapts the starch-to-water ratio in BCcampus's guide to thickeners . Heat makes the granules absorb water, swell and release starch molecules. This process is called gelatinization . It uses no gelatin. Cooling the paste won't bring back oobleck's fast tap response.",
    "path": "guide/kitchen.html#cooked-starch-goo",
    "legacy": "kitchen--cooked-starch-goo"
  },
  {
    "title": "Condensed milk slime",
    "chapter": "Oobleck & kitchen slime",
    "body": "For an opaque, sticky version, an adult stirs one 14 oz (396 g) can of sweetened condensed milk, 1 tbsp cornstarch and 2 tbsp sugar together in a saucepan off the heat. Cook over moderate heat, stirring constantly and scraping the corners. Stop when a lifted spoon draws a thick ribbon. The published milk recipe suggests 10–15 minutes. Check early as milk scorches easily. Cool fully on a tray. Longer cooking evaporates more water and gives a firmer fudge-like dough.",
    "path": "guide/kitchen.html#condensed-milk-slime",
    "legacy": "kitchen--condensed-milk-slime"
  },
  {
    "title": "Pudding putty",
    "chapter": "Oobleck & kitchen slime",
    "body": "For a no-cook version, blend ¼ cup instant pudding mix and ½ cup cornstarch . Stir in ⅓ cup comfortably warm water . Knead in up to another ½ cup cornstarch a spoonful at a time until the dough takes a thumbprint. Work in a few drops of water if it cracks. Instant mixes often contain modified starch that thickens in cold liquid. Cook-and-serve mixes behave differently. See Little Bins for Little Hands' pudding slime .",
    "path": "guide/kitchen.html#pudding-putty",
    "legacy": "kitchen--pudding-putty"
  },
  {
    "title": "Salt dough and play dough",
    "chapter": "Oobleck & kitchen slime",
    "body": "For a lasting impression , start with salt dough . The basic ratio by volume is two parts flour to one part salt, with up to one part water. A leaf vein pressed into a disc stays visible as the dough dries. For rolling and reshaping , oil helps a soft dough bend without cracking. No-cook play dough comes together in a bowl. In cooked play dough and rice flour play dough , heat swells the starch grains and thickens the mixture until it leaves the sides of the pan. Two ways to use cornstarch · In salt dough with cornstarch , a little cornstarch and rice flour go into the wheat dough. Try pressing a pattern into a thin piece. In cornstarch salt clay , cornstarch supplies all the starch. Stir it into cold water first, then cook it with salt water. Compare the result with cold oobleck , which flows as soon as you stop squeezing. Keep salt dough away from mouths and pets, even when dry. Use only flour sold as ready to eat for uncooked crafts. Ordinary flour can carry germs. The FDA advises against trying to treat flour at home . An adult handles powders and heat. See salt dough safety .",
    "path": "guide/kitchen.html#salt-dough-and-play-dough",
    "legacy": "kitchen--salt-dough-and-play-dough"
  },
  {
    "title": "Seed and fiber slimes",
    "chapter": "Oobleck & kitchen slime",
    "body": "Look closely at a wet chia seed. The clear halo around it is mucilage , a water-binding material rich in long sugar chains. The halos make a slippery gel. Starch adds body so you can lift a handful. Harvard's guide to chia explains the texture and the hazards of swallowing dry seeds.",
    "path": "guide/kitchen.html#seed-and-fiber-slimes",
    "legacy": "kitchen--seed-and-fiber-slimes"
  },
  {
    "title": "Chia seed slime",
    "chapter": "Oobleck & kitchen slime",
    "body": "Stir 1 tbsp chia seeds into 7 tbsp water . Cover and refrigerate for about 12 hours, stirring once to break up clumps. Try lifting a spoonful of the speckled gel before adding starch. Fold in ½ cup cornstarch , then knead in more a spoonful at a time, up to 1 cup total . Stop early for a slow pour or later for a mass you can lift. Damp hands help if it turns crumbly. Adapted from Sarah McClelland's chia recipe .",
    "path": "guide/kitchen.html#chia-seed-slime",
    "legacy": "kitchen--chia-seed-slime"
  },
  {
    "title": "Basil seed slime",
    "chapter": "Oobleck & kitchen slime",
    "body": "Use 1 tbsp food-grade sweet basil seeds (sabja), 113 g cornstarch and 150 mL water . Buy culinary seeds and avoid treated garden seed. Stir seeds into starch, then add the water. Stir and fold for about five minutes, breaking up clusters as the seeds swell. Wait for the mixture to thicken before adding extra starch. A slow lift should draw out a speckled sheet. This is a quarter batch of Asia Citro's basil seed slime .",
    "path": "guide/kitchen.html#basil-seed-slime",
    "legacy": "kitchen--basil-seed-slime"
  },
  {
    "title": "Flaxseed slime",
    "chapter": "Oobleck & kitchen slime",
    "body": "Soak 2 tbsp whole flaxseeds in ½ cup water in a covered bowl in the refrigerator for 12–24 hours. Stir to separate the seeds. An adult blends ½ tsp food-grade xanthan gum into 113 g cornstarch to distribute the gum evenly. Stir the powder gradually into the wet seeds, then knead. Add up to another tablespoon of starch if it sticks or a teaspoon of water if it breaks. The gum helps the slippery seed mixture hang together on a slow pull. See Citro's flax, chia and seedless comparison and other gum slimes .",
    "path": "guide/kitchen.html#flaxseed-slime",
    "legacy": "kitchen--flaxseed-slime"
  },
  {
    "title": "Psyllium slime",
    "chapter": "Oobleck & kitchen slime",
    "body": "Also called fiber slime or Metamucil slime . The husk of the psyllium seed supplies a gel-forming fiber. This makes a translucent, jiggly mass without the hard centers of whole seeds. Adult preparation only. Use plain psyllium husk powder without added medicines. Avoid breathing the dust, which can trigger allergic reactions . Keep the powder out of children's reach. Swallowing incompletely hydrated psyllium can block the throat . Whisk 3 tsp powder into 3 cups cool water in a deep saucepan. Heat to a gentle boil, stirring and watching for foaming. Reduce the heat if it rises. Cook for about three minutes. Take the pan off heat and let a spoonful cool on a plate. If it still runs like water, cook in short rounds and retest. Stop as soon as the cooled sample jiggles together. Spread on a heatproof tray and cool completely. The gel thickens as it cools. If it turned rubbery, shorten the cooking time next batch. The stovetop fiber recipe uses a branded blend. Pure husk content and grind vary, so use the cooled sample to judge the endpoint.",
    "path": "guide/kitchen.html#psyllium-slime",
    "legacy": "kitchen--psyllium-slime"
  },
  {
    "title": "Gelatin slime",
    "chapter": "Oobleck & kitchen slime",
    "body": "Also called fake snot . This sweet, sticky gel trails threads from the tines of a fork. Gelatin is a protein derived from collagen. The warmed solution forms a network as it cools. Corn syrup adds viscosity and tack. An adult sprinkles one 7 g packet of unflavored powdered gelatin over 40 mL cold water in a small heatproof bowl. Leave for five minutes so the granules swell. Stand the bowl in a pan of hot water and stir until the granules dissolve. Lift it out carefully. Stir the solution into 40 mL light corn syrup , adding a little at a time. Let it cool completely. Lift with a fork to see threads, then leave it to set further. If it sets into a firm puck, use less gelatin solution for the next portion. This small batch uses the proportions in Little Bins for Little Hands' fake snot with a cold soak to reduce clumping.",
    "path": "guide/kitchen.html#gelatin-slime",
    "legacy": "kitchen--gelatin-slime"
  },
  {
    "title": "Candy slimes",
    "chapter": "Oobleck & kitchen slime",
    "body": "Sticky sugar mixtures pull into bands and tend to stiffen as they cool or dry. For any heated candy below, an adult uses a large microwave-safe bowl and short bursts of 5–10 seconds , stirring between bursts. Stop as soon as the candy softens enough to stir smooth. Use utensils until the entire batch has cooled to room temperature. Don't reheat a batch after play.",
    "path": "guide/kitchen.html#candy-slimes",
    "legacy": "kitchen--candy-slimes"
  },
  {
    "title": "Marshmallow creme slime",
    "chapter": "Oobleck & kitchen slime",
    "body": "For a no-heat pull, spoon 2 tbsp prepared marshmallow creme onto a tray dusted with 1 tbsp powdered sugar . Fold with a spatula, adding sugar a teaspoon at a time until you can lift a soft ribbon. Stop while it still stretches. Too much sugar makes fondant-like dough. Check the label for egg. This is a small trial of the marshmallow fluff method .",
    "path": "guide/kitchen.html#marshmallow-creme-slime",
    "legacy": "kitchen--marshmallow-creme-slime"
  },
  {
    "title": "Marshmallow slime",
    "chapter": "Oobleck & kitchen slime",
    "body": "An adult softens 6 jumbo gelatin-based marshmallows with 1 tbsp vegetable oil using the short microwave bursts . Leave room for the foam to puff up. Stir in ½ tbsp cornstarch , spread out and cool fully. Knead in up to another ½ tbsp starch for a firmer pull. Oil helps it release from the hands. McClelland's marshmallow recipe gives a short-lived, fluffy putty.",
    "path": "guide/kitchen.html#marshmallow-slime",
    "legacy": "kitchen--marshmallow-slime"
  },
  {
    "title": "Gummy candy slime",
    "chapter": "Oobleck & kitchen slime",
    "body": "Mix 2 tbsp cornstarch and 1 tbsp powdered sugar . Dust a heatproof tray with half. An adult softens 1 cup gelatin-based gummy bears in short microwave bursts , spreads the mixture on the tray and lets it cool completely. Knead in the remaining powder as needed. A few drops of vegetable oil help it release. Expect a denser pull than marshmallow foam. Pectin-based candies may behave differently. See the gummy bear method .",
    "path": "guide/kitchen.html#gummy-candy-slime",
    "legacy": "kitchen--gummy-candy-slime"
  },
  {
    "title": "Taffy and fruit chews",
    "chapter": "Oobleck & kitchen slime",
    "body": "An adult unwraps 12–15 small square fruit chews , adds 1 tsp vegetable oil and softens them in short microwave bursts . Spread on a heatproof tray dusted with powdered sugar. Once fully cool, pull and fold, using only enough of ½ cup powdered sugar to keep it workable. Repeated folds trap air and lighten the color. The fruit chew version makes a firm putty. A related saltwater taffy version starts with softer candy and skips the oil. Back to the encyclopedia",
    "path": "guide/kitchen.html#taffy-and-fruit-chews",
    "legacy": "kitchen--taffy-and-fruit-chews"
  },
  {
    "title": "Gums, gels and movie goo",
    "chapter": "Gums & gels",
    "body": "Slime encyclopedia · Kitchen slimes · Classic glue slime · Safety A hydrocolloid is a substance that disperses in water and can thicken it or form a gel. With a whisk and a scale you can explore a whole family of slimes, from simulated drool to a long ribbon with a liquid center. What you want How it forms Try Pourable, slippery ooze Let a dry gum hydrate Xanthan or guar Kneadable, seedless dough Add starch to gum-thickened water Xanthan putty A strand with a skin Squeeze into a calcium bath Alginate worms A jelly you can shatter or spread Heat, cool, then optionally blend Agar A springy sheet Heat and cool with particular ions or a second gum Carrageenan or gum blends Thick strands on a prop Disperse, then chill Methylcellulose A stream that climbs out of a cup Stretch very long dissolved chains Siphoning gel For the sensory activities , choose food-grade materials, supervise, keep powders out of the air and use a scale readable to 0.1 g. An adult handles heat and blades. Cool through before play. Keep slippery gels off floors. Don't eat them. Discard after the session, in the trash . Avoid small gel pieces, sticky gels and dry swelling powders around anyone who mouths things. More precautions . The starting amounts below adapt published hydrocolloid ranges to small play samples. Grades differ. The guar-borate and siphoning demonstrations have separate lab requirements.",
    "path": "guide/gels.html#gums-gels-and-movie-goo",
    "legacy": "gels--gums-gels-and-movie-goo"
  },
  {
    "title": "Xanthan gum",
    "chapter": "Gums & gels",
    "body": "Cold process · No added borate · Stringy drips Weigh 100 g (about 100 mL) room-temperature water into a tall cup. Start a swirl and gradually sprinkle 0.5 g xanthan gum into moving water while whisking. Let the mixture stand for 15 minutes and stir again. Leave longer if there are still soft lumps. A spoon should leave a trail that slowly closes. Try a second cup with 1 g for a thicker, ropier ooze. Xanthan is a long carbohydrate made by fermentation. Its solutions are shear-thinning . Stir quickly and the liquid offers less resistance per unit of stirring speed. Draw the spoon straight up and it can still trail a thread. Pulling a thread stretches the liquid in a different way from stirring it. A powder island can hydrate at the surface while the middle stays dry. For a smoother batch, first dry-mix the gum with several times its weight in granulated sugar or use a blender with a lid. See xanthan thickening ranges and dispersion .",
    "path": "guide/gels.html#xanthan-gum",
    "legacy": "gels--xanthan-gum"
  },
  {
    "title": "Seedless starch putty",
    "chapter": "Gums & gels",
    "body": "Cold process · No added borate · A mound that yields For the full Fun at Home with Kids batch , whisk 1 tablespoon xanthan gum into 1¾ cups (420 mL) water. Work in one 16 oz (454 g) box of cornstarch in stages, then up to another ½ cup by volume. Switch from a spoon to folding when you can lift the mass. Add starch a spoonful at a time if it sticks and water a teaspoon at a time if it crumbles. This combines particles with a thick, cohesive liquid. Compare it with plain oobleck , which falls apart readily at rest, and chia slime , where little hydrated seed coats remain visible.",
    "path": "guide/gels.html#seedless-starch-putty",
    "legacy": "gels--seedless-starch-putty"
  },
  {
    "title": "Guar gum",
    "chapter": "Gums & gels",
    "body": "Two very different results from one bean Guar is a galactomannan, a long chain of mannose sugars with galactose branches. Its many water-loving groups help it swell. Some pairs of hydroxyl groups can also bind borate. Hydrated guar · No added borate. Sprinkle 0.5 g plain food-grade guar into 100 mL cool water while whisking. Let it thicken, stirring occasionally until smooth. Compare with a 1 g sample if you want a heavier pour. Expect a slippery sauce that falls off the spoon. Powders sold as partially hydrolyzed fiber have shorter chains and may give very little thickness. Guar gum ratios and hydration . Cross-linked guar · Borate lab demonstration. In David Katz's classroom model , stir 0.5 g guar into 100 mL water until thickened, then stir in 5 mL of a technician-prepared saturated borax solution . Allow a minute or two for the gel to form. Follow lab precautions and use protective gloves and goggles. Saturated solution has a temperature-dependent concentration. Don't substitute a spoonful of dry powder. The second sample can stretch as a film, then break under a sudden tug. Guar grade and the amount of borate both matter. Rheology measurements show how dramatically the flow can change with formulation. Katz cites a Mattel materials scientist for this chemistry. See Mattel Slime for the toy's history.",
    "path": "guide/gels.html#guar-gum",
    "legacy": "gels--guar-gum"
  },
  {
    "title": "Alginate worms and blobs",
    "chapter": "Gums & gels",
    "body": "Adult-led demonstration · No borate · An outside that sets first Sodium alginate comes from brown algae. Calcium ions can bridge neighboring alginate chains. The instant a stream of thickened water touches a calcium bath, a skin forms around it. Leave the strand longer and calcium travels farther in. Colored liquid. Blend 2.0 g food-grade sodium alginate into 1 cup (240 mL) cold low-calcium water with a drop of food coloring. Distilled water works well. Let it hydrate until smooth and let foam disperse. Reserve a spoonful as a comparison. Clear bath. Wearing splash protection, an adult stirs 2.0 g food-grade calcium chloride into a separate 1 cup (240 mL) water until dissolved. Avoid eye contact. Dissolving the salt gives off heat. Let the bath cool. Don't use de-icer. Put plain rinse water in a third bowl. Shape. Use a squeeze bottle to trail a continuous line just over the bath for a worm. Pour from a spoon for a broad blob. Droplets give the small spheres commonly called popping boba. These pieces are choking hazards. Keep tools for the two solutions separate to avoid setting the whole bottle. Compare. After about 60 seconds lift a sample with a slotted spoon, rinse and press it with a spoon on a tray. Leave a second strand in the bath several minutes. Cut across each and compare the cores. Thick strands can still be liquid inside. If the first cup sets prematurely, check for hard water or a contaminated spoon. If everything disperses, check the bath and allow longer hydration. A calcium-rich filling dripped into alginate instead is called reverse spherification . The two methods put the ions on opposite sides of the skin. Based on the water control and timing in Science Buddies' spherification investigation and the alginate technique guide . These gels are distinct from expanding plastic water beads .",
    "path": "guide/gels.html#alginate-worms-and-blobs",
    "legacy": "gels--alginate-worms-and-blobs"
  },
  {
    "title": "Agar jelly and fluid gel",
    "chapter": "Gums & gels",
    "body": "Adult heat step · No borate · Brittle or spreadable Whisk 1 g plain powdered agar into 100 mL cold water in a small pan. Bring to a boil, stirring until dissolved according to the packet. Pour a shallow layer into a heatproof dish. Cool undisturbed until fully set and cold throughout. Crush jelly. Press with a spoon. Agar made from red algae tends to split into angular pieces. Draw a groove and see if it closes. Compare with springier gelatin . Fluid gel. Blend the cooled set jelly until smooth, adding a few drops of water if necessary. Now it can pipe through a wide opening or hold a ridge when swirled. Tiny gel fragments move past one another. Agar needs sufficient heat to hydrate. A gritty puddle suggests undissolved powder. Flakes and sweetened dessert mixes need different measures. Agar, fluid gels and gel sheets .",
    "path": "guide/gels.html#agar-jelly-and-fluid-gel",
    "legacy": "gels--agar-jelly-and-fluid-gel"
  },
  {
    "title": "Carrageenan",
    "chapter": "Gums & gels",
    "body": "Adult heat step · No borate · Compare wobble and fracture These red-seaweed polymers come in several families. For a side-by-side comparison, whisk 0.6 g iota carrageenan into 100 g cold dairy milk . Make a second portion with 0.6 g kappa carrageenan instead. Avoid if milk is an allergen. An adult heats each separately, stirring above 70 °C until fully hydrated according to its label. Pour into shallow heatproof dishes and cool completely. Compare by gently bending a strip with two spoons. Discard promptly after the comparison. Iota makes an elastic gel in the presence of calcium. Kappa often gives a firmer, more brittle break. Potassium favors its gel formation. Lambda mainly thickens. Substituting it in the same experiment usually leaves a liquid. Milk supplies ions and proteins that affect the result. Water alone may produce a very different texture. Commercial dessert mixes can contain several gums and salts.",
    "path": "guide/gels.html#carrageenan",
    "legacy": "gels--carrageenan"
  },
  {
    "title": "Elastic gum blends",
    "chapter": "Gums & gels",
    "body": "Adult heat step · No borate · A synergy experiment Try 0.5 g xanthan plus 0.5 g locust bean gum (carob bean gum) per 100 mL water. Combine the dry gums before dispersing in cool moving water. Heat above 90 °C while stirring to hydrate ordinary locust bean gum. Follow the specific grade's directions. Pour into a heatproof dish and let it cool completely. Compare with the same total weight of xanthan alone. The two gums can form an elastic gel together even though each mainly thickens alone. If the blend stays runny, check the temperature and that you used carob gum rather than carob flour. Guar and xanthan can also thicken each other, but a spoonable liquid is a more likely result. See Martin Lersch's Texture , especially the locust bean gum and synergy tables for the 1:1 pairing. The amounts here are a suggested comparison.",
    "path": "guide/gels.html#elastic-gum-blends",
    "legacy": "gels--elastic-gum-blends"
  },
  {
    "title": "Methylcellulose movie slime",
    "chapter": "Gums & gels",
    "body": "Prop effect · No borate · Slick, translucent drips A thickened liquid can give convincing trails of goo when it slides down a prop. Methylcellulose in special effects is one approach. Screen slime recipes also vary by production and even by shot. For a small prop test, try 1 g food-grade methylcellulose (E461) per 100 mL water. Choose a thickening grade whose label supports hot dispersion and cold hydration. An adult disperses it in a small portion of the water while hot, then stirs in the rest cold. Cover and chill as the supplier directs, often overnight. Test the cold liquid on a tilted washable plate. A low-viscosity grade may barely coat it. Keep it off people, faces and floors. Some grades form a gel when heated and loosen again on cooling, the reverse of an ordinary gelatin dessert. A clump in hot water may just have a dry center. Hydrate thoroughly before judging it. See grade-specific handling and Texture , methyl cellulose chapter .",
    "path": "guide/gels.html#methylcellulose-movie-slime",
    "legacy": "gels--methylcellulose-movie-slime"
  },
  {
    "title": "Self-siphoning gel",
    "chapter": "Gums & gels",
    "body": "Educator demonstration · High-molecular-weight polyethylene oxide (PEO, Polyox) Pour this liquid from one beaker into a lower one. Tilt the upper beaker upright while a thick stream still connects the two. For a moment the falling stream can pull more liquid up over the rim . Science World describes a demonstrator wetting 3–4 g of long-chain polymer powder with alcohol to disperse it, then mixing in 350–400 mL of water. Leave preparation to an equipped educator following the demonstration and chemical safety sheets. Alcohol is flammable and spilled polymer makes floors extremely slippery. A prepared siphoning-gel kit avoids handling solvent. Stretching the long chains lets tension travel along the thread of liquid. This resistance to being drawn out is called extensional viscosity . A liquid can be shear-thinning in a stirred cup and still resist stretching into a thin strand. Ordinary short-chain polyethylene glycol won't reliably perform the trick. Back to the encyclopedia",
    "path": "guide/self-siphoning-gel.html",
    "legacy": "gels--self-siphoning-gel"
  },
  {
    "title": "Soap slimes and soft doughs",
    "chapter": "Soap & soft doughs",
    "body": "Slime encyclopedia · Safety and first aid · Kitchen slimes For dough made with flour, salt or cornstarch and water, see salt dough and play dough . Lift a spoonful and watch what comes back down. Soap flakes can make a slow, slippery pour. Whipped foam leaves a mound of bubbles. Shampoo dough takes a print that gradually disappears. For a film that stretches between your hands and folds back into itself, see glue slimes . Use a tray and tools. An adult should prepare these small samples, supervise play and handle all heat, graters and powders. Use plain, nonmedicated, fragrance-free personal care products where possible. Skip laundry products, household cleaners and disinfectants. Even mild shampoo can irritate eyes and repeated soap exposure can cause dermatitis . Use spoons and spatulas to limit skin contact. Skip these materials if skin is irritated or players might put them in their mouths. Measurements are by volume. A tablespoon (tbsp) is about 15 mL, a teaspoon (tsp) about 5 mL. The recipes below adapt the linked activities for small trays. Formulas vary by brand, so watch the texture as you mix.",
    "path": "guide/soap.html#soap-slimes-and-soft-doughs",
    "legacy": "soap--soap-slimes-and-soft-doughs"
  },
  {
    "title": "Soap flake slime",
    "chapter": "Soap & soft doughs",
    "body": "An adult finely grates a plain bar of soap intended for skin. Look for actual soap such as sodium palmate or sodium cocoate on the label. Synthetic cleansing bars may disperse differently. Put 2 loosely filled tbsp soap shavings into a deep, heatproof container. Stir in 6 tbsp warm water . Let the flakes soften, stirring until the shavings disperse. Divide the mixture. Whisk one half until frothy. Leave the other covered and labeled overnight, out of reach of children and pets. Compare the fresh froth with the rested sample. The latter can turn into slippery ropes or a scoopable gel as it cools and the bubbles settle. Loosen a very firm batch with a teaspoon of water. If it stays watery, try slightly less water next time. The Picklebums soap flake activity describes both textures. Using shavings from a personal soap bar avoids confusion with powders from the laundry aisle.",
    "path": "guide/soap.html#soap-flake-slime",
    "legacy": "soap--soap-flake-slime"
  },
  {
    "title": "Clean mud",
    "chapter": "Soap & soft doughs",
    "body": "Also called ghost mud . Tear 8–10 sheets of plain toilet tissue into small pieces. Add 1 tbsp finely grated plain bath soap and 2 tbsp warm water . Mash with a spoon, adding more water one teaspoon at a time until the pulp holds a mound. If it weeps when pressed, tear in another sheet. As the tissue falls apart, its wet cellulose fibers catch on each other. You can press a scoop into a shape, then pull it apart to see the fibers. The soap gives it slip. This small trial uses the grated-soap option in Little Bins for Little Hands' clean mud . Keep the pulp out of sinks and toilets.",
    "path": "guide/soap.html#clean-mud",
    "legacy": "soap--clean-mud"
  },
  {
    "title": "Whipped soap foam",
    "chapter": "Soap & soft doughs",
    "body": "For bubble mountains, whisk 2 tbsp mild liquid foaming hand soap with 1 tbsp water in a deep bowl. Measure the liquid before it goes through the pump. Beat until a spoon leaves peaks. An adult can use a dedicated craft mixer with splash protection. If the bubbles collapse immediately, try less water. A creamy, low-lather wash may never hold a peak. In Asia Citro's foam activity , whipping creates most of the volume. A thin film of soapy water surrounds each pocket of air. As the liquid drains, the foam shrinks. You can whisk it back up during the session. Compare with fluffy glue slime , where a polymer gel holds the air.",
    "path": "guide/soap.html#whipped-soap-foam",
    "legacy": "soap--whipped-soap-foam"
  },
  {
    "title": "Soap jelly",
    "chapter": "Soap & soft doughs",
    "body": "This is a wobbly molded gel. It dents under a spoon and tears when pulled. In this version gelatin forms the network , while the body wash provides the lather. An adult sprinkles 1½ tsp unflavored powdered gelatin over 2 tbsp cold water in a heatproof bowl. Let it swell for five minutes. Add 4 tbsp hot water and stir until the granules disappear. Once lukewarm and still fluid, stir in 4 tbsp plain liquid body wash and ½ tsp vegetable glycerin gently to minimize bubbles. Never heat the wash. Pour into a shallow, lidded craft container. Label it clearly as soap, keep it separate from food and refrigerate for at least two hours until set. Keep the slab whole. Small candy-shaped pieces are easy to mistake for food. The jelly softens with warmth. If it never sets, check that the gelatin dissolved and that the wash didn't add too much liquid. Adapted from STEAM Powered Family's jelly soap .",
    "path": "guide/soap.html#soap-jelly",
    "legacy": "soap--soap-jelly"
  },
  {
    "title": "Shampoo slime dough",
    "chapter": "Soap & soft doughs",
    "body": "Stir 2 tbsp plain shampoo into 9 tbsp cornstarch with a spoon. The mixture starts out crumbly. Add up to 1½ tbsp water , a teaspoon at a time, folding thoroughly between additions. Stop when a scoop looks glossy and slowly slumps. If it spreads immediately into a puddle, fold in a little more starch. Drag the spoon through the batch and watch the furrow close. The wet starch provides much of the body. The thickness of the shampoo affects how far the dough pulls before breaking. This is a quarter batch of Citro's slime dough . Compare with plain oobleck to see what the shampoo changes.",
    "path": "guide/soap.html#shampoo-slime-dough",
    "legacy": "soap--shampoo-slime-dough"
  },
  {
    "title": "Conditioner and lotion dough",
    "chapter": "Soap & soft doughs",
    "body": "Mix 2 tbsp thick rinse-out conditioner or plain body lotion with 4 tbsp cornstarch . Press and fold with a spatula for several minutes. If still sticky, add starch a teaspoon at a time. If it cracks, add a few drops of the same conditioner or lotion. The creams wet and lubricate the powder, making a soft, moldable dough. Both conditioner dough and lotion dough go by cloud dough . Look for which ingredients follow the name. In slime shops, cloud dough often means a stretchy slime containing instant snow and soft clay.",
    "path": "guide/soap.html#conditioner-and-lotion-dough",
    "legacy": "soap--conditioner-and-lotion-dough"
  },
  {
    "title": "Shampoo and salt",
    "chapter": "Soap & soft doughs",
    "body": "Why does a two-ingredient shampoo slime sometimes turn watery? In some shampoos, the cleansing molecules arrange themselves into small clusters called micelles . Salt changes how these clusters pack and interact. As the salt level rises, the mixture can first get thicker, reach a peak and then thin again. Formulators call this the salt curve . For a spoon test, put 1 tsp ordinary shampoo in each of two small cups. Stir a few grains of table salt into just one. Once dissolved, tilt both cups together. Repeat once if needed. The shampoo may already be near its thickest point. Record whichever sample runs first. A thicker result can still pour and wash away. Salt won't activate PVA glue .",
    "path": "guide/soap.html#shampoo-and-salt",
    "legacy": "soap--shampoo-and-salt"
  },
  {
    "title": "After play",
    "chapter": "Soap & soft doughs",
    "body": "Discard used batches after one session. Wipe up slippery spills promptly. Scoop solids into the trash, absorb leftover liquid with paper towels, then wash tools and hands. Keep mixtures out of storm drains and off walking surfaces. See first aid for splashes or irritation.",
    "path": "guide/soap.html#after-play",
    "legacy": "soap--after-play"
  },
  {
    "title": "Color, light, sound and motion",
    "chapter": "Color & effects",
    "body": "Slime encyclopedia · Glue bases · Textures · Safety A slime can be both bingsu and galaxy . One name tells you what makes the crunch. The other tells you what the swirl looks like. Start with a small sample of a working base and keep some plain for comparison. Use the precautions for your base. The glue recipes here are for adults, with splash goggles, protective gloves and dedicated tools. Most contain borates. For color alone, a drop in the water for oobleck works too. Choose ready-colored glues or products specifically intended for slime. Skip loose airborne pigments, sharp glitter, metal shavings and opened glow sticks . They can contain glass. Keep add-ins out of mouths and drains.",
    "path": "guide/effects.html#color-light-sound-and-motion",
    "legacy": "effects--color-light-sound-and-motion"
  },
  {
    "title": "Marbled, rainbow and galaxy",
    "chapter": "Color & effects",
    "body": "Tint. Put a drop of food coloring into each of two small batches of glue before activation. Try blue and yellow. White glue scatters light and gives pastels. Clear glue shows transparent bands. Too much color can stain. Marble. Activate each batch separately. Roll equal amounts into ropes, twist together once, then coil flat. Stretch into a wide ribbon. Look for thin lines of green along the boundaries. Stop early to keep the veins visible. Rainbow or unicorn. Line up more colors in parallel. Use pink, lavender and a pale turquoise for a common unicorn palette. A final fold gives stripes. Repeated folds give one mixed shade, sometimes gray or brown. Galaxy. Start with a double portion of dark slime. Twist thinner streaks of violet, blue or pink around it. Add a strand of prepared silver glitter slime to make points of reflected light. A thin sheet held over white paper reveals colors that disappear in a thick ball. Rainbow example · Galaxy example",
    "path": "guide/effects.html#marbled-rainbow-and-galaxy",
    "legacy": "effects--marbled-rainbow-and-galaxy"
  },
  {
    "title": "Avalanche",
    "chapter": "Color & effects",
    "body": "Lay about 60 mL tinted clear slime in a transparent tub. Gently spread a similar amount of white slime on top. Close the tub without folding the layers. Look through the side after an hour and again the next day. The white layer may send fingers down into the clear layer as the gels slowly flow. If the boundary barely moves, try softer bases next time. Different densities and flow rates change the pattern. A related iceberg slime puts fluffy slime on top. As the surface dries it can form a skin that cracks when pressed. Keep this a small, single-session comparison if leaving the top exposed. Discard a dirty sample. The process is irreversible. Layer order, time and iceberg variation . Quantities above are suggested for a small viewing tub.",
    "path": "guide/effects.html#avalanche",
    "legacy": "effects--avalanche"
  },
  {
    "title": "Glitter, metallic and pearl",
    "chapter": "Color & effects",
    "body": "Glitter gives separate flashes. A metallic or pearlescent base gives broad, moving highlights as reflective particles line up in a folded sheet. Stretch it under a desk light, then turn the light off. The flashes disappear immediately. Elmer's glitter recipe starts with 6 US fl oz (177 mL) of its glitter glue. Mix in ½ tablespoon (1½ teaspoons) baking soda. Gradually stir in up to 1¼ tablespoons (about 19 mL) of compatible contact solution and knead when it gathers. Follow your bottle if its instructions differ. For metallic swirl , one maker blends 1 fl oz (30 mL) silver or gold glue with enough clear glue to reach ½ cup (120 mL). Use mutually compatible glues and their recommended activator. An opaque white base may hide the shine. For pearl , start with premixed pearlescent slime glue.",
    "path": "guide/effects.html#glitter-metallic-and-pearl",
    "legacy": "effects--glitter-metallic-and-pearl"
  },
  {
    "title": "Glow and fluorescence",
    "chapter": "Color & effects",
    "body": "Both can appear luminous. The useful test is what happens when the light goes out. Effect What to try What you should see Phosphorescent , glow in the dark Expose a thin sheet of glow slime to a bright room light as directed on the glue label, then shade it A fading afterglow as the pigment releases stored energy Fluorescent , black-light slime See the tonic-water oobleck demonstration . It uses tonic water containing quinine in place of water Quinine emits blue light under suitable illumination. The visible emission stops almost immediately when excitation stops For Elmer's glow slime , mix 5 US fl oz (148 mL) glow glue with ½ tablespoon baking soda , then gradually work in 1 tablespoon (15 mL) of compatible contact solution . Fold and knead. Dark dye can mask the glow. Zinc sulfide appears in an older classroom formula. Leave loose chemicals to the lab. Never add acid to a glow mixture. For a home activity, use visible-light charging. UV exposure can injure eyes and skin . Avoid looking into lamps, shining them on people or using germicidal lights.",
    "path": "guide/effects.html#glow-and-fluorescence",
    "legacy": "effects--glow-and-fluorescence"
  },
  {
    "title": "Heat and sunlight",
    "chapter": "Color & effects",
    "body": "Both effects use colorants that respond to their surroundings. For play, choose ready-made color-changing slime or a slime-grade color-changing glue and compatible activator. Use two pieces from the same batch. Thermochromic or mood slime . Warm one sealed piece between your hands and leave one on the table. Swap them and see whether the shades reverse. If the pigment changes from blue to clear over a yellow base, green can turn to yellow. The pigment's transition temperature must fall within the range you can reach safely. Don't heat slime. Thermochromic example . Photochromic , UV or sun slime . Cover half the sample with an opaque card and briefly expose the rest to daylight outside. Bring it inside and lift the card. Look for two shades and time how long the line lasts. Window glass can weaken the effect. Unlike glow slime, these pigments change which colors they absorb. Sun-activated example . See also silicone putties with light and color effects .",
    "path": "guide/effects.html#heat-and-sunlight",
    "legacy": "effects--heat-and-sunlight"
  },
  {
    "title": "Magnetic slime",
    "chapter": "Color & effects",
    "body": "Specialist demonstration. In Science Buddies' example , iron filings are distributed through finished glue slime. Black magnetic iron oxide is another approach. A magnet pulls on the particles, which drag the slow-flowing gel along. A shallow ridge rises first, followed by a slow reach toward the magnet. A stiff batch may barely move. Loose filings can cut, fine powders can become airborne and strong magnets can pinch, shatter or cause severe internal injuries if swallowed. Keep them away from children, pets and implanted medical devices. For observation use a sealed demonstration sample, keep the magnet outside and account for it afterward. Suspected magnet swallowing is an emergency .",
    "path": "guide/magnetic-slime.html",
    "legacy": "effects--magnetic-slime"
  },
  {
    "title": "Popping, bubble and noise slime",
    "chapter": "Color & effects",
    "body": "Try three sounds with one sample of thick and glossy slime . Click — Press a gloved fingertip straight down, then lift it quickly. The smooth surface briefly seals around the finger. Bubble pop — Stretch a broad film over a mound on a tray and press its edges down to trap a pocket of air. Flatten the pocket with a spatula. Do not use your mouth or a straw. Noise putty — Press a blob loosely into a snug open cup. Push down one side to let trapped air escape in bursts around the rim. See Gak . Repeated folds trap smaller bubbles and make a pale, inflated mass. Let it rest in a closed tub with space to expand. For crackles from solid inclusions, see floam, bingsu and snow fizz .",
    "path": "guide/effects.html#popping-bubble-and-noise-slime",
    "legacy": "effects--popping-bubble-and-noise-slime"
  },
  {
    "title": "Fizzing volcano slime",
    "chapter": "Color & effects",
    "body": "Adult demonstration. A published volcano slime combines white school glue and baking soda with vinegar and a borate-containing lens solution in an open vessel on a tray. The acid reacts with bicarbonate to release carbon dioxide. Foaming can push the mixture over the rim while the glue starts to gel. Too much acid can weaken the borate network. The bubbles alone don't activate glue. To isolate the fizz, sprinkle a small pinch of baking soda across a spoonful of plain oobleck and add a few drops of food vinegar on a tray. Watch where each bubble starts. Discard the sample afterward. Keep gas-producing mixtures open, use splash protection and never add vinegar to an unknown slime or a cleaning product.",
    "path": "guide/effects.html#fizzing-volcano-slime",
    "legacy": "effects--fizzing-volcano-slime"
  },
  {
    "title": "Scented slime",
    "chapter": "Color & effects",
    "body": "A scented batch may be sold as birthday cake, coffee or a fruit smoothie. The scent doesn't tell you whether the base contains snow, clay or beads. For the effect, use a premade scented product labeled for play. Skip fragrance if anyone is sensitive. Don't add perfume, food scraps or concentrated essential oils . Keep food-lookalike slime clearly labeled and separate from food. Back to the encyclopedia",
    "path": "guide/effects.html#scented-slime",
    "legacy": "effects--scented-slime"
  },
  {
    "title": "Commercial slimes and bouncing putties",
    "chapter": "Toys & history",
    "body": "Slime encyclopedia · Safety and cleanup · Factory process How quickly does a ball lose its shape on a tray? Ooz Ball could bounce and still spread into a puddle almost immediately. Silly Putty gives you time to bounce it again and again before it sags. Even toys that look alike on the first bounce can behave differently a minute later. Look for Start here What gives it body A high bounce and very slow flow Silly Putty and special effects A silicone network Cold, jiggly drips Mattel Slime and playset oozes Guar and borate in the original Mattel toy A bright green splat Television slime Food mixtures or thickened water Noisy squishes or clusters of tiny foam beads Gak and Floam A cohesive gel, with beads in the second case Fine webs or a glowing slush Ooz Ball and Instant Glop A filled putty or swollen polymer particles A shape that crumbles when sliced Kinetic Sand Grains held together by silicone The patents and historical chemistry handouts below document materials and experiments. They don't establish the full recipe for a current retail product. Use the handling guide and current package warnings for play. Leave hot silicone synthesis, loose effect powders and industrial preservatives to specialists.",
    "path": "guide/commercial.html#commercial-slimes-and-bouncing-putties",
    "legacy": "commercial--commercial-slimes-and-bouncing-putties"
  },
  {
    "title": "Silly Putty",
    "chapter": "Toys & history",
    "body": "Why it bounces and flows. A ball hits a hard surface so briefly that the links between its silicone chains barely have time to rearrange. The network stores energy as the ball squashes, then releases it on the rebound. A quick tug can snap a strand. Pull gently over several seconds and the links can exchange partners as the strand lengthens. Even the putty's own weight will flatten it given enough time. This combination of elastic recovery and flow is called viscoelasticity . The material is a borosilicone . Its long chains are largely polydimethylsiloxane (PDMS), with alternating silicon and oxygen atoms along the backbone. Boron forms temporary junctions between chains. Louis Bloomfield's experiments and model explain how those junctions can be strong at any instant yet continually rearrange. Compare oobleck , where a dense crowd of starch grains resists sudden movement.",
    "path": "guide/silly-putty.html",
    "legacy": "commercial--silly-putty"
  },
  {
    "title": "From wartime research to a plastic egg",
    "chapter": "Toys & history",
    "body": "1943 — Rob Roy McGregor and Earl Warrick filed US patent 2,431,878 for Corning Glass Works on treating dimethyl silicone with boric oxide. In Example 4, a ball dropped 60 inches rebounded 53 inches, yet the material still flowed at room temperature. 1944 — James Wright at General Electric filed US patent 2,541,851 on bouncing putties. Several teams were exploring rubber substitutes during World War II. The very trait that made a lasting rubber part impractical, slow deformation under load, became a play feature. 1949–50 — Toy shop owner Ruth Fallgatter showed the material to advertising consultant Peter Hodgson. He marketed one-ounce portions as Silly Putty in plastic eggs for Easter 1950. A New Yorker story that August helped turn the novelty into a hit. See the Science History Institute's account and The Strong's toy history .",
    "path": "guide/silly-putty.html#from-wartime-research-to-a-plastic-egg",
    "legacy": "commercial--from-wartime-research-to-a-plastic-egg"
  },
  {
    "title": "How the bouncing gum was made",
    "chapter": "Toys & history",
    "body": "Wright's patent gives several approaches. Example 3 illustrates the work involved in making and finishing the gum. Form the network. Wright reported 500 parts by weight of dimethyl silicone, 35 parts of a boron source he called pyroboric acid and 5 parts of ferric chloride hexahydrate as a catalyst. At 150 °C with continuous stirring, the mixture stiffened in about six hours. Finish the reaction. Wright described a further 18 hours in an oven. A powerful stirrer that scraped the vessel walls could shorten the process and eliminate the transfer. Vessel shape, batch size and stirring all affected the process. Adjust the feel. Small additions of oleic acid softened the putty and reduced bounce. Glycerine could increase recovery. About 15% mineral filler such as lithopone gave it the appearance of window putty. The patent also discusses silica and other fillers. Those details describe one historical process. Crayola's current product range includes original, metallic, scented and glow versions. A school glue and borax putty can demonstrate the slow stretch and quick snap, but its water-based gel dries out and won't reproduce the silicone chemistry. Try a time comparison. Roll two equal balls of purchased putty. Drop one from just above a clean tray and watch the rebound. Leave the other on the tray and compare its width after one, five and fifteen minutes. Another classic trick relies on ink transfer. A strip of putty pressed onto some newspaper inks picks up a mirror image that distorts as you stretch it. Use scrap paper since inks vary.",
    "path": "guide/silly-putty.html#how-the-bouncing-gum-was-made",
    "legacy": "commercial--how-the-bouncing-gum-was-made"
  },
  {
    "title": "Special effect putties",
    "chapter": "Toys & history",
    "body": "Crazy Aaron's FAQ identifies silicone as the base of Thinking Putty. Its variants show how the same type of base can provide very different play experiences. Variant What changes Liquid Glass A transparent putty makes the air bubbles trapped by folding particularly easy to see. Heat-sensitive putty Thermochromic color changes with warmth. Compare a hand-warmed strip with a piece left on the tray. Glow putty A phosphorescent additive stores energy from light and slowly releases it as visible light in the dark. Zinc sulfide is one historical example in slime demonstrations. Modern pigment blends vary. Magnetic putty A magnetic component lets the mass respond to a nearby magnet. This product includes a strong magnet. Skip it around children. Suspected magnet ingestion needs immediate medical attention .",
    "path": "guide/special-effect-putties.html",
    "legacy": "commercial--special-effect-putties"
  },
  {
    "title": "Mattel Slime",
    "chapter": "Toys & history",
    "body": "Wham-O's Super Stuff , a pink stretchy play material, appeared a decade before Mattel introduced its neon green Slime in miniature trash cans in 1976, according to The Strong . A signature trick was letting a long, cool rope of Slime ooze between the fingers. How it gelled. Chemist David Katz's account credits Mattel's Maki Papavasiliou with identifying the original material as a reversible guar gum and borax gel. Guar, a long-chain carbohydrate from a bean, thickens as it hydrates in water. Borate then forms reversible links between pairs of hydroxyl groups on the chains . The result can stretch into a film and also flow back together. See guar gum for a small-scale comparison.",
    "path": "guide/mattel-slime.html",
    "legacy": "commercial--mattel-slime"
  },
  {
    "title": "Licensed toy slimes",
    "chapter": "Toys & history",
    "body": "The toy around the slime often explains its texture. A playset needs goo that drains through an opening yet clings long enough to cover a figure. The Strong and Katz's historical survey document examples without establishing identical formulas for all of them. Horde Slime Pit poured slime over captured Masters of the Universe figures. Ecto-Plazm was Kenner's purple ooze for The Real Ghostbusters toys. Retromutagen Ooze put the fictional mutagen from Teenage Mutant Ninja Turtles in a play container. Playmates also sold Toxic Waste for Toxic Crusaders . Weird Ball Sludge came in yellow, purple and green. Mattel's own pink Slime with plastic worms shows how early toy makers experimented with mix-ins.",
    "path": "guide/licensed-toy-slimes.html",
    "legacy": "commercial--licensed-toy-slimes"
  },
  {
    "title": "Television slime",
    "chapter": "Toys & history",
    "body": "On the Canadian show You Can't Do That on Television , saying “I don't know” could trigger a shower of green slime. Director Dana Calderwood recalls how the gag spread to other Nickelodeon shows. Double Dare host Marc Summers described one mix of vanilla pudding, oatmeal, applesauce and green food coloring. That mixture was meant to pour and splatter. The Gak toy could stretch in the hand. In Britain, shows such as Noel's House Party used gunge tanks. One commercial gunge powder uses hydroxyethyl cellulose to thicken water. For a related prop effect, try methylcellulose movie slime on a tray. Keep homemade mixtures off people and floors.",
    "path": "guide/television-slime.html",
    "legacy": "commercial--television-slime"
  },
  {
    "title": "Gak and Floam",
    "chapter": "Toys & history",
    "body": "Gak, Flubber and noise putty. Push a cohesive blob into a snug tub and it can seal air underneath. Air escaping in bursts around the edges makes the familiar rude sound. Katz describes Mattel's Nickelodeon Gak Splat as a guar-based material thick enough to stretch and snap, yet cool and runny compared with silicone putty. Cap Toys' Flubber was stiffer. Katz also describes Solar Gak , a glow variant. The terms gak and flubber are now used for homemade glue gels too. Floam . Tiny foam beads turn a sticky binder into a lightweight mass that can coat objects or hold a rough shape. With fewer beads, stretchy gel dominates. With many beads, the grains rub against each other as you squeeze. This homemade analogue uses a glue gel to hold polystyrene beads together. Loose beads are choking hazards.",
    "path": "guide/gak-and-floam.html",
    "legacy": "commercial--gak-and-floam"
  },
  {
    "title": "Ooz Ball",
    "chapter": "Toys & history",
    "body": "Ritam's Ooz Ball bounced, stretched into webs and quickly settled into a puddle. A company representative told Katz that its thirteen ingredients included a talc base. Katz's separate experiment uses white glue, water, lotion, talc and borate to imitate the feel. The original binder remains unspecified. Avoid dispersing loose talc for play.",
    "path": "guide/ooz-ball.html",
    "legacy": "commercial--ooz-ball"
  },
  {
    "title": "Instant Glop",
    "chapter": "Toys & history",
    "body": "Mattel's Mad Scientist Glowing Glop paired a superabsorbent polymer with a phosphorescent zinc sulfide powder. Water swelled the polymer particles into a mass of tiny gels that felt like wet slush. Historical reference only. Keep expanding water beads away from children. Swallowed beads can block the intestine.",
    "path": "guide/instant-glop.html",
    "legacy": "commercial--instant-glop"
  },
  {
    "title": "Kinetic Sand",
    "chapter": "Toys & history",
    "body": "This relative of putty holds a clean edge when molded, then breaks into soft clumps. Katz's 2014 account of Waba Fun's product reports 98% fine sand and 2% PDMS. Coating the grains with a little silicone lets them cohere while they slide past one another. In sand slime , a continuous slime base stretches around scattered grains.",
    "path": "guide/kinetic-sand.html",
    "legacy": "commercial--kinetic-sand"
  },
  {
    "title": "Factory-made wet slime",
    "chapter": "Toys & history",
    "body": "Perry Romanowski's manufacturing account describes one way to make a water-rich polyvinyl alcohol and borate toy slime. See the lab version for the underlying gel. Specify the texture. Small trial batches establish how the slime should pour, stretch, look and smell. The plant checks incoming materials against specifications. Prepare the base. In a temperature-controlled steel mixing tank, water and polyvinyl alcohol are heated and stirred to dissolve the polymer. Colorants, preservatives and other additives join the mix. Control when it gels. Borate can be mixed into the batch. If the gel would be difficult to pump, the manufacturer can delay that step until the liquid reaches the tub. Check and pack. Staff check samples for viscosity, pH, color and odor. Filling heads meter portions into tubs, which are capped and labeled. Inspectors check fill weight and lid seals. Evaluate storage. Stability and preservation tests check how the product changes over time and whether microbes can grow. A freshly mixed home batch has no comparable shelf-life data. Back to the encyclopedia",
    "path": "guide/factory-made-wet-slime.html",
    "legacy": "commercial--factory-made-wet-slime"
  },
  {
    "title": "How slime behaves",
    "chapter": "Slime science",
    "body": "Slime encyclopedia · Ingredient guide · Compare batches A quick tug can break a strand that will stretch across a table if you take your time. In other slimes the same quick motion can briefly lock solid particles together. To tell what's happening, look at what moves and how long it has to move .",
    "path": "guide/science.html#how-slime-behaves",
    "legacy": "science--how-slime-behaves"
  },
  {
    "title": "Four things to look for",
    "chapter": "Slime science",
    "body": "Observation Useful term What's happening A spoon moves freely until you try to stir faster Shear thickening In concentrated oobleck , the resistance to flow rises sharply as grains push against one another. A sudden impact can even jam a region. A thick liquid becomes easier to spread as you stir Shear thinning In xanthan goo , chains can orient in the flow, lowering the apparent viscosity. A strand pulls back a little when released but gradually sags Viscoelasticity The network in glue slime both stores energy like a spring and loses energy through flow. A pool creeps wider under its own weight Creep Under a sustained load, even a ball of bouncing putty can slowly change shape. Viscosity measures resistance to flow. In a simple shear test, layers of material slide past one another. Their relative speed per distance across the layers is the shear rate. The ratio of shear stress to shear rate gives the apparent viscosity. A Newtonian liquid like water has essentially constant viscosity as you change this rate at a fixed temperature. A non-Newtonian material can depart from that behavior in more than one way. Pulling a strand stretches material along its length. That is a different test from shearing it. A snap under a quick pull, or a bounce, doesn't by itself prove shear thickening. Self-siphoning gel is a good illustration. It thins under shear but resists being drawn into a thread. Relaxation time is a useful way to think about stretch and bounce. Push elastically connected chains out of shape and hold them there. As temporary junctions rearrange, the initial stress fades. A collision much shorter than that relaxation time feels elastic. During a long, slow pull the chains can find new arrangements. Bloomfield's silicone study illustrates this transition. Cornell's oobleck experiments show another route to resisting sudden motion.",
    "path": "guide/science.html#four-things-to-look-for",
    "legacy": "science--four-things-to-look-for"
  },
  {
    "title": "Ingredient guide",
    "chapter": "Slime science",
    "body": "Ingredient or label Job Watch for PVOH, PVA, PVAc Long chains give a glue gel its stretch Alcohol and acetate polymers share a confusing abbreviation. Borax, boric acid, sodium borate Supply forms of boron that can yield temporary bridges in compatible bases Available borate depends on pH. A powder-free activator can still contain borates. Water Dissolves, dilutes, suspends or swells ingredients Cold water keeps starch grains intact. Heating changes them. Too much water can weaken a glue network. Baking soda Adjusts pH in lens-solution recipes Baking powder contains additional ingredients. Neither supplies borate by itself. Glycerin or glycerol Holds moisture and can soften a starch and glue dough Excess can leave a slick or sticky film. It doesn't preserve a homemade batch. Guar and xanthan Thicken water at low concentrations Guar can also cross-link with borate. Alginate and calcium Form a skin where two liquids meet Hard water can start the reaction before you want it. Gelatin , agar Build networks on cooling Gelatin is animal protein. Agar is a seaweed carbohydrate and usually fractures more cleanly. Mucilage Forms the wet halo around seeds The seeds stay in the slime. Allow time for water uptake. Shaving foam Introduces air bubbles The extra volume fades. Foam beads remain solid inclusions. Soft clay Adds body, reduces gloss and makes a spread hold ridges Air-dry clay can stiffen a batch left open. Instant snow Absorbs water into many small swollen particles Dry imitation snow flakes give snow fizz instead. Surfactants Help bubbles form and can assemble into clusters that thicken a liquid Salt affects some shampoo systems and thins others. PDMS Silicone polymer used in bouncing putty and to coat sand Different networks and fillers create very different toys.",
    "path": "guide/science.html#ingredient-guide",
    "legacy": "science--ingredient-guide"
  },
  {
    "title": "Compare two batches",
    "chapter": "Slime science",
    "body": "A simple way to compare slime textures is to change one ingredient in a split batch. Follow the handling guide for both samples. Use a washable tray, a ruler, a timer and separate tools. Set up. Put 30 mL of one plain base in each of two cups. Label them A and B. Leave A plain. Fold 1 teaspoon of soft modeling clay into B. Fold A the same number of times. Let both rest covered for the same ten minutes. Spread. Measure 1 tablespoon of each finished sample. Release them side by side on a level tray. Measure each puddle across two directions at right angles after one minute. Average those two widths. If the samples barely move, measure again at five minutes. Stretch. Form similar short ropes with the same initial length. Draw the ends apart the same distance over five seconds, then try over one second using fresh portions. Note the first thin spot, recoil or tear. Keep the motion low over the tray and away from faces. Repeat. Run three trials if possible. Note temperature, rest time and any change in the sample after stretching. A result that changes with every fold may be telling you about trapped air or warming. Interpret. A smaller spread means the sample held its shape longer under these conditions. This test doesn't give a numerical viscosity. Try a different pair next time, such as equal volumes of jelly and icee . Sample Base and actual additions Rest time Mean width after 1 min Slow pull Fast pull A B The spread comparison adapts Science Buddies' slime experiment . The Royal Society of Chemistry suggests comparing slow and sharp pulls. For oobleck, use the spoon test in place of a rope test. Back to the encyclopedia",
    "path": "guide/science.html#compare-two-batches",
    "legacy": "science--compare-two-batches"
  }
]
const bookmarks = {
  "README": "guide/about.html",
  "safety": "guide/safety.html",
  "glue": "guide/glue.html",
  "textures": "guide/textures.html",
  "kitchen": "guide/kitchen.html",
  "gels": "guide/gels.html",
  "soap": "guide/soap.html",
  "effects": "guide/effects.html",
  "commercial": "guide/commercial.html",
  "science": "guide/science.html",
  "README--the-slime-encyclopedia": "guide/about.html#the-slime-encyclopedia",
  "README--find-a-chapter": "guide/about.html#find-a-chapter",
  "README--choose-by-ingredients": "guide/about.html#choose-by-ingredients",
  "README--slime-name-index": "guide/about.html#slime-name-index",
  "README--about-the-reference": "guide/about.html#about-the-reference",
  "safety--choosing-handling-and-storing-slime": "guide/safety.html#choosing-handling-and-storing-slime",
  "safety--choose-for-the-player": "guide/safety.html#choose-for-the-player",
  "safety--salt-dough-safety": "guide/safety.html#salt-dough-safety",
  "safety--at-the-table": "guide/safety.html#at-the-table",
  "safety--if-something-goes-wrong": "guide/safety.html#if-something-goes-wrong",
  "safety--cleanup-and-storage": "guide/safety.html#cleanup-and-storage",
  "glue--glue-slime-and-activators": "guide/glue.html#glue-slime-and-activators",
  "glue--what-pva-means": "guide/glue.html#what-pva-means",
  "glue--choosing-an-activator": "guide/glue.html#choosing-an-activator",
  "glue--school-glue-and-borax": "recipes/classic-white-slime.html",
  "glue--bottled-activator": "recipes/two-ingredient-glue-slime.html",
  "glue--contact-lens-solution": "recipes/contact-solution-slime.html",
  "glue--clear-slime": "guide/glue.html#clear-slime",
  "glue--liquid-starch": "guide/liquid-starch.html",
  "glue--cornstarch-and-glue": "guide/glue.html#cornstarch-and-glue",
  "glue--polyvinyl-alcohol-lab-slime": "guide/polyvinyl-alcohol-lab-slime.html",
  "glue--soluble-film-slime": "guide/soluble-film-slime.html",
  "glue--troubleshooting": "guide/glue.html#troubleshooting",
  "textures--a-field-guide-to-slime-textures": "guide/textures.html#a-field-guide-to-slime-textures",
  "textures--smooth-bases": "guide/textures.html#smooth-bases",
  "textures--classic-white-and-clear": "guide/textures.html#classic-white-and-clear",
  "textures--thick-and-glossy": "recipes/thick-and-glossy-slime.html",
  "textures--jiggly-and-water-slime": "guide/textures.html#jiggly-and-water-slime",
  "textures--foam-and-clay": "guide/textures.html#foam-and-clay",
  "textures--fluffy-slime": "recipes/fluffy-slime.html",
  "textures--slay-and-butter": "guide/textures.html#slay-and-butter",
  "textures--instant-snow": "guide/textures.html#instant-snow",
  "textures--jelly-and-icee": "guide/textures.html#jelly-and-icee",
  "textures--cloud-slime": "recipes/cloud-slime.html",
  "textures--cloud-cream-and-cloud-dough": "guide/textures.html#cloud-cream-and-cloud-dough",
  "textures--crunchy-slime": "guide/textures.html#crunchy-slime",
  "textures--floam": "guide/textures.html#floam",
  "textures--jelly-cubes": "recipes/jelly-cube-slime.html",
  "textures--bingsu-and-snow-fizz": "guide/textures.html#bingsu-and-snow-fizz",
  "textures--bead-slimes": "guide/textures.html#bead-slimes",
  "textures--sand-and-stone": "recipes/sand-slime.html",
  "textures--hybrids-and-kits": "guide/textures.html#hybrids-and-kits",
  "textures--texture-troubleshooting": "guide/textures.html#texture-troubleshooting",
  "kitchen--oobleck-and-kitchen-slimes": "guide/kitchen.html#oobleck-and-kitchen-slimes",
  "kitchen--before-you-mix": "guide/kitchen.html#before-you-mix",
  "kitchen--oobleck": "recipes/oobleck.html",
  "kitchen--other-starch-ooblecks": "guide/kitchen.html#other-starch-ooblecks",
  "kitchen--cooked-starch-goo": "recipes/cooked-starch-goo.html",
  "kitchen--condensed-milk-slime": "recipes/condensed-milk-slime.html",
  "kitchen--pudding-putty": "recipes/pudding-putty.html",
  "kitchen--salt-dough-and-play-dough": "guide/kitchen.html#salt-dough-and-play-dough",
  "kitchen--seed-and-fiber-slimes": "guide/kitchen.html#seed-and-fiber-slimes",
  "kitchen--chia-seed-slime": "guide/kitchen.html#chia-seed-slime",
  "kitchen--basil-seed-slime": "recipes/basil-seed-slime.html",
  "kitchen--flaxseed-slime": "recipes/flaxseed-slime.html",
  "kitchen--psyllium-slime": "recipes/psyllium-slime.html",
  "kitchen--gelatin-slime": "recipes/gelatin-slime.html",
  "kitchen--candy-slimes": "guide/kitchen.html#candy-slimes",
  "kitchen--marshmallow-creme-slime": "recipes/marshmallow-creme-slime.html",
  "kitchen--marshmallow-slime": "recipes/marshmallow-slime.html",
  "kitchen--gummy-candy-slime": "recipes/gummy-candy-slime.html",
  "kitchen--taffy-and-fruit-chews": "guide/kitchen.html#taffy-and-fruit-chews",
  "gels--gums-gels-and-movie-goo": "guide/gels.html#gums-gels-and-movie-goo",
  "gels--xanthan-gum": "recipes/xanthan-gum-slime.html",
  "gels--seedless-starch-putty": "recipes/seedless-starch-putty.html",
  "gels--guar-gum": "recipes/guar-gum-slime.html",
  "gels--alginate-worms-and-blobs": "recipes/alginate-worms-and-blobs.html",
  "gels--agar-jelly-and-fluid-gel": "guide/gels.html#agar-jelly-and-fluid-gel",
  "gels--carrageenan": "guide/gels.html#carrageenan",
  "gels--elastic-gum-blends": "recipes/xanthan-and-locust-bean-gel.html",
  "gels--methylcellulose-movie-slime": "recipes/methylcellulose-movie-slime.html",
  "gels--self-siphoning-gel": "guide/self-siphoning-gel.html",
  "soap--soap-slimes-and-soft-doughs": "guide/soap.html#soap-slimes-and-soft-doughs",
  "soap--soap-flake-slime": "guide/soap.html#soap-flake-slime",
  "soap--clean-mud": "recipes/clean-mud.html",
  "soap--whipped-soap-foam": "recipes/whipped-soap-foam.html",
  "soap--soap-jelly": "recipes/soap-jelly.html",
  "soap--shampoo-slime-dough": "recipes/shampoo-slime-dough.html",
  "soap--conditioner-and-lotion-dough": "guide/soap.html#conditioner-and-lotion-dough",
  "soap--shampoo-and-salt": "recipes/shampoo-and-salt.html",
  "soap--after-play": "guide/soap.html#after-play",
  "effects--color-light-sound-and-motion": "guide/effects.html#color-light-sound-and-motion",
  "effects--marbled-rainbow-and-galaxy": "guide/effects.html#marbled-rainbow-and-galaxy",
  "effects--avalanche": "guide/effects.html#avalanche",
  "effects--glitter-metallic-and-pearl": "guide/effects.html#glitter-metallic-and-pearl",
  "effects--glow-and-fluorescence": "guide/effects.html#glow-and-fluorescence",
  "effects--heat-and-sunlight": "guide/effects.html#heat-and-sunlight",
  "effects--magnetic-slime": "guide/magnetic-slime.html",
  "effects--popping-bubble-and-noise-slime": "recipes/bubble-pop-slime.html",
  "effects--fizzing-volcano-slime": "recipes/fizzing-oobleck.html",
  "effects--scented-slime": "guide/effects.html#scented-slime",
  "commercial--commercial-slimes-and-bouncing-putties": "guide/commercial.html#commercial-slimes-and-bouncing-putties",
  "commercial--silly-putty": "guide/silly-putty.html",
  "commercial--from-wartime-research-to-a-plastic-egg": "guide/silly-putty.html#from-wartime-research-to-a-plastic-egg",
  "commercial--how-the-bouncing-gum-was-made": "guide/silly-putty.html#how-the-bouncing-gum-was-made",
  "commercial--special-effect-putties": "guide/special-effect-putties.html",
  "commercial--mattel-slime": "guide/mattel-slime.html",
  "commercial--licensed-toy-slimes": "guide/licensed-toy-slimes.html",
  "commercial--television-slime": "guide/television-slime.html",
  "commercial--gak-and-floam": "guide/gak-and-floam.html",
  "commercial--ooz-ball": "guide/ooz-ball.html",
  "commercial--instant-glop": "guide/instant-glop.html",
  "commercial--kinetic-sand": "guide/kinetic-sand.html",
  "commercial--factory-made-wet-slime": "guide/factory-made-wet-slime.html",
  "science--how-slime-behaves": "guide/science.html#how-slime-behaves",
  "science--four-things-to-look-for": "guide/science.html#four-things-to-look-for",
  "science--ingredient-guide": "guide/science.html#ingredient-guide",
  "science--compare-two-batches": "guide/science.html#compare-two-batches"
}
