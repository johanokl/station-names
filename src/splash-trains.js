const jrWest323 = { model: '323', cars: 8, accent: '#cd6d37', trim: '#efae55', doorColor: '#d58c63', doors: 3 }

// One representative formation per route.
export const trainModels = {
  TY: { model: '5050', cars: 8, accent: '#b63351', trim: '#e891a0' },
  MM: { model: 'Y500', cars: 8, accent: '#293f87', trim: '#e3b849', doorColor: '#aeb8cc' },
  JY: { model: 'E235', cars: 11, accent: '#7fba39', trim: '#b2d362', doorColor: '#87b943' },
  Z: { model: '18000', cars: 10, accent: '#785ba2', trim: '#b19acb', nose: 21 },
  DT: { model: '2020', cars: 10, accent: '#307c61', trim: '#8cbd93', nose: 24 },
  OM: { model: '6020', cars: 7, accent: '#d3742f', trim: '#ecad55', nose: 24 },
  SG: { model: '300', accent: '#1c6754', trim: '#eccd8a', body: '#e6d7ae', doorColor: '#ddcea7', length: 150, cars: 2, doors: 2, belt: [58, 25] },
  HS: { model: '5700', cars: 4, accent: '#236c9d', trim: '#6aacc3', doorColor: '#acccd6' },
  P: jrWest323,
  KK: { model: '2100', cars: 8, length: 200, accent: '#b4393b', trim: '#e2ba92', body: '#b4393b', doors: 2, nose: 19, belt: [36, 26, '#f0dcb0'] },
  KKA: { model: '1000', cars: 8, length: 200, accent: '#c13742', trim: '#ecd2a6', doors: 3, nose: 13 },
  AJC: { model: '225', cars: 8, accent: '#446f8f', trim: '#b98b54', body: '#d3d0c5', doors: 3, nose: 25 },
  G: { model: '1000', cars: 6, length: 178, doors: 3, body: '#e9bb42', accent: '#c88725', trim: '#f1d580', nose: 12, belt: [62, 8] },
  MG: { model: '3020', cars: 8, accent: '#35a0c3', trim: '#8fd3de', nose: 24 },
  TM: { model: '7000', cars: 3, length: 200, doors: 3, accent: '#3b8962', trim: '#a0c368', nose: 17 },
  JN: { model: 'E233-8000', cars: 6, accent: '#d8a625', trim: '#d67a39', nose: 15 },
  F: { model: '17000', cars: 10, accent: '#795042', trim: '#c2a452', nose: 21 },
  S: { model: '10-300', cars: 10, accent: '#84a847', trim: '#3f739b', nose: 14 },
  A: { model: '5500', cars: 8, length: 200, doors: 3, body: '#e6e2d9', accent: '#b44552', trim: '#df9a9f', nose: 23 },
  SI: { model: '40000', cars: 10, accent: '#489bc3', trim: '#83b96a', nose: 26 },
  JRO: jrWest323,
  SS: { model: '2000', cars: 8, body: '#edc645', accent: '#d2a63c', trim: '#f3d77b', doorColor: '#ecc855', nose: 11, belt: [74, 4, '#8e8b80'] },
}

const height = 96
const gap = 5

function rounded(ctx, color, x, y, w, h, radius) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, radius)
  ctx.fill()
}

function windowPane(ctx, x, y, width, height) {
  rounded(ctx, '#273e45', x, y, width, height, 2)
  rounded(ctx, '#50777b', x + 2, y + 2, width - 4, height * .37, 1)
}

function drawRoof(ctx, length, pantograph) {
  rounded(ctx, '#69777a', length * .40, 22, length * .21, 8, 3)
  rounded(ctx, '#8b9794', length * .41, 22, length * .19, 2, 1)
  if (!pantograph) return
  ctx.strokeStyle = '#33484a'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(length * .55, 22)
  ctx.lineTo(length * .44, 7)
  ctx.lineTo(length * .56, 7)
  ctx.lineTo(length * .46, 22)
  ctx.stroke()
}

function drawCab(ctx, length, accent, nose, leading) {
  const edge = length - 3
  ctx.fillStyle = accent
  ctx.fillRect(edge - 21, 29, 23, 53)
  windowPane(ctx, edge - nose - 12, 39, 29, 15)
  rounded(ctx, '#182f36', edge - 18, 57, 13, 4, 1)
  rounded(ctx, leading ? '#ffe3a3' : '#d86860', edge - 7, 73, 7, 4, 1)
}

function drawCar(ctx, train, index) {
  const {
    length, cars, body, accent, trim, doorColor, doors, nose, belt,
  } = train
  const first = index === 0
  const last = index === cars - 1
  const leftInset = first ? nose : 7
  const rightInset = last ? nose : 7
  const [beltTop, beltHeight, beltColor = accent] = belt

  rounded(ctx, '#314346', 10, 77, length - 20, 11, 3)
  for (const x of [length * .18, length * .28, length * .72, length * .82]) {
    rounded(ctx, '#24383b', x - 6, 82, 12, 12, 6)
    rounded(ctx, '#87918c', x - 2.5, 85.5, 5, 5, 2.5)
  }
  drawRoof(ctx, length, index === 1)
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(2, 79)
  ctx.lineTo(2, 45)
  ctx.quadraticCurveTo(4, 28, leftInset, 28)
  ctx.lineTo(length - rightInset, 28)
  ctx.quadraticCurveTo(length - 4, 29, length - 2, 43)
  ctx.lineTo(length - 2, 78)
  ctx.quadraticCurveTo(length - 2, 83, length - 9, 83)
  ctx.lineTo(9, 83)
  ctx.quadraticCurveTo(2, 83, 2, 79)
  ctx.closePath()
  ctx.clip()
  ctx.fillStyle = body
  ctx.fillRect(0, 28, length, 55)
  ctx.fillStyle = '#293c4228'
  ctx.fillRect(0, 75, length, 8)
  ctx.fillStyle = '#ffffff75'
  ctx.fillRect(0, 30, length, 3)
  ctx.fillStyle = beltColor
  ctx.fillRect(0, beltTop, length, beltHeight)
  ctx.fillStyle = trim
  ctx.fillRect(0, beltTop + beltHeight, length, 3)

  const left = first ? nose + 15 : 8
  const right = length - (last ? nose + 15 : 8)
  const bay = (right - left) / doors
  const doorWidth = 19
  for (let door = 0; door < doors; door++) {
    const x = left + door * bay
    const doorX = x + (bay - doorWidth) * .28
    const glassX = doorX + doorWidth + 4
    windowPane(ctx, glassX, 40, x + bay - glassX - 2, 17)
    if (doorColor) rounded(ctx, doorColor, doorX, 36, doorWidth, 42, 2)
    ctx.strokeStyle = '#38474888'
    ctx.lineWidth = 1
    ctx.strokeRect(doorX, 36, doorWidth, 42)
    windowPane(ctx, doorX + 2, 40, 6, 14)
    windowPane(ctx, doorX + 11, 40, 6, 14)
    ctx.fillStyle = '#34484a77'
    ctx.fillRect(doorX + 9, 37, 1, 40)
  }
  if (last) drawCab(ctx, length, accent, nose, true)
  if (first) {
    ctx.translate(length, 0)
    ctx.scale(-1, 1)
    drawCab(ctx, length, accent, nose, false)
  }
  ctx.restore()
}

export function drawTrain(canvas, line, appearance = {}) {
  const train = {
    length: 222,
    cars: 4,
    doors: 4,
    nose: 14,
    body: '#d7dcda',
    accent: line.color,
    trim: '#e1e6de',
    belt: [62, 9],
    ...appearance,
  }
  const width = train.cars * (train.length + gap) - gap
  const scale = Math.min(2, 4096 / width)
  canvas.width = Math.round(width * scale)
  canvas.height = Math.round(height * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(scale, scale)
  for (let index = 0; index < train.cars; index++) {
    if (index > 0) rounded(ctx, '#34494c', -gap - 2, 55, gap + 4, 17, 2)
    drawCar(ctx, train, index)
    ctx.translate(train.length + gap, 0)
  }
}
