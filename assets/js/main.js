// ── Stone Data — with verified real Pexels & Unsplash photography ─────────────
// Sources: Pexels (pexels.com/license) · Unsplash (unsplash.com/license)
// All images are free for commercial use; no attribution legally required.
const stones = [
  // ── INDIAN MARBLE ──────────────────────────────────────────────────────────
  {
    id: 1, category: 'indian',
    name: 'Makrana / Pure White Marble', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Honed'],
    desc: 'Classic Rajasthan white marble for luxury flooring and export slabs.',
    img: 'https://images.pexels.com/photos/4709431/pexels-photo-4709431.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#f0ece3 0%,#e5e0d5 50%,#d8d2c5 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 2, category: 'indian',
    name: 'Indian R White Marble', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Honed', 'Leathered'],
    desc: 'Fine-grained white marble ideal for commercial floors and cladding.',
    img: 'https://images.pexels.com/photos/4709531/pexels-photo-4709531.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#ece8e0 0%,#e0dbd0 50%,#d4cfc2 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 3, category: 'indian',
    name: 'Indian Toronto Marble', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Honed'],
    desc: 'Soft linear veining on neutral stone for modern countertops and lobbies.',
    img: 'https://images.pexels.com/photos/3847492/pexels-photo-3847492.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#dedad2 0%,#cbc5ba 50%,#b8b0a3 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 4, category: 'indian',
    name: 'Cappuccino Marble', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Honed', 'Leathered'],
    desc: 'Warm caramel and espresso tones for residential floors and vanities.',
    img: 'https://images.pexels.com/photos/16777685/pexels-photo-16777685.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#b89f86 0%,#9e8268 50%,#7f634b 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 5, category: 'indian',
    name: 'Grafitto Marble', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Honed'],
    desc: 'Crisp graphite veining on a light base for cut-to-size export slabs.',
    img: 'https://images.pexels.com/photos/6769871/pexels-photo-6769871.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#d6d6d4 0%,#b8b8b5 50%,#949490 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 6, category: 'indian',
    name: 'Rainforest Green Marble', origin: 'Udaipur, Rajasthan',
    finishes: ['Polished', 'Leathered', 'Honed'],
    desc: 'Signature Udaipur emerald marble for feature walls and countertops.',
    img: 'https://images.pexels.com/photos/4705925/pexels-photo-4705925.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#1d3b2f 0%,#2e5e4e 50%,#142820 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 7, category: 'indian',
    name: 'Rainforest Gold Marble', origin: 'Udaipur, Rajasthan',
    finishes: ['Polished', 'Leathered'],
    desc: 'Golden-ochre Udaipur marble with russet veins for wall cladding.',
    img: 'https://images.pexels.com/photos/40904737/pexels-photo-40904737.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#9f7b45 0%,#7d5c2e 50%,#5a401d 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 8, category: 'indian',
    name: 'Rainforest Multicolor Marble', origin: 'Udaipur, Rajasthan',
    finishes: ['Polished', 'Leathered', 'Honed'],
    desc: 'Forest green and amber earth tones suited for dramatic focal walls.',
    img: 'https://images.pexels.com/photos/19825031/pexels-photo-19825031.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#4f5a3e 0%,#7b5c3b 50%,#2b3a2e 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 9, category: 'indian',
    name: 'Spider Green Marble', origin: 'Udaipur, Rajasthan',
    finishes: ['Polished', 'Honed'],
    desc: 'Deep Udaipur green marble with web veining for bookmatched slabs.',
    img: 'https://images.pexels.com/photos/11255114/pexels-photo-11255114.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#1f4738 0%,#2d634f 50%,#122b21 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 10, category: 'indian',
    name: 'Imperial Green Marble', origin: 'Udaipur, Rajasthan',
    finishes: ['Polished', 'Honed', 'Leathered'],
    desc: 'Dense emerald Indian marble for flooring, temples, and vanities.',
    img: 'https://images.pexels.com/photos/4705929/pexels-photo-4705929.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#163829 0%,#24523d 50%,#0e261b 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 11, category: 'indian',
    name: 'Indian Serpentine (Serfinjinte)', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Honed'],
    desc: 'Olive-green serpentine marble favored for cladding and precision tiles.',
    img: 'https://images.pexels.com/photos/1571587/pexels-photo-1571587.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#2d4233 0%,#3d5a45 50%,#1d2b21 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 12, category: 'indian',
    name: 'Carbon Black Marble', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Leathered', 'Honed'],
    desc: 'Deep charcoal-black Indian marble for minimalist floors and panels.',
    img: 'https://images.pexels.com/photos/18325723/pexels-photo-18325723.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#141414 0%,#222222 50%,#0a0a0a 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 13, category: 'indian',
    name: 'Magic Black Marble', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Honed'],
    desc: 'Black marble with silver-white striations for feature walls and tops.',
    img: 'https://images.pexels.com/photos/4709454/pexels-photo-4709454.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#18181a 0%,#29292d 50%,#0f0f10 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 14, category: 'indian',
    name: 'Mercury Black Marble', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Leathered'],
    desc: 'Obsidian-toned marble with subtle grey waves for luxury lobbies.',
    img: 'https://images.pexels.com/photos/18325723/pexels-photo-18325723.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#1a1a1c 0%,#2c2c30 50%,#101012 100%)',
    credit: 'Photo: Pexels'
  },

  // ── IMPORTED & ITALIAN MARBLE ──────────────────────────────────────────────
  {
    id: 15, category: 'imported',
    name: 'Italian Carrara Marble', origin: 'Carrara, Italy',
    finishes: ['Polished', 'Honed'],
    desc: 'Classic Tuscan white-grey marble for timeless flooring and baths.',
    img: 'https://images.pexels.com/photos/3847501/pexels-photo-3847501.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#eeece8 0%,#dedad2 50%,#ccc7bd 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 16, category: 'imported',
    name: 'Italian Botticino Marble', origin: 'Brescia, Italy',
    finishes: ['Polished', 'Honed'],
    desc: 'Warm ivory-beige Italian marble for hotel lobbies and staircases.',
    img: 'https://images.pexels.com/photos/11285341/pexels-photo-11285341.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#e5d8c5 0%,#d4c2a8 50%,#bfa88a 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 17, category: 'imported',
    name: 'Portoro Italian Marble', origin: 'La Spezia, Italy',
    finishes: ['Polished'],
    desc: 'Jet-black Italian marble with gold veins for statement surfaces.',
    img: 'https://images.pexels.com/photos/18325723/pexels-photo-18325723.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#1a1a18 0%,#242320 50%,#1e1e1a 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 18, category: 'imported',
    name: 'Calacatta Gold', origin: 'Carrara, Italy',
    finishes: ['Polished'],
    desc: 'Pristine Italian white marble with bold gold and grey veining.',
    img: 'https://images.unsplash.com/photo-1573656160636-b4e4f3e1f54d?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#f2ede4 0%,#e8e0d0 50%,#ddd4c0 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 19, category: 'imported',
    name: 'Statuario Venato', origin: 'Italy',
    finishes: ['Polished', 'Honed'],
    desc: 'Bold grey veins across crisp white for feature walls and counters.',
    img: 'https://images.pexels.com/photos/4709531/pexels-photo-4709531.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallback: 'linear-gradient(135deg,#eeece8 0%,#e4e0da 50%,#d8d2ca 100%)',
    credit: 'Photo: Pexels'
  },

  // ── GRANITE ───────────────────────────────────────────────────────────────
  {
    id: 20, category: 'granite',
    name: 'Imperial White Granite', origin: 'India',
    finishes: ['Polished', 'Flamed', 'Leathered'],
    desc: 'Crisp off-white granite speckled with grey, ideal for countertops.',
    img: 'https://images.pexels.com/photos/6769871/pexels-photo-6769871.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#e4e0da 0%,#d2ccc2 50%,#beb6aa 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 21, category: 'granite',
    name: 'Alaska White Granite', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Leathered'],
    desc: 'Frosty white granite with dark mineral clusters for kitchen islands.',
    img: 'https://images.pexels.com/photos/4705833/pexels-photo-4705833.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#e6e6e4 0%,#c8c8c4 50%,#9c9c98 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 22, category: 'granite',
    name: 'Alaska Grey Granite', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Leathered', 'Honed'],
    desc: 'Cool slate-grey granite built for commercial floors and cladding.',
    img: 'https://images.pexels.com/photos/35594957/pexels-photo-35594957.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#9b9ea3 0%,#777a80 50%,#54575c 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 23, category: 'granite',
    name: 'Kashmir White Granite', origin: 'Tamil Nadu, India',
    finishes: ['Polished', 'Flamed', 'Leathered'],
    desc: 'Creamy white Indian granite with garnet specks for export slabs.',
    img: 'https://images.pexels.com/photos/4709531/pexels-photo-4709531.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#ddd8cc 0%,#ccc5b5 50%,#c0b8a5 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 24, category: 'granite',
    name: 'Lakha Red Granite', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Flamed'],
    desc: 'Deep crimson Rajasthani granite for facades and exterior paving.',
    img: 'https://images.pexels.com/photos/15059473/pexels-photo-15059473.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#7a2626 0%,#5c1a1a 50%,#3d1010 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 25, category: 'granite',
    name: 'Jhansi Red Granite', origin: 'Uttar Pradesh, India',
    finishes: ['Polished', 'Flamed', 'Honed'],
    desc: 'Warm terracotta-red granite for commercial flooring and steps.',
    img: 'https://images.pexels.com/photos/35941523/pexels-photo-35941523.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#8f3c33 0%,#6e2b24 50%,#4d1b16 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 26, category: 'granite',
    name: 'Rosy Pink Granite', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Flamed', 'Honed'],
    desc: 'Soft rose-pink granite flecked with quartz for large-scale floors.',
    img: 'https://images.pexels.com/photos/30461343/pexels-photo-30461343.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#c99f98 0%,#ad817a 50%,#8c625b 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 27, category: 'granite',
    name: 'Bala Flower Granite', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Flamed', 'Leathered'],
    desc: 'Consistent grey-and-rose granite for high-traffic floors and tiles.',
    img: 'https://images.pexels.com/photos/17812375/pexels-photo-17812375.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#b5a8a3 0%,#8f827d 50%,#6b5f5b 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 28, category: 'granite',
    name: 'Tiger Skin Granite', origin: 'India',
    finishes: ['Polished', 'Leathered', 'Flamed'],
    desc: 'Golden-amber and charcoal wavy bands for bold kitchen counters.',
    img: 'https://images.pexels.com/photos/11499001/pexels-photo-11499001.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#a37846 0%,#734f29 50%,#3d2914 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 29, category: 'granite',
    name: 'Royal Green Granite', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Leathered', 'Flamed'],
    desc: 'Rich forest-green granite with fine shimmer for exterior facades.',
    img: 'https://images.pexels.com/photos/6952648/pexels-photo-6952648.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#1d362b 0%,#2a4d3d 50%,#12241c 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 30, category: 'granite',
    name: 'Blue In Night Granite', origin: 'India',
    finishes: ['Polished', 'Leathered'],
    desc: 'Midnight-black granite with sapphire flashes for luxury bar tops.',
    img: 'https://images.pexels.com/photos/4612379/pexels-photo-4612379.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#141d2e 0%,#1d2b45 50%,#0b101a 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 31, category: 'granite',
    name: 'Polished Black & Pearl Granite', origin: 'India',
    finishes: ['Polished', 'Leathered'],
    desc: 'Jet-black granite with silver-pearl flecks for export countertops.',
    img: 'https://images.pexels.com/photos/4709454/pexels-photo-4709454.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#121214 0%,#232326 50%,#08080a 100%)',
    credit: 'Photo: Pexels'
  },

  // ── ONYX & BACKLIT ────────────────────────────────────────────────────────
  {
    id: 32, category: 'onyx',
    name: 'Lady Onyx Marble', origin: 'Imported & Processed',
    finishes: ['Polished', 'Backlit'],
    desc: 'Translucent blush-rose onyx ideal for backlit walls and vanities.',
    img: 'https://images.pexels.com/photos/41454533/pexels-photo-41454533.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#e3c7c2 0%,#cfa69f 50%,#b3847c 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 33, category: 'onyx',
    name: 'Banded / Backlit Onyx Slabs & Tiles', origin: 'Imported & Processed',
    finishes: ['Polished', 'Backlit', 'Honed'],
    desc: 'Luminous multi-banded onyx for LED-backlit panels and bar fronts.',
    img: 'https://images.pexels.com/photos/13214152/pexels-photo-13214152.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#c9a26b 0%,#9e733b 50%,#6b4b22 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 34, category: 'onyx',
    name: 'Iranian Green Onyx', origin: 'Iran',
    finishes: ['Polished', 'Backlit'],
    desc: 'Translucent emerald onyx with white bands for backlit interiors.',
    img: 'https://images.pexels.com/photos/1571587/pexels-photo-1571587.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallback: 'linear-gradient(135deg,#1a4030 0%,#1e5035 50%,#0d3528 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 35, category: 'onyx',
    name: 'Honey Gold Onyx', origin: 'Turkey',
    finishes: ['Polished', 'Backlit'],
    desc: 'Warm amber-honey onyx with flowing bands for backlit feature walls.',
    img: 'https://images.unsplash.com/photo-1543161949-1f9193812ce8?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#8a6020 0%,#c09040 50%,#d0a850 100%)',
    credit: 'Photo: Unsplash'
  },

  // ── QUARTZITE & EXOTIC ────────────────────────────────────────────────────
  {
    id: 36, category: 'quartzite',
    name: 'Super White Quartzite', origin: 'Brazil',
    finishes: ['Polished', 'Leathered', 'Honed'],
    desc: 'Ultra-white Brazilian quartzite combining marble looks with high strength.',
    img: 'https://images.pexels.com/photos/41454534/pexels-photo-41454534.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#ece8e0 0%,#e2dcd0 50%,#d4ccc0 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 37, category: 'quartzite',
    name: 'Blue Sodalite', origin: 'Brazil',
    finishes: ['Polished', 'Leathered'],
    desc: 'Rare cobalt-blue exotic stone with striking white crystal veining.',
    img: 'https://images.pexels.com/photos/7599796/pexels-photo-7599796.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#2a3a5a 0%,#1e304a 50%,#1a2a4a 100%)',
    credit: 'Photo: Pexels'
  },

  // ── SANDSTONE & SLATE ─────────────────────────────────────────────────────
  {
    id: 38, category: 'sandstone',
    name: 'Agra Red Sandstone', origin: 'Rajasthan & UP, India',
    finishes: ['Honed', 'Sandblasted', 'Natural'],
    desc: 'Heritage Indian red sandstone for facades, courtyards, and restoration.',
    img: 'https://images.pexels.com/photos/35941523/pexels-photo-35941523.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#99493d 0%,#7a352b 50%,#59231b 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 39, category: 'sandstone',
    name: 'Jaisalmer Yellow Sandstone', origin: 'Jaisalmer, Rajasthan',
    finishes: ['Honed', 'Natural Split', 'Sandblasted'],
    desc: 'Golden Rajasthan desert stone for villa exteriors and paving.',
    img: 'https://images.pexels.com/photos/19371407/pexels-photo-19371407.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#d4b16a 0%,#b89249 50%,#947232 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 40, category: 'sandstone',
    name: 'Beige Sandstone', origin: 'Rajasthan, India',
    finishes: ['Honed', 'Sandblasted', 'Natural'],
    desc: 'Slip-resistant warm beige sandstone for cladding and pool decks.',
    img: 'https://images.pexels.com/photos/35500700/pexels-photo-35500700.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#d1bfa0 0%,#bba480 50%,#9c8562 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 41, category: 'sandstone',
    name: 'Rainbow Sandstone', origin: 'Rajasthan, India',
    finishes: ['Honed', 'Sandblasted', 'Natural'],
    desc: 'Multi-hued ochre and rose sandstone for artistic wall cladding.',
    img: 'https://images.pexels.com/photos/12956025/pexels-photo-12956025.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#c4a870 0%,#b89060 50%,#a88050 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 42, category: 'sandstone',
    name: 'Silver Grey Sandstone', origin: 'Rajasthan, India',
    finishes: ['Natural Split', 'Honed', 'Flamed'],
    desc: 'Cool-grey Indian sandstone for minimalist patios and cladding.',
    img: 'https://images.pexels.com/photos/35594957/pexels-photo-35594957.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#8d9299 0%,#6e737a 50%,#4f5359 100%)',
    credit: 'Photo: Pexels'
  },

  // ── CNC & TEXTURE ─────────────────────────────────────────────────────────
  {
    id: 43, category: 'cnc',
    name: 'Jali Screen Design', origin: 'CNC Carved, Udaipur',
    finishes: ['Sandblasted', 'Polished'],
    desc: 'Geometric CNC-routed stone screens and decorative partition panels.',
    img: 'https://images.pexels.com/photos/6788243/pexels-photo-6788243.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#1a1a1a 0%,#2a2520 50%,#252520 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 44, category: 'cnc',
    name: 'Wave Texture Panel', origin: 'CNC Textured, Udaipur',
    finishes: ['Natural', 'Leathered'],
    desc: 'Flowing CNC wave reliefs carved in marble for luxury feature walls.',
    img: 'https://images.pexels.com/photos/40228939/pexels-photo-40228939.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#c8baa8 0%,#b8a898 50%,#a89880 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 45, category: 'cnc',
    name: 'Fluted Column Finish', origin: 'CNC Carved, Udaipur',
    finishes: ['Polished', 'Honed'],
    desc: 'Precision fluted marble profiles for columns, pillars, and trim.',
    img: 'https://images.pexels.com/photos/38149905/pexels-photo-38149905.jpeg?auto=compress&cs=tinysrgb&w=800',
    fallback: 'linear-gradient(135deg,#e8e0d8 0%,#ddd5ca 50%,#c0b8a5 100%)',
    credit: 'Photo: Pexels'
  }
];

const stoneCategories = [
  { id: 'indian', label: 'Indian Marble' },
  { id: 'imported', label: 'Imported & Italian Marble' },
  { id: 'granite', label: 'Granite' },
  { id: 'onyx', label: 'Onyx & Backlit' },
  { id: 'quartzite', label: 'Quartzite & Exotic' },
  { id: 'sandstone', label: 'Sandstone & Slate' },
  { id: 'cnc', label: 'CNC & Texture' }
];

let currentModalStone = null;
let currentModalCategory = null;

function getCategoryLabel(categoryId) {
  const match = stoneCategories.find(c => c.id === categoryId);
  return match ? match.label : 'Natural Stone';
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function createStoneCardHTML(s, i) {
  const categoryLabel = getCategoryLabel(s.category);
  const safeName = escapeAttr(s.name);
  const safeCat = escapeAttr(categoryLabel);
  return `
    <div class="stone-card reveal" style="animation-delay:${i * 0.07}s;" data-stone="${safeName}" data-category="${safeCat}">
      <img
        class="stone-card-photo"
        src="${s.img}"
        alt="${safeName}, ${escapeAttr(s.origin)}, natural stone texture"
        loading="lazy"
        decoding="async"
        style="background:${s.fallback};"
      />
      <div style="display:none;position:absolute;inset:0;background:${s.fallback};"></div>

      <div class="stone-card-overlay"></div>

      <div class="stone-card-body">
        <div>${s.finishes.map(f => `<span class="finish-tag">${f}</span>`).join('')}</div>
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:400;color:#fff;margin:0.4rem 0 0.2rem;line-height:1.3;">${s.name}</h3>
        <div style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:rgba(255,255,255,0.45);margin-bottom:0.75rem;">${s.origin}</div>
        <p style="font-size:0.86rem;color:rgba(255,255,255,0.72);line-height:1.55;margin-bottom:1rem;">${s.desc}</p>

        <div class="stone-card-actions">
          <button type="button" class="btn-primary stone-inquire-btn" data-stone="${safeName}" data-category="${safeCat}" style="font-size:0.6rem;padding:0.6rem 1.25rem;width:100%;justify-content:center;">
            Inquire About This Stone
          </button>
        </div>
      </div>
    </div>
  `;
}

function bindStoneCardEvents(container) {
  if (!container) return;

  container.querySelectorAll('.stone-card').forEach(card => {
    card.addEventListener('click', () => {
      openModal(card.dataset.stone, card.dataset.category);
    });
  });

  container.querySelectorAll('.stone-inquire-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(btn.dataset.stone, btn.dataset.category);
    });
  });

  container.querySelectorAll('.stone-card-photo').forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      if (img.nextElementSibling) img.nextElementSibling.style.display = 'block';
    });
  });
}

// ── Render Category Grids on products.html ───────────────────────────
function renderCategoryCatalog() {
  const container = document.getElementById('catalogSections');
  if (!container) return;

  container.innerHTML = stoneCategories.map((cat) => {
    const catStones = stones.filter(s => s.category === cat.id);
    const intro = catStones.slice(0, 2).map(s => s.desc).join(' ');
    return `
      <section id="${cat.id}" class="category-section">
        <div style="display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:1.5rem;margin-bottom:2.25rem;" class="reveal">
          <div>
            <div class="section-eyebrow" style="color:#2E5E4E;">Category</div>
            <h2 class="section-title section-title-light">${cat.label}</h2>
          </div>
          <p style="font-size:0.85rem;color:rgba(255,255,255,0.5);max-width:460px;line-height:1.7;">
            ${intro}
          </p>
        </div>
        <div class="cards-grid">
          ${catStones.map((s, i) => createStoneCardHTML(s, i)).join('')}
        </div>
      </section>
    `;
  }).join('');

  bindStoneCardEvents(container);
  initReveal();
  initCategoryScrollSpy();
}

// ── Legacy single-grid renderer (guarded) ───────────────────────────
function renderStones(filter) {
  const grid = document.getElementById('stoneGrid');
  if (!grid) return;
  const filtered = filter === 'all' ? stones : stones.filter(s => s.category === filter);
  grid.innerHTML = filtered.map((s, i) => createStoneCardHTML(s, i)).join('');
  bindStoneCardEvents(grid);

  setTimeout(() => {
    document.querySelectorAll('#stoneGrid .reveal').forEach(el => {
      el.classList.add('revealed');
    });
  }, 100);
}

// ── Category Quick-Jump Scrollspy (products.html) ────────────────────
function initCategoryScrollSpy() {
  const sections = document.querySelectorAll('.category-section');
  const navLinks = document.querySelectorAll('#categoryJumpNav .filter-btn');
  if (!sections.length || !navLinks.length) return;

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isMatch);
        });
      }
    });
  }, { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 });

  sections.forEach(sec => spyObserver.observe(sec));
}

// ── Modal Logic (guarded) ───────────────────────────────
function openModal(stoneName, categoryLabel) {
  const modal = document.getElementById('inquiryModal');
  const title = document.getElementById('modalTitle');
  const categoryEl = document.getElementById('modalCategory');
  const success = document.getElementById('modalSuccess');
  if (!modal || !title) return;

  let resolvedCategory = categoryLabel;
  if (!resolvedCategory) {
    const found = stones.find(s => s.name === stoneName);
    resolvedCategory = found ? getCategoryLabel(found.category) : 'Natural Stone';
  }

  currentModalStone = stoneName;
  currentModalCategory = resolvedCategory;
  title.textContent = stoneName;
  if (categoryEl) categoryEl.textContent = `Stone Inquiry · ${resolvedCategory}`;
  if (success) success.style.display = 'none';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('inquiryModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function initModal() {
  const modal = document.getElementById('inquiryModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const form = document.getElementById('inquiryForm');
  if (!modal) return;
  modal.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  if (form) {
    form.addEventListener('submit', submitModalInquiry);
  }
}

function initNavigation() {
  const toggleBtn = document.getElementById('menuToggle');
  const closeBtn = document.getElementById('mobileMenuClose');
  const mobileLinks = document.querySelectorAll('#mobileMenu a');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleMenu);
  if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
  mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));
}

function initProcessSteps() {
  const steps = document.querySelectorAll('.process-step[data-step]');
  if (!steps.length) return;
  steps.forEach(step => {
    step.addEventListener('click', () => {
      const idx = parseInt(step.dataset.step, 10);
      if (!Number.isNaN(idx)) setProcessStep(idx, step);
    });
  });
}

function initQuoteForm() {
  const form = document.getElementById('quoteForm');
  const waBtn = document.getElementById('whatsappQuoteBtn');
  if (form) form.addEventListener('submit', handleFormSubmit);
  if (waBtn) waBtn.addEventListener('click', sendWhatsApp);
}

// ── Process Steps (guarded) ───────────────────────────────
function setProcessStep(idx, el) {
  const steps = document.querySelectorAll('.process-step');
  const vizs = document.querySelectorAll('.process-viz');
  if (!steps.length || !vizs.length || !el) return;

  steps.forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  vizs.forEach((v, i) => {
    v.style.display = i === idx ? 'block' : 'none';
  });
}

// ── Navbar scroll ───────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  if (window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ── Mobile Menu ───────────────────────────────
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (!menu) return;
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

// ── Scroll Reveal ───────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('revealed'), 0);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;
  els.forEach(el => revealObserver.observe(el));
}

// ── Form Submit (guarded) ───────────────────────────────
const QUOTE_ENDPOINT_URL = 'https://script.google.com/macros/s/AKfycbyAi8anga8UenBtSrutOtJZShpPTraMDD1pB0P3twB40TZJhX7ULWctp2OFkCyH9dMh/exec';

async function handleFormSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('quoteForm');
  const success = document.getElementById('formSuccess');
  if (!form || !success) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }

  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : '';
  };

  const params = new URLSearchParams({
    name: getValue('fName'),
    company: getValue('fCompany'),
    email: getValue('fEmail'),
    phone: getValue('fPhone'),
    country: getValue('fCountry'),
    stone: getValue('fStone'),
    quantity: getValue('fQty'),
    message: getValue('fMsg')
  });

  try {
    await fetch(QUOTE_ENDPOINT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
      },
      body: params.toString()
    });

    success.style.display = 'block';
    form.reset();
    setTimeout(() => {
      success.style.display = 'none';
    }, 4000);
  } catch (err) {
    console.error('Quote form submission failed:', err);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
    }
  }
}

function sendWhatsApp() {
  const fName = document.getElementById('fName');
  const fStone = document.getElementById('fStone');
  const fQty = document.getElementById('fQty');
  const fMsg = document.getElementById('fMsg');
  const fCompany = document.getElementById('fCompany');
  const fCountry = document.getElementById('fCountry');

  const name = (fName && fName.value.trim()) || '';
  const stone = (fStone && fStone.value) || '';
  const qty = (fQty && fQty.value.trim()) || '';
  const msg = (fMsg && fMsg.value.trim()) || '';
  const company = (fCompany && fCompany.value.trim()) || '';
  const country = (fCountry && fCountry.value.trim()) || '';

  const hasDetails = name || stone || qty || msg || company || country;
  const text = hasDetails
    ? `Hello Modi International, I would like to inquire about your natural stone collection.%0A%0A*Name:* ${name || 'N/A'}%0A*Company:* ${company || 'N/A'}%0A*Country:* ${country || 'N/A'}%0A*Stone Interest:* ${stone || 'N/A'}%0A*Quantity:* ${qty || 'N/A'}%0A*Details:* ${msg || 'N/A'}`
    : 'Hello%20Modi%20International%2C%20I%20would%20like%20to%20inquire%20about%20your%20natural%20stone%20collection.';

  window.open(`https://wa.me/916377815765?text=${text}`, '_blank', 'noopener,noreferrer');
}

const PRODUCT_INQUIRY_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyC2MczkHfG8Ui1UHRqP2T1sbV7T-7TXXSwL5H_bqmE0Fnnj3uibObTyyxYggRAVvXkkQ/exec';

async function submitModalInquiry(e) {
  if (e && e.preventDefault) e.preventDefault();

  const form = document.getElementById('inquiryForm');
  const mName = document.getElementById('mName');
  const mPhone = document.getElementById('mPhone');
  const mEmail = document.getElementById('mEmail');
  const mMsg = document.getElementById('mMsg');
  const submitBtn = document.getElementById('modalSubmitBtn');
  const success = document.getElementById('modalSuccess');

  if (form && !form.reportValidity()) return;

  const selectedStoneTitle = currentModalStone || 'Natural Stone';
  const selectedStoneCategory = currentModalCategory || 'Natural Stone';
  const fullName = (mName && mName.value.trim()) || '';
  const phoneNumber = (mPhone && mPhone.value.trim()) || '';
  const emailAddress = (mEmail && mEmail.value.trim()) || '';
  const projectDetails = (mMsg && mMsg.value.trim()) || '';

  const originalBtnText = submitBtn ? submitBtn.textContent : 'Send Inquiry';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }

  try {
    await fetch(PRODUCT_INQUIRY_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        stone: selectedStoneTitle,
        category: selectedStoneCategory,
        name: fullName,
        phone: phoneNumber,
        email: emailAddress,
        details: projectDetails
      })
    });

    if (form) form.reset();
    if (success) success.style.display = 'block';
    setTimeout(() => {
      if (success) success.style.display = 'none';
      closeModal();
    }, 2200);
  } catch (err) {
    console.error('Product inquiry submission failed:', err);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  }
}

// ── Custom Cursor (guarded) ───────────────────────────────
function initCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = document.querySelectorAll('a, button, .stone-card, .filter-btn, .process-step, .category-tile');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.width = '4px'; dot.style.height = '4px';
      ring.style.width = '56px'; ring.style.height = '56px';
      ring.style.borderColor = 'rgba(46,94,78,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.width = '8px'; dot.style.height = '8px';
      ring.style.width = '36px'; ring.style.height = '36px';
      ring.style.borderColor = 'rgba(46,94,78,0.6)';
    });
  });
}

// ── Slab Reveal Preloader (guarded, plays once per session) ─────────────
function initPreloader() {
  const preloader = document.getElementById('site-preloader');
  if (!preloader) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let alreadySeen = false;
  try {
    alreadySeen = document.documentElement.classList.contains('preloader-seen') || !!sessionStorage.getItem('modi_preloader_shown');
  } catch (e) {
    alreadySeen = document.documentElement.classList.contains('preloader-seen');
  }

  if (alreadySeen || prefersReduced) {
    preloader.classList.add('is-done');
    document.body.style.overflow = '';
    return;
  }

  document.body.style.overflow = 'hidden';
  let completed = false;

  const markSeen = () => {
    try {
      sessionStorage.setItem('modi_preloader_shown', '1');
    } catch (e) {}
  };

  const liftSlab = () => {
    if (completed) return;
    completed = true;
    markSeen();
    preloader.classList.add('is-exiting');
    setTimeout(() => {
      preloader.classList.add('is-lifting');
      document.body.style.overflow = '';
      setTimeout(() => {
        preloader.classList.add('is-done');
      }, 880);
    }, 240);
  };

  setTimeout(liftSlab, 1250);
  setTimeout(() => {
    if (!completed) liftSlab();
  }, 2400);
}

// ── Init ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavigation();
  initProcessSteps();
  initQuoteForm();
  renderCategoryCatalog();
  renderStones('all');
  initModal();
  initReveal();
  initCursor();
});

window.addEventListener('load', () => {
  initReveal();
});
