// Cab dimensions are measured from the outer end in the same units as the car body.
const commuterCab = { rake: 8, width: 36, glass: [37, 30, 20], lights: [64, 8, 3] }
const tokyuCab = { rake: 23, width: 42, frame: '#f0f0e9', glass: [34, 34, 26], lights: [53, 9, 2] }
const westCab = { rake: 18, width: 41, frame: '#e5e5da', glass: [34, 32, 28], lights: [61, 10, 3] }
const metroCab = { rake: 13, width: 39, glass: [35, 34, 23], lights: [65, 7, 6] }

const jrWest323 = {
  model: '323', cars: 8, doors: 3, cab: westCab, stripes: [[60, 4, '#cc691f'], [65, 3, '#776457']],
  doorEdge: '#edc65c', pantographs: { 2: [.25], 5: [.25], 8: [.25] }, spare: { 2: .76 },
}

const jrE233 = {
  model: 'E233', cars: 10,
  cab: { ...commuterCab, rake: 11, glass: [33, 29, 27] },
  pantographs: { 2: [.24], 5: [.24], 8: [.24] },
}
const doubleDeck = { doors: 2, doorCenters: [.12, .88], doubleDeck: true }
// These JR East services share the same suburban fleet.
const jrE233Suburban = {
  ...jrE233, model: 'E233-3000', cab: { ...jrE233.cab, frame: '#bfc5bd', cheek: '#d17830' },
  stripes: [[31, 3, '#dc832e'], [60, 6, '#3a8561'], [66, 6, '#d78535']],
  specialCar: { ...doubleDeck, numbers: [4, 5] },
}
const jrE235Suburban = {
  model: 'E235-1000', cars: 11, cab: { rake: 4, width: 36, frame: '#c3b68d', glass: [30, 31, 34], lights: [35, 6, 2], cheek: '#355681' },
  stripes: [[31, 3, '#c5b684'], [59, 7, '#355681'], [66, 5, '#d1c39b']],
  pantographs: { 3: [.24], 6: [.24], 9: [.24] }, specialCar: { ...doubleDeck, numbers: [4, 5] },
}
const keio9000 = {
  model: '9000', cars: 10, cab: { rake: 7, width: 39, frame: '#e7e1d7', glass: [35, 32, 25], lights: [66, 7, 6] },
  stripes: [[58, 6, '#bc386c'], [64, 4, '#355686']], pantographs: { 2: [.24, .76], 5: [.24], 8: [.24, .76] },
}
const tokyoMetro17000 = {
  model: '17000', cars: 10, cab: { ...metroCab, rake: 19, frame: '#a88751', lights: [64, 7, 7] },
  stripes: [[58, 7, '#9c7847'], [65, 3, '#e0b74b']], pantographs: { 2: [.24], 4: [.24], 7: [.75], 9: [.75] },
}
const tokyu3020 = {
  model: '3020', cars: 8, cab: { ...tokyuCab, cheek: '#2996b8' },
  stripes: [[30, 3, '#faf8ee'], [60, 6, '#399ab8']], pantographs: { 3: [.23, .77], 7: [.23, .77] },
}
const tokyu7000 = {
  model: '7000', cars: 3, length: 200, doors: 3,
  cab: { rake: 18, width: 38, frame: '#30634f', glass: [33, 31, 26], lights: [64, 6, 4] },
  stripes: [[34, 4, '#489368']], side: 'leaves', pantographs: { 2: [.22, .78] },
}

// Representative formations. Roof equipment is keyed by car number in drawing order.
export const trainModels = {
  TY: {
    model: '5050', cars: 8, cab: { ...commuterCab, rake: 10, frame: '#b82f4d', lights: [53, 7, 3] },
    stripes: [[32, 3, '#c33754'], [60, 6, '#bc3955'], [67, 3, '#e0879c']],
    pantographs: { 3: [.23, .77], 7: [.23, .77] },
  },
  MM: {
    model: 'Y500', cars: 8, cab: { ...commuterCab, rake: 12, frame: '#293a80', lights: [49, 7, 4] },
    stripes: [[30, 7, '#303e79']], side: 'y500', mark: 'Y500',
    pantographs: { 3: [.23, .77], 7: [.23, .77] },
  },
  JY: {
    model: 'E235', cars: 11, cab: { rake: 4, width: 36, frame: '#8faa3d', glass: [30, 31, 34], lights: [35, 6, 2] },
    doorColor: '#8fb742', doorSurround: '#8fb742',
    pantographs: { 3: [.24], 6: [.24], 9: [.24] }, spare: { 6: .76 },
  },
  Z: {
    model: '18000', cars: 10, cab: { ...metroCab, frame: '#8657ac', lights: [64, 6, 3] },
    stripes: [[57, 7, '#7e519d'], [64, 4, '#aa81c4']], pantographs: { 2: [.24], 4: [.24], 7: [.75], 9: [.75] },
  },
  DT: {
    model: '2020', cars: 10, cab: { ...tokyuCab, cheek: '#298553' },
    stripes: [[30, 3, '#faf8eb'], [60, 6, '#308452']], pantographs: { 3: [.23, .77], 6: [.76], 9: [.23, .77] },
  },
  OM: {
    model: '6020', cars: 7, cab: { ...tokyuCab, cheek: '#d77c30' },
    stripes: [[30, 3, '#faf8eb'], [60, 6, '#d98036']], pantographs: { 3: [.23, .77], 6: [.23, .77] },
    specialCar: { numbers: [3], body: '#cc5c2c', stripes: [[64, 3, '#e58c55']], mark: 'Q SEAT', markColor: '#fff3de' },
  },
  SG: {
    model: '300', cars: 2, length: 131, doors: 2, doorWidth: 24, body: '#e8d5ad', doorColor: '#ede1c4',
    cab: { rake: 16, width: 33, frame: '#236456', glass: [32, 28, 28], lights: [70, 6, 4] },
    stripes: [[53, 30, '#236456']], articulated: true, pantographs: { 1: [.27], 2: [.73] },
  },
  HS: {
    model: '5700', cars: 4, length: 211, doors: 3,
    cab: { ...commuterCab, frame: '#20689d', glass: [34, 30, 25], lights: [32, 6, 3] },
    stripes: [[33, 3, '#307cac'], [65, 7, '#307cac']], doorCircle: '#3a89b3',
    pantographs: { 2: [.23], 3: [.23, .77] },
  },
  P: jrWest323,
  KK: {
    model: '2100', cars: 8, length: 200, doors: 2, doorCenters: [.24, .76], body: '#b7353b', windowMullions: true,
    cab: { rake: 17, width: 42, frame: '#b7353b', glass: [35, 36, 22], lights: [34, 7, 3], mark: '2100' },
    stripes: [[38, 24, '#eee0c3']], pantographs: { 3: [.23, .77], 7: [.23, .77] },
  },
  KKA: {
    model: '1000', cars: 8, length: 200, doors: 3, body: '#bb3741',
    cab: { rake: 13, width: 37, frame: '#bb3741', glass: [36, 31, 21], lights: [34, 7, 3] },
    stripes: [[40, 20, '#f1e6cb']], pantographs: { 2: [.23, .77], 7: [.23, .77] },
  },
  AJC: {
    model: '225', cars: 8, doors: 3, cab: { ...westCab, cheek: '#3f6277' }, windowMullions: true,
    stripes: [[59, 4, '#617880'], [63, 4, '#a79174'], [67, 2, '#e2d1ab']],
    pantographs: { 2: [.76], 5: [.76], 8: [.25] }, spare: { 2: .23 },
  },
  G: {
    model: '1000', cars: 6, length: 178, doors: 3, body: '#efc64e', roofColor: '#67696a',
    cab: { rake: 10, width: 35, frame: '#efc64e', glass: [38, 30, 22], lights: [32, 6, 5], mask: '#354046' },
    stripes: [[32, 3, '#c38a32']], collection: 'third rail',
  },
  MG: tokyu3020,
  TM: tokyu7000,
  JN: {
    model: 'E233-8000', cars: 6, cab: { ...commuterCab, rake: 11, frame: '#e7bc37', glass: [33, 29, 27] },
    stripes: [[32, 3, '#e2b639'], [60, 5, '#e3b537'], [65, 3, '#d37839'], [68, 2, '#784f3b']],
    mark: 'NAMBU LINE', pantographs: { 2: [.24], 4: [.74] },
  },
  F: tokyoMetro17000,
  S: {
    model: '10-300', cars: 10, cab: { ...commuterCab, rake: 6, frame: '#8aa74c', glass: [34, 30, 24], lights: [57, 8, 3] },
    stripes: [[34, 4, '#7299b0'], [60, 9, '#8ca747'], [70, 3, '#425982']],
    pantographs: { 2: [.24], 4: [.24, .76], 8: [.24] },
  },
  A: {
    model: '5500', cars: 8, length: 200, doors: 3, body: '#ece8df',
    cab: { rake: 20, width: 43, frame: '#efebe1', mask: '#263137', glass: [32, 34, 28], lights: [59, 9, 2], cheek: '#b73040' },
    stripes: [[30, 3, '#ad3340'], [61, 4, '#b94753'], [69, 9, '#536066']], side: 'kabuki',
    pantographs: { 3: [.23, .77], 6: [.23, .77] },
  },
  SI: {
    model: '40000', cars: 10,
    cab: { rake: 25, width: 43, frame: '#eeede6', glass: [33, 36, 27], lights: [53, 8, 3], cheek: '#459dbe' },
    side: 'seibu', pantographs: { 2: [.24], 5: [.24], 8: [.24] },
  },
  JRO: jrWest323,
  SS: {
    model: '2000', cars: 8, body: '#ecc143', doorColor: '#d5d3c7', windowMullions: true, roofColor: '#777777',
    cab: { rake: 4, width: 35, frame: '#e4b93e', glass: [38, 28, 21], lights: [64, 6, 5] },
    stripes: [[75, 3, '#9e9887']], pantographs: { 2: [.24], 4: [.24], 6: [.24] }, pantographType: 'diamond',
  },
  M: {
    model: '2000', cars: 6, length: 185, doors: 3, body: '#be3237', collection: 'third rail',
    cab: { rake: 16, width: 39, frame: '#c53639', glass: [34, 34, 25], lights: [61, 6, 4] },
    stripes: [[39, 19, '#602e34'], [63, 6, '#efe5d0']], roundEndWindows: true,
  },
  H: {
    model: '13000', cars: 7, cab: { rake: 8, width: 37, frame: '#c1c6c6', glass: [36, 30, 24], lights: [63, 9, 4] },
    stripes: [[34, 3, '#a4a8a7'], [58, 11, '#575e66'], [68, 2, '#dce3dc']],
    pantographs: { 2: [.24], 4: [.76], 6: [.76] },
  },
  T: {
    model: '15000', cars: 10, doorWidth: 25, cab: { ...metroCab, frame: '#ccd7d9', cheek: '#318ab1' },
    stripes: [[32, 4, '#46a8c6'], [56, 9, '#4d9fc0'], [65, 4, '#325777']],
    pantographs: { 2: [.24], 4: [.24], 7: [.76], 9: [.76] },
  },
  C: {
    model: '16000', cars: 10, cab: { rake: 17, width: 42, frame: '#dfebe0', glass: [34, 34, 27], lights: [60, 8, 4], cheek: '#6aac6a' },
    stripes: [[56, 8, '#168451'], [64, 4, '#99bc52']], pantographs: { 2: [.24], 4: [.24], 7: [.76], 9: [.76] },
  },
  Y: tokyoMetro17000,
  N: {
    model: '9000', cars: 6, cab: { rake: 6, width: 37, frame: '#d7dfd9', glass: [36, 29, 26], lights: [63, 8, 4] },
    stripes: [[33, 3, '#39ae95'], [59, 10, '#218c80']], pantographs: { 2: [.24, .76], 5: [.24, .76] },
  },
  I: {
    model: '6500', cars: 8, cab: { rake: 4, width: 39, frame: '#383d42', glass: [32, 33, 34], lights: [64, 9, 3], cheek: '#285d9a' },
    stripes: [[32, 4, '#305e96'], [59, 8, '#2b5b92']], pantographs: { 2: [.24], 4: [.76], 7: [.24] },
  },
  E: {
    model: '12-600', cars: 8, length: 183, doors: 3, cab: { rake: 17, width: 38, frame: '#ad315b', glass: [34, 33, 27], lights: [61, 8, 3] },
    stripes: [[34, 5, '#bf4c71'], [60, 11, '#a83864']], pantographs: { 2: [.24], 4: [.76], 6: [.24], 8: [.76] },
    roofColor: '#697477',
  },
  JK: {
    ...jrE233, model: 'E233-1000', cab: { ...jrE233.cab, cheek: '#329ac5' },
    stripes: [[33, 4, '#50a6c9'], [59, 9, '#469fc4']],
  },
  JC: {
    ...jrE233, model: 'E233-0', cars: 12, cab: { ...jrE233.cab, cheek: '#d77a2e' },
    stripes: [[31, 4, '#d8772a'], [59, 9, '#dc7a2d']],
    pantographs: { 2: [.24], 7: [.24], 10: [.24] }, specialCar: { ...doubleDeck, numbers: [4, 5] },
  },
  JB: {
    model: 'E231-500', cars: 10, cab: { rake: 6, width: 37, frame: '#dfdfd3', glass: [33, 31, 26], lights: [64, 7, 4], cheek: '#e6ba39' },
    stripes: [[32, 4, '#ebbf36'], [59, 8, '#dbb33a']], pantographs: { 2: [.24], 5: [.24], 8: [.24] },
  },
  JA: {
    ...jrE233, model: 'E233-7000', cab: { ...jrE233.cab, cheek: '#219171' },
    stripes: [[31, 4, '#35a586'], [59, 8, '#228971']],
  },
  JS: jrE233Suburban,
  JT: jrE233Suburban,
  JU: jrE233Suburban,
  JTA: jrE233Suburban,
  JUT: {
    ...jrE233Suburban, model: 'E531', cab: { rake: 10, width: 39, frame: '#e7e9df', glass: [34, 30, 24], lights: [64, 7, 4], cheek: '#285897' },
    stripes: [[33, 5, '#3263a5'], [59, 9, '#2e5c98']], pantographs: { 3: [.24], 7: [.24] },
  },
  JO: jrE235Suburban,
  JOS: jrE235Suburban,
  JJ: {
    model: 'E231-0', cars: 10, cab: { rake: 6, width: 36, frame: '#e4e6de', glass: [35, 30, 25], lights: [63, 7, 4], cheek: '#39876e' },
    stripes: [[33, 4, '#408e72'], [60, 5, '#388f75'], [65, 3, '#8daf50']],
    pantographs: { 3: [.24], 7: [.24] },
  },
  JL: {
    ...jrE233, model: 'E233-2000', cab: { rake: 5, width: 37, frame: '#dedfd8', glass: [34, 31, 26], lights: [63, 7, 4], cheek: '#348e76' },
    stripes: [[32, 3, '#31957c'], [56, 9, '#239178']],
  },
  JE: {
    ...jrE233, model: 'E233-5000', cab: { ...jrE233.cab, cheek: '#be3557' },
    stripes: [[32, 4, '#c33c60'], [60, 8, '#bb375a']],
  },
  JM: {
    model: 'E231-0', cars: 8, cab: { rake: 6, width: 36, frame: '#e5e4dc', glass: [35, 30, 25], lights: [63, 7, 4], cheek: '#c76c34' },
    stripes: [[32, 4, '#e08234'], [58, 7, '#d47835'], [65, 4, '#7a4d40']], pantographs: { 2: [.24], 6: [.76] },
  },
  JH: {
    ...jrE233, model: 'E233-6000', cars: 8, cab: { ...jrE233.cab, cheek: '#80a54b' },
    stripes: [[32, 4, '#93b74e'], [58, 6, '#86aa47'], [64, 4, '#358361']],
    pantographs: { 2: [.24], 5: [.24], 7: [.76] },
  },
  JI: {
    model: 'E131-1000', cars: 3, cab: { rake: 5, width: 38, frame: '#d6b43e', glass: [33, 32, 30], lights: [37, 6, 3], cheek: '#4f8db5' },
    stripes: [[33, 3, '#e4bd44'], [61, 6, '#e6c147'], [67, 3, '#6eadd0']], pantographs: { 2: [.24] },
  },
  IK: tokyu7000,
  SH: tokyu3020,
  KD: {
    model: 'Y000', cars: 2, length: 220, doors: 3,
    cab: { rake: 7, width: 34, frame: '#eadcc2', glass: [36, 30, 24], lights: [63, 7, 4], cheek: '#d59937' },
    stripes: [[33, 4, '#e8b844'], [61, 6, '#4787aa'], [67, 3, '#e4b94a']], pantographs: { 1: [.76] },
  },
  OH: {
    model: '5000', cars: 10, cab: { rake: 26, width: 45, frame: '#e4e5dd', glass: [32, 36, 28], lights: [55, 9, 3], cheek: '#3a65a0' },
    stripes: [[59, 5, '#7eb7cd'], [64, 5, '#3d71a7']], pantographs: { 2: [.24], 5: [.24, .76], 8: [.24] },
  },
  OE: {
    model: '3000', cars: 6, cab: { rake: 6, width: 37, frame: '#d9d9cf', glass: [35, 30, 24], lights: [34, 7, 3], cheek: '#4179ab' },
    stripes: [[58, 8, '#3e75a4']], pantographs: { 2: [.24], 5: [.24] },
  },
  OT: {
    model: '4000', cars: 10, cab: { rake: 10, width: 37, frame: '#dce2db', glass: [34, 30, 24], lights: [62, 7, 4], cheek: '#4175a7' },
    stripes: [[59, 8, '#3b78ab']], pantographs: { 2: [.24], 5: [.24], 8: [.24] },
  },
  KO: {
    model: '5000', cars: 10,
    cab: { rake: 25, width: 44, frame: '#dfded5', mask: '#272c33', glass: [32, 36, 28], lights: [55, 9, 3], cheek: '#a43661' },
    stripes: [[59, 7, '#b13463'], [66, 3, '#35578e']], pantographs: { 2: [.24, .76], 5: [.24], 8: [.24, .76] },
  },
  KON: keio9000,
  KOS: keio9000,
  KOT: {
    model: '8000', cars: 8, cab: { rake: 14, width: 39, frame: '#e9e0c9', glass: [34, 33, 25], lights: [66, 7, 4], cheek: '#ab4367' },
    stripes: [[59, 6, '#b64066'], [65, 3, '#465e8d']], pantographs: { 2: [.24], 5: [.24], 7: [.76] },
  },
  KOK: {
    model: '7000', cars: 2, cab: { rake: 3, width: 37, frame: '#e4e5df', glass: [37, 28, 23], lights: [64, 6, 5] },
    stripes: [[60, 7, '#b64268'], [67, 4, '#445e8b']], pantographs: { 1: [.24, .76] },
  },
  KOD: {
    model: '7000', cars: 4, body: '#d3d9c9',
    cab: { rake: 3, width: 37, frame: '#6a8e4f', glass: [37, 28, 23], lights: [64, 6, 5] },
    stripes: [[59, 10, '#6a8e4f'], [69, 4, '#c4ac5d']], side: 'leaves', pantographs: { 2: [.24, .76] },
  },
  IN: {
    model: '1000', cars: 5, cab: { rake: 9, width: 39, frame: '#70aeaa', glass: [35, 33, 26], lights: [65, 7, 4] },
    stripes: [[60, 9, '#70aeaa']], pantographs: { 2: [.24], 4: [.76] },
  },
  R: {
    model: '71-000', cars: 10, cab: { rake: 19, width: 43, frame: '#eef0ea', glass: [32, 36, 28], lights: [59, 8, 3], cheek: '#39a8c7' },
    stripes: [[32, 3, '#5db2c6'], [59, 8, '#3198b9'], [67, 4, '#396286']], pantographs: { 2: [.24], 5: [.24], 8: [.24] },
  },
  EN: {
    model: '500', cars: 2, length: 142, doors: 2, body: '#ede1b9', articulated: true,
    cab: { rake: 17, width: 37, frame: '#3d5848', glass: [34, 32, 25], lights: [64, 7, 6] },
    stripes: [[58, 25, '#35624c']], pantographs: { 2: [.67] },
  },
  MO: {
    model: '10000', cars: 6, length: 160, doors: 2, doorWidth: 21, runningGear: 'monorail',
    body: '#e1e5e3', cab: { rake: 20, width: 39 },
    side: 'monorail', mark: 'TOKYO MONORAIL',
  },
  U: {
    model: '7500', cars: 6, length: 105, doors: 1, doorWidth: 22, body: '#e1e5e1', runningGear: 'guideway',
    cab: { rake: 22, width: 34, frame: '#e6e9df', glass: [33, 31, 29], lights: [62, 6, 3], cheek: '#345f9a' },
    stripes: [[37, 18, '#4581af'], [61, 6, '#cfac55']], side: 'yurikamome',
  },
  NS: {
    model: '2020', cars: 6, length: 91, doors: 1, doorWidth: 20, body: '#e9eae5', runningGear: 'guideway',
    roofColor: '#a8b4ad',
    cab: { rake: 6, width: 32, frame: '#2c3d39', glass: [33, 27, 29], lights: [67, 6, 3], cheek: '#58a64e' },
    stripes: [[57, 14, '#58a64e'], [71, 4, '#83b962']], mark: 'NEW SHUTTLE',
  },
}

const height = 96
const steel = '#d8ddda'
const glass = '#253a43'

function rounded(ctx, color, x, y, w, h, radius) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, radius)
  ctx.fill()
}

function polygon(ctx, color, points) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(...points[0])
  for (const point of points.slice(1)) ctx.lineTo(...point)
  ctx.closePath()
  ctx.fill()
}

function windowPane(ctx, x, y, width, height, mullions = false) {
  rounded(ctx, glass, x, y, width, height, 1.8)
  polygon(ctx, '#55737c', [[x + 1, y + 2], [x + width - 1, y + 2], [x + width - 3, y + height * .45], [x + 1, y + height * .57]])
  if (mullions && width > 26) {
    ctx.fillStyle = '#99a1a0'
    ctx.fillRect(x + width / 2, y + 1, 1.1, height - 2)
  }
}

function drawMark(ctx, label, x, y, size, color, mirrored, width) {
  ctx.save()
  ctx.translate(x, y)
  if (mirrored) ctx.scale(-1, 1)
  ctx.textAlign = mirrored ? 'right' : 'left'
  ctx.font = `bold ${size}px sans-serif`
  const fittedSize = size * Math.min(1, width / ctx.measureText(label).width)
  if (fittedSize >= 4) {
    ctx.font = `bold ${fittedSize}px sans-serif`
    ctx.fillStyle = color
    ctx.fillText(label, 0, 0)
  }
  ctx.restore()
}

function drawPantograph(ctx, x, type, folded = false) {
  rounded(ctx, '#4c575b', x - 13, 24, 26, 4, 1)
  ctx.strokeStyle = '#3b474b'
  ctx.lineWidth = 1.75
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x - 9, 24)
  if (type === 'diamond') {
    ctx.lineTo(x - 16, 15)
    ctx.lineTo(x, 5)
    ctx.lineTo(x + 16, 15)
    ctx.lineTo(x + 9, 24)
  } else {
    ctx.lineTo(x + 7, folded ? 19 : 16)
    ctx.lineTo(x - 4, folded ? 16 : 5)
  }
  ctx.stroke()
  const contact = type === 'diamond' ? x : x - 4
  rounded(ctx, '#323b40', contact - 8, folded ? 15 : 4, 16, 2.2, 1)
}

function drawRoof(ctx, train, number, leftShoulder, rightShoulder) {
  const { length, roofColor = '#828b8c', pantographs, pantographType, spare, runningGear } = train
  // Keep the roof cap and equipment above the flat part of the body.
  const left = Math.max(length * .08, leftShoulder + 2)
  const right = Math.min(length * .92, rightShoulder - 2)
  rounded(ctx, roofColor, left, 25, right - left, 8, 4)

  const mounts = (pantographs?.[number] ?? []).map(position => ({ position }))
  if (spare?.[number]) mounts.push({ position: spare[number], folded: true })
  let equipmentLeft = left + 3
  let equipmentRight = right - 3
  for (const { position, folded } of mounts) {
    const x = Math.max(left + 17, Math.min(right - 17, length * position))
    if (x < length / 2) equipmentLeft = Math.max(equipmentLeft, x + 16)
    else equipmentRight = Math.min(equipmentRight, x - 16)
    drawPantograph(ctx, x, pantographType, folded)
  }

  const equipmentWidth = Math.min(length * .38, equipmentRight - equipmentLeft)
  if (equipmentWidth > 6) {
    const x = Math.max(equipmentLeft, Math.min(equipmentRight - equipmentWidth, (length - equipmentWidth) / 2))
    const y = runningGear === 'guideway' ? 22 : 20
    rounded(ctx, '#929c9d', x, y, equipmentWidth, 29 - y, 3)
    rounded(ctx, '#b3baba', x + 2, y, equipmentWidth - 4, 2, 1)
  }
}

function drawBogie(ctx, center, thirdRail = false) {
  rounded(ctx, '#444e53', center - 16, 82, 32, 5, 2)
  for (const x of [center - 10, center + 10]) {
    rounded(ctx, '#293337', x - 6, 82, 12, 12, 6)
    rounded(ctx, '#6d7775', x - 2.6, 85.5, 5.2, 5, 2.5)
  }
  if (thirdRail) rounded(ctx, '#8d7250', center - 6, 89, 12, 3, 1)
}

function drawChassis(ctx, train, first, last) {
  const { length, collection, runningGear } = train
  if (runningGear === 'monorail') {
    rounded(ctx, '#47565d', 7, 77, length - 14, 14, 3)
    rounded(ctx, '#9eabad', 9, 80, length - 18, 7, 2)
    for (const center of [length * .23, length * .77]) {
      // The bogie shrouds come down over the sides of the running beam.
      rounded(ctx, '#56676e', center - 16, 84, 32, 10, 2.5)
      rounded(ctx, '#74858a', center - 13, 85, 26, 2, 1)
    }
    return
  }
  if (runningGear === 'guideway') {
    for (const center of [length * .25, length * .75]) {
      rounded(ctx, '#303b41', center - 7, 81, 14, 13, 6)
    }
    rounded(ctx, '#4b5558', 8, 77, length - 16, 12, 2)
    return
  }
  rounded(ctx, '#41494b', 9, 77, length - 18, 10, 2)
  rounded(ctx, '#657071', length * .37, 82, length * .25, 5, 1)
  if (!train.articulated || first) drawBogie(ctx, length * .21, collection === 'third rail')
  if (!train.articulated || last) drawBogie(ctx, length * .79, collection === 'third rail')
}

function drawGangway(ctx, train, gap) {
  const { length, articulated, runningGear } = train
  const center = length + gap / 2
  const enclosedJoint = articulated || runningGear
  const top = enclosedJoint ? 30 : 34
  const bottom = enclosedJoint ? 83 : 80
  if (articulated) drawBogie(ctx, center)

  // The coupler sits below the floor of the covered passage.
  rounded(ctx, '#343e43', length - 4, 79, gap + 8, 8, 1.5)
  rounded(ctx, '#30393d', length - 3, top, gap + 6, bottom - top, 1.5)

  // The folds remain visible in the narrow seam between the car ends.
  const bellows = ctx.createLinearGradient(length - 1, 0, length + gap + 1, 0)
  bellows.addColorStop(0, '#303a3e')
  bellows.addColorStop(.25, '#566367')
  bellows.addColorStop(.5, '#394448')
  bellows.addColorStop(.75, '#536064')
  bellows.addColorStop(1, '#303a3e')
  ctx.fillStyle = bellows
  ctx.fillRect(length - 1, top + 2, gap + 2, bottom - top - 4)
  ctx.fillStyle = '#626e70'
  ctx.fillRect(length - 2, bottom - 3, gap + 4, 1)
}

function drawSidePaint(ctx, train, index) {
  const { length, stripes = [], side } = train
  for (const [y, h, color] of stripes) {
    ctx.fillStyle = color
    ctx.fillRect(0, y, length, h)
  }

  if (side === 'y500') {
    ctx.fillStyle = '#445389'
    ctx.beginPath()
    ctx.moveTo(0, 65)
    ctx.bezierCurveTo(length * .32, 85, length * .66, 58, length, 49)
    ctx.lineTo(length, 64)
    ctx.bezierCurveTo(length * .56, 70, length * .44, 90, 0, 78)
    ctx.fill()
    polygon(ctx, '#e5bb55', [[0, 75], [length * .33, 80], [length * .15, 82], [0, 81]])
  } else if (side === 'leaves') {
    polygon(ctx, '#3b845e', [[0, 74], [length * .19, 62], [length * .57, 64], [length * .35, 77]])
    polygon(ctx, '#9ebc61', [[length * .48, 75], [length * .75, 62], [length, 61], [length, 74]])
  } else if (side === 'kabuki') {
    polygon(ctx, '#b03848', [[0, 71], [length, 71], [length, 74], [0, 79]])
  } else if (side === 'monorail') {
    const blue = '#294f86'
    const skyBlue = '#56a6cb'
    const colors = [blue, blue, skyBlue, skyBlue, skyBlue, blue, blue]
    const band = ctx.createLinearGradient(0, 0, length, 0)
    band.addColorStop(0, colors[index])
    band.addColorStop(1, colors[index + 1])
    ctx.fillStyle = band
    ctx.fillRect(0, 36, length, 24)
    ctx.fillStyle = '#88ae45'
    ctx.fillRect(0, 29, length, 5)
    ctx.fillRect(0, 68, length, 5)
  } else if (side === 'yurikamome') {
    polygon(ctx, '#457caf', [[0, 45], [length, 61], [length, 69], [0, 53]])
  } else if (side === 'seibu') {
    const band = ctx.createLinearGradient(0, 0, length, 0)
    band.addColorStop(0, '#4d9fc4')
    band.addColorStop(.65, '#73b9b6')
    band.addColorStop(1, '#98bd68')
    ctx.fillStyle = band
    ctx.fillRect(0, 60, length, 9)
  }
}

function drawMonorailCab(ctx, leading) {
  polygon(ctx, '#8db247', [[0, 28], [30, 28], [38, 38], [37, 70], [28, 81], [0, 83]])
  polygon(ctx, '#263238', [[0, 31], [26, 31], [33, 41], [31, 66], [24, 77], [0, 80]])
  polygon(ctx, '#45646f', [[1, 39], [22, 39], [27, 45], [25, 55], [1, 61]])
  polygon(ctx, '#688591', [[2, 41], [21, 41], [25, 45], [1, 48]])
  rounded(ctx, '#a8c6ca', 16, 62, 10, 2, 1)
  rounded(ctx, leading ? '#f9efca' : '#c75b58', 6, 63, 8, 4, 2)
  rounded(ctx, '#2e3537', 12, 34, 14, 3, 1)
  rounded(ctx, '#d2ad66', 15, 35, 8, 1, .5)
}

function drawCab(ctx, train, leading, mirrored) {
  const { cab, body } = train
  if (train.runningGear === 'monorail') {
    drawMonorailCab(ctx, leading)
    return
  }
  const [glassY, glassWidth, glassHeight] = cab.glass
  const [lightY, lightWidth, lightHeight] = cab.lights

  // The narrow front plane wraps around the cab side in this side-on view.
  polygon(ctx, cab.frame ?? body, [[0, 27], [cab.rake + 7, 27], [cab.width - 6, 42], [cab.width - 11, 76], [0, 85]])
  if (cab.cheek) {
    polygon(ctx, cab.cheek, [[0, 56], [cab.width - 10, 69], [cab.width - 14, 76], [0, 75]])
  }
  rounded(ctx, cab.mask ?? '#283238', 0, glassY - 3, glassWidth + 3, glassHeight + 6, 4)
  windowPane(ctx, 2, glassY, glassWidth - 2, glassHeight)
  ctx.fillStyle = '#819095'
  ctx.fillRect(glassWidth * .35, glassY + 1, 1.4, glassHeight - 2)
  rounded(ctx, '#252e34', Math.max(cab.rake * .57, 4), Math.max(29, glassY - 5), 13, 3.5, 1)
  rounded(ctx, '#d6b674', Math.max(cab.rake * .57, 4) + 2, Math.max(30, glassY - 4), 8, 1.1, .5)
  const lampX = lightY < 38 ? cab.rake * .68 + 3 : 4
  const lampY = leading ? lightY : Math.max(62, lightY)
  rounded(ctx, '#394145', lampX - 1, lampY - 1, lightWidth + 2, lightHeight + 2, 2)
  rounded(ctx, leading ? '#fff0b3' : '#ca625b', lampX, lampY, lightWidth, lightHeight, lightHeight / 2)
  polygon(ctx, '#596369', [[1, 77], [25, 77], [19, 83], [2, 84]])
  if (cab.mark) drawMark(ctx, cab.mark, 7, 72, 7, '#f6e8d6', mirrored, cab.width - 11)
}

function drawPassengerSide(ctx, train, first, last, reverse) {
  const { length, doors, doorWidth = 19, doorSurround, doorColor, doorCircle, doorEdge, windowMullions, cab } = train
  const left = first ? cab.width + 4 : 7
  const right = length - (last ? cab.width + 4 : 7)
  const centers = train.doorCenters ?? Array.from({ length: doors }, (_, index) => (index + .5) / doors)
  let previousEdge = left
  let markPanel
  function drawWindows(x, width) {
    if (width <= 6) return
    if (train.mark && (!markPanel || width > markPanel.width)) markPanel = { x, width }
    if (train.doubleDeck) {
      windowPane(ctx, x, 34, width, 14, true)
      windowPane(ctx, x, 59, width, 13, true)
    } else {
      windowPane(ctx, x, 40, width, 17, windowMullions)
    }
  }

  for (const center of centers) {
    const x = left + center * (right - left) - doorWidth / 2
    drawWindows(previousEdge + 3, x - previousEdge - 6)
    if (doorSurround) rounded(ctx, doorSurround, x - 3, 33, doorWidth + 6, 47, 2)
    if (doorColor) rounded(ctx, doorColor, x, 35, doorWidth, 43, 2)
    if (doorCircle) {
      ctx.fillStyle = doorCircle
      ctx.beginPath()
      ctx.arc(x + doorWidth / 2, 58, doorWidth * .63, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.strokeStyle = '#39484f99'
    ctx.lineWidth = .9
    ctx.strokeRect(x, 35, doorWidth, 43)
    const leaf = doorWidth / 2
    windowPane(ctx, x + 2, 39, leaf - 3.5, 19)
    windowPane(ctx, x + leaf + 1.5, 39, leaf - 3.5, 19)
    ctx.fillStyle = doorEdge ?? '#3e4e536e'
    ctx.fillRect(x + leaf - .6, 35, doorEdge ? 1.3 : .8, 43)
    previousEdge = x + doorWidth
  }
  drawWindows(previousEdge + 3, right - previousEdge - 6)
  if (train.roundEndWindows) {
    if (!first) rounded(ctx, glass, 9, 43, 11, 11, 5.5)
    if (!last) rounded(ctx, glass, length - 20, 43, 11, 11, 5.5)
  }
  if (markPanel) {
    drawMark(ctx, train.mark, markPanel.x, 76, 5.5, train.markColor ?? '#384b53', reverse, markPanel.width)
  }
}

function drawCar(ctx, train, index, reverse) {
  const { length, cars, body, cab } = train
  const first = index === 0
  const last = index === cars - 1
  const leftEdge = first ? 2 : 1
  const rightEdge = length - (last ? 2 : 1)
  const leftRoof = first ? cab.rake + 3 : 5
  const rightRoof = length - (last ? cab.rake + 3 : 5)
  drawChassis(ctx, train, first, last)
  drawRoof(ctx, train, index + 1, leftRoof, rightRoof)

  ctx.save()
  ctx.beginPath()
  ctx.moveTo(leftEdge, 77)
  ctx.lineTo(leftEdge, first ? 48 : 33)
  ctx.quadraticCurveTo(first ? cab.rake * .37 : leftEdge, 30, leftRoof, 28)
  ctx.lineTo(rightRoof, 28)
  ctx.quadraticCurveTo(last ? length - cab.rake * .37 : rightEdge, 30, rightEdge, last ? 48 : 33)
  ctx.lineTo(rightEdge, 77)
  ctx.quadraticCurveTo(last ? length - 3 : rightEdge, 83, length - (last ? 10 : 5), 83)
  ctx.lineTo(first ? 10 : 5, 83)
  ctx.quadraticCurveTo(first ? 3 : leftEdge, 83, leftEdge, 77)
  ctx.closePath()
  ctx.clip()

  ctx.fillStyle = body
  ctx.fillRect(0, 28, length, 56)
  ctx.fillStyle = '#ffffff64'
  ctx.fillRect(0, 29, length, 2.5)
  drawSidePaint(ctx, train, index)
  ctx.fillStyle = '#313e4a27'
  ctx.fillRect(0, 78, length, 5)
  drawPassengerSide(ctx, train, first, last, reverse)

  if (first) drawCab(ctx, train, false, reverse)
  if (last) {
    ctx.translate(length, 0)
    ctx.scale(-1, 1)
    drawCab(ctx, train, true, !reverse)
  }
  ctx.restore()
}

export function trainLayout(appearance) {
  const train = { length: 222, doors: 4, body: steel, ...appearance }
  const gap = train.articulated ? 1.5 : 2.5
  const step = train.length + gap
  return {
    train,
    height,
    gap,
    width: step * train.cars - gap,
    cars: Array.from({ length: train.cars }, (_, index) => ({
      x: step * index,
      // Leave room to paint the gangway and any shared bogie.
      width: index === train.cars - 1 ? train.length : step + (train.articulated ? 16 : 4),
    })),
  }
}

export function drawTrain(strip, layout, reverse, displayHeight, devicePixelRatio) {
  const { train, cars, gap } = layout
  const area = cars.reduce((total, car) => total + car.width * height, 0)
  const widestCar = Math.max(...cars.map(car => car.width))
  // Each car has its own texture. Limit the total backing store on giant screens.
  const scale = Math.min(displayHeight * devicePixelRatio / height, 4096 / widestCar, Math.sqrt(32_000_000 / area))

  for (const [index, canvas] of Array.from(strip.children).entries()) {
    const car = cars[index]
    canvas.width = Math.ceil(car.width * scale)
    canvas.height = Math.ceil(height * scale)
    const ctx = canvas.getContext('2d')
    if (!ctx) continue
    ctx.scale(canvas.width / car.width, canvas.height / height)
    if (index < cars.length - 1) drawGangway(ctx, train, gap)
    const special = train.specialCar
    drawCar(ctx, special?.numbers.includes(index + 1) ? { ...train, ...special } : train, index, reverse)
  }
}
