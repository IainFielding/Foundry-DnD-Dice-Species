/** What moves on the sets for World of Warcraft's species, by set. They're written as index.mjs says. */
export const AZEROTH = {
  dracthyr: /* glsl */`
    // Obsidian scales, with the magic of all five flights curling across them, and a visage's gold at the edges
    vec2 p = (spot + (side.xy * 60.0)) / 7.0, cell;
    float far = dndScales(vec2(p.x, -p.y), cell);
    vec3 own = dndHash(vec3(cell, side.z * 20.0));
    paint = mix(#10141c, #343c4c, own.x);
    paint = mix(paint, #04060a, smoothstep(0.55, 1.0, far));
    paint = mix(paint, #b08848, smoothstep(0.72, 0.84, far) * smoothstep(1.0, 0.90, far) * 0.55);
    vec3 flights[6] = vec3[6](#e8a838, #38a0ff, #40d068, #ff4830, #a060f0, #e8a838);
    vec3 bend = dndNoise(vec3((spot + (side.yz * 60.0)) / 34.0, time * 0.12));
    float stream = (dot(spot, vec2(0.60, 0.80)) / 15.0) + (bend.x * 4.0) - (time * 0.30), band = floor(stream), in_ = abs(fract(stream) - 0.5) * 2.0;
    vec3 magic = flights[int(mod(band, 5.0))];
    float run = smoothstep(0.30, 0.75, dndNoise(vec3((spot / 19.0) + (band * 3.0), time * 0.45)).y);
    float core = smoothstep(0.24, 0.04, in_) * run, haze = smoothstep(0.95, 0.10, in_) * run;
    paint = mix(paint, magic * 0.75, haze * 0.55 * (1.0 - (far * 0.5)));
    paint = mix(paint, mix(magic, #ffffff, 0.45), core);
    shine = magic * ((core * 0.40) + (haze * 0.10));
    rim = #b88c40;
    glow = magic * ((core * 0.38) + (haze * 0.07));`,
  draenei: /* glsl */`
    // Crystal from the Exodar with the Light in it, and the marks of a people who've had to leave everywhere
    vec3 own;
    float edge = dndTiles(((spot * vec2(1.0, 0.55)) + (side.xy * 80.0)) / 15.0, own);
    vec2 slope = own.xy - 0.5;
    float light = 0.5 + (0.5 * sin((dot(spot, slope) * 0.16) + (own.z * 20.0) + (time * 0.7)));
    paint = mix(#241458, #6458d0, light);
    paint = mix(paint, #50a8e0, smoothstep(0.6, 1.0, own.y) * light * 0.7);
    paint = mix(paint, #c8c0ff, (1.0 - smoothstep(0.02, 0.06, edge)) * 0.6);
    // A sign of the Light: a ring that's broken in four, with a long point in each gap
    float r = length(q), a = atan(q.y, q.x) + (time * 0.12), soft = max(1.2 * dndPixel / dndReach, 0.015);
    float quarter = (fract((a / 6.2832 * 4.0)) - 0.5) * 6.2832 / 4.0;
    float sign_ = smoothstep(soft, -soft, abs(r - 0.98) - (0.050 * smoothstep(0.10, 0.70, abs(quarter)))) * step(0.13, abs(quarter));
    sign_ = max(sign_, smoothstep(soft, -soft, abs(quarter * r) - (0.075 * smoothstep(0.42, 0.0, abs(r - 1.12)))) * step(abs(r - 1.12), 0.42));
    float hymn = 0.55 + (0.45 * sin((time * 0.9) + (side.x * 6.0)));
    paint = mix(paint, #180c40, smoothstep(0.10, 0.0, abs(r - 0.98) - 0.05) * 0.35);
    paint = mix(paint, mix(#e0a840, #fff4c0, hymn), sign_);
    shine = (#ffcc58 * sign_ * hymn * 0.35) + (#7068ff * light * light * 0.05);
    rim = #8c80ff;
    glow = (#ffc848 * sign_ * hymn * 0.36) + (#6860ff * light * light * 0.05);`,
  earthen: /* glsl */`
    // Made by the titans, and still working: hexagons of stone that rise and settle, with their maker's light between them
    vec2 p = (spot + (side.xy * 80.0)) / 17.0, cell;
    float edge = dndHexes(p, cell);
    vec3 own = dndHash(vec3(cell, 4.0));
    float lift = pow(0.5 + (0.5 * sin((time * 0.75) + (own.x * 6.0) - (dot(cell, vec2(0.5, 0.3))))), 2.0);
    float rock = dndCloud(vec3((spot + (own.xy * 60.0)) / 9.0, 3.0)).x, grit = dndNoise(vec3(spot / 1.4, 8.0)).x;
    vec3 stone = mix(#4c4038, #a08c74, (rock * 0.7) + (grit * 0.2) + (own.z * 0.15));
    paint = stone * mix(0.66, 1.10, lift);
    // Some have a gem set in them
    float gem = step(0.72, own.y);
    vec3 jewel = own.z < 0.5 ? #f0a020 : #38c8a0;
    vec2 at = p - (floor(p) + 0.5);
    float cut = smoothstep(0.27, 0.29, edge) * gem, facet = 0.5 + (0.5 * sin((atan(at.y, at.x) * 3.0) + (time * 0.6)));
    paint = mix(paint, #2c2420, smoothstep(0.23, 0.25, edge) * gem);
    paint = mix(paint, jewel * mix(0.35, 1.0, facet), cut);
    float gap = 0.030 + (0.025 * lift), open = 1.0 - smoothstep(gap, gap + 0.025, edge);
    float bevel = (1.0 - smoothstep(gap + 0.02, gap + 0.09, edge)) * (1.0 - open);
    paint = mix(paint, #d8c4a0, bevel * 0.45);
    float run = pow(0.5 + (0.5 * sin((dot(spot, vec2(0.055, 0.080))) - (time * 1.4) + (side.z * 6.0))), 3.0);
    paint = mix(paint, mix(#0c3c60, #a8ecff, run), open);
    shine = (#38b0ff * open * run * 0.55) + (jewel * cut * facet * 0.14);`,
  forsaken: /* glsl */`
    // A torn banner the colour of a bruise. Blight runs down it and bubbles, and there's bone where the cloth has gone
    vec2 p = spot + (side.xy * 60.0);
    float weave = 0.5 + (0.25 * (sin(p.x * 2.6) + sin(p.y * 2.6)));
    vec3 rot = dndCloud(vec3(p / 23.0, 3.0));
    paint = mix(#281838, #604878, rot.x) * (0.82 + (0.22 * weave));
    // Holes, with frayed edges
    float torn = rot.y + ((dndNoise(vec3(p / 3.2, 5.0)).x - 0.5) * 0.16), gone = smoothstep(0.605, 0.625, torn);
    float grain = dndNoise(vec3(p.x / 2.4, p.y / 11.0, 9.0)).x;
    vec3 bone = mix(#6c6450, #c0b494, grain);
    bone = mix(bone, #281c1c, 1.0 - smoothstep(0.0, 0.035, abs(dndNoise(vec3(p / 11.0, 14.0)).z - 0.5)));
    paint = mix(paint, #100818, smoothstep(0.555, 0.605, torn) * 0.8);
    paint = mix(paint, bone * mix(0.35, 1.0, smoothstep(0.62, 0.70, torn)), gone);
    // Runs of it, each with a drop at the end
    float lane = floor(p.x / 9.0), x = (fract(p.x / 9.0) - 0.5) * 9.0;
    vec3 own = dndHash(vec3(lane, 7.0, side.z * 20.0));
    float fall = fract((time * (0.045 + (own.x * 0.05))) + own.y), head = 75.0 - (fall * 170.0), up = spot.y - head;
    x += sin((spot.y * 0.10) + (own.z * 9.0)) * 1.4;
    float run = dndLine(x, 0.8 + (1.1 * exp(-max(up, 0.0) / 14.0))) * step(0.0, up) * smoothstep(95.0, 30.0, up);
    run = max(run, smoothstep(2.9, 2.2, length(vec2(x, up * 0.75)))) * step(0.42, own.z);
    vec3 slime = mix(#3c7c10, #c0f040, clamp(0.45 - (x * 0.22), 0.0, 1.0));
    paint = mix(paint, slime, run);
    vec2 at = dndPlace(spot + (side.yz * 80.0), 17.0, own);
    float life = fract((time * 0.23) + own.x), size = 0.55 * sqrt(life) * smoothstep(1.0, 0.94, life);
    float bubble = smoothstep(size, size - 0.10, length(at)) * step(0.66, own.z), hole = smoothstep(size - 0.10, size - 0.26, length(at));
    paint = mix(paint, mix(#a8e030, #345c14, hole * 0.7), bubble);
    shine = #80e010 * max(run, bubble) * 0.09;`,
  goblin: /* glsl */`
    // Whatever was lying about, bolted together. It's making a noise. The paint says to stand back, and so does the fuse
    vec2 p = spot + (side.xy * 80.0);
    vec2 cell = floor(p / vec2(34.0, 23.0));
    p.x += mod(cell.y, 2.0) * 17.0;
    cell = floor(p / vec2(34.0, 23.0));
    vec2 at = (fract(p / vec2(34.0, 23.0)) - 0.5) * vec2(34.0, 23.0);
    vec3 own = dndHash(vec3(cell, 5.0));
    float rattle = sin((time * 21.0) + (own.x * 40.0)) * 0.22 * smoothstep(0.55, 0.95, sin((time * 0.9) + (own.y * 12.0)));
    at += rattle;
    float brush = dndNoise(vec3(at.x / 13.0, at.y * 1.3, own.x * 20.0)).x, rust = smoothstep(0.48, 0.70, dndCloud(vec3(p / 11.0, 3.0)).x);
    vec3 metal = own.x < 0.40 ? #587048 : (own.x < 0.72 ? #606468 : #8c5c30);
    paint = metal * mix(0.62, 1.10, brush);
    float stripe = smoothstep(-0.12, 0.12, sin((at.x + at.y) * 0.80));
    paint = mix(paint, mix(#201c18, #d89c14, stripe) * mix(0.78, 1.0, brush), step(0.74, own.z) * step(abs(at.y), 7.5));
    paint = mix(paint, #6c3010, rust * 0.70);
    vec2 edge = vec2(17.0, 11.5) - abs(at);
    float near = min(edge.x, edge.y);
    paint *= mix(0.30, 1.0, smoothstep(0.3, 1.3, near));
    // Bolts, with a slot in each
    vec2 bolt = edge - 3.1;
    float head = smoothstep(1.75, 1.45, length(bolt)), slot = dndLine(dndTurn(bolt, own.y * 6.0).x, 0.30);
    paint = mix(paint, mix(#c4b48c, #2c2820, slot), head);
    // The fuse goes along the seams, spitting
    float fuse = fract((time * 0.12) + (side.x * 1.0)), there = abs(spot.x - ((fuse - 0.5) * 190.0));
    float line = dndLine(at.y - 11.2 + (sin(at.x * 0.5) * 0.4), 0.55);
    float spark = exp(-length(vec2(there, (at.y - 11.2))) / 2.6);
    float spit = smoothstep(0.62, 0.80, dndNoise(vec3(spot / 1.7, time * 11.0)).x) * exp(-length(vec2(there, at.y - 11.2)) / 7.5);
    paint = mix(paint, #c8a878, line);
    paint = mix(paint, #fff0a0, clamp((spark * 1.6) + (spit * 1.4), 0.0, 1.0));
    shine = #ffa020 * ((spark * 0.9) + (spit * 0.7));`,
  haranir: /* glsl */`
    // Down in the rootways: roots as thick as roads, and everything that grows on them has a light of its own
    vec2 p = spot + (side.xy * 70.0);
    vec3 bend = dndNoise(vec3(p / 40.0, 3.0));
    vec3 deep = dndCloud((dndDeep(16.0) / 26.0) + 4.0);
    paint = mix(#0c1430, #24386c, smoothstep(0.25, 0.8, deep.x));
    float root = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i);
      vec2 at = dndTurn(p, 0.5 + (n * 1.25));
      float y = at.y + (sin((at.x * 0.045) + (n * 3.0)) * 9.0) + ((bend.x - 0.5) * 22.0), size = 38.0 - (n * 9.0);
      float lane = (fract(y / size) - 0.5) * size, wide = 7.0 - (n * 2.4) + (sin((at.x * 0.09) + floor(y / size)) * 1.2);
      float here = dndLine(lane, wide);
      float bark = dndNoise(vec3(at.x / 13.0, lane * 0.95, 5.0 + n)).x;
      paint = mix(paint, #04060e, smoothstep(wide + 4.0, wide, abs(lane)) * 0.75);
      paint = mix(paint, mix(#38281c, #a87c50, clamp((bark * 0.7) + 0.25 - (abs(lane) / wide * 0.45) + (lane / wide * 0.12), 0.0, 1.0)), here);
      root = max(root * (1.0 - here), here);
    }
    // Caps, seen from above, with gills of light
    vec3 own;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 23.0, own);
    float size = 0.40 + (own.y * 0.45), r = length(at) / size, wake = pow(0.5 + (0.5 * sin((time * 0.8) + (own.x * 30.0))), 2.0);
    float cap = smoothstep(1.0, 0.90, r) * step(0.50, own.z), gill = 0.5 + (0.5 * sin(atan(at.y, at.x) * 16.0));
    vec3 tone = own.x < 0.5 ? #38e8d0 : #e060e8;
    paint = mix(paint, mix(tone * 0.22, tone, wake * mix(0.45, 1.0, gill * smoothstep(0.25, 0.6, r))), cap);
    paint = mix(paint, #f0fff8, smoothstep(0.24, 0.14, abs(r - 0.28)) * cap * wake * 0.6);
    // Spores
    vec3 which;
    float spore = smoothstep(0.13, 0.03, dndSpeck((dndDeep(5.0) + vec3(0.0, time * 3.5, 0.0)) / 11.0, which)) * step(0.5, which.x);
    paint = mix(paint, #c0ffe8, spore * 0.9);
    shine = (tone * cap * wake * 0.40) + (#80ffd8 * spore * 0.30);
    rim = #2c9c9c;
    glow = (tone * cap * wake * 0.42) + (#60ffd0 * spore * 0.25);`,
  mechagnome: /* glsl */`
    // Better than flesh: enamel over brass, with a current running round the tracks and lamps that say it's all fine
    vec2 p = spot + (side.xy * 90.0);
    float brush = dndNoise(vec3(p.x * 1.1, p.y / 18.0, 3.0)).x;
    paint = mix(#48626c, #8ca4a8, brush);
    float size = 11.0, light = 0.0;
    vec2 cell = floor(p / size), at = fract(p / size) - 0.5;
    vec3 own = dndHash(vec3(cell, 6.0));
    // Tracks that turn corners: each square joins two pairs of its sides
    if ( own.x < 0.5 ) at.x = -at.x;
    vec2 corner = (at.x + at.y) > 0.0 ? at - 0.5 : at + 0.5;
    float ring = length(corner) - 0.5, way = atan(abs(corner.y), abs(corner.x)) / 1.5708;
    float track = dndLine(ring * size, 1.05), groove = dndLine(ring * size, 1.9);
    float run = pow(0.5 + (0.5 * sin((dot(cell, vec2(1.1, 0.8))) + (way * 1.0) - (time * 2.0))), 6.0);
    paint = mix(paint, #18282c, groove * 0.85);
    paint = mix(paint, mix(#c08c40, #a0fff4, run), track);
    light = track * run;
    // Dials with a hand each, and lamps
    vec3 dial;
    vec2 to = dndPlace(spot + (side.yz * 90.0), 39.0, dial);
    float r = length(to) * 1.25, a = atan(to.y, to.x), here = step(0.40, dial.z);
    float face = smoothstep(0.98, 0.94, r) * here;
    vec3 plate = mix(#f0e4c4, #c0a478, smoothstep(0.3, 1.0, r));
    float tick = smoothstep(0.80, 0.95, cos(a * 12.0)) * step(0.60, r) * step(r, 0.76);
    float hand = (sin((time * 0.8) + (dial.x * 20.0)) * 1.9) + (0.12 * sin(time * 9.0));
    vec2 turned = dndTurn(to, -hand);
    float needle = smoothstep(0.07, 0.04, abs(turned.y)) * step(-0.12, turned.x) * step(turned.x, 0.52);
    plate = mix(plate, #38241c, tick);
    plate = mix(plate, #c02818, max(needle, smoothstep(0.13, 0.10, length(to))));
    plate = mix(plate, #a87430, smoothstep(0.80, 0.83, r));
    paint = mix(paint, #14201f, smoothstep(1.12, 0.95, r) * here * 0.6);
    paint = mix(paint, plate, face);
    shine = #30e8e0 * light * (1.0 - face) * 0.50;`,
  pandaren: /* glsl */`
    // Black and white, going round each other for ever, with peach blossom coming down and a mug of something nearby
    vec2 p = (spot + (side.xy * 60.0)) / 25.0;
    vec3 bend = dndNoise(vec3(p * 0.8, (time * 0.07) + 3.0));
    p += (bend.xy - 0.5) * 1.9;
    float flow = sin((p.x * 2.1) + (sin((p.y * 1.7) + (time * 0.22)) * 1.4)) + sin((p.y * 2.3) - (p.x * 0.7));
    float brush = dndNoise(vec3((spot + (bend.yz * 40.0)) / vec2(8.0, 1.5), side.x * 9.0)).x;
    float ink = smoothstep(-0.16, 0.16, flow + ((brush - 0.5) * 0.55));
    paint = mix(#d8d0bc, #1c2024, ink);
    paint *= mix(0.92, 1.10, brush);
    paint = mix(paint, #a87830, (1.0 - smoothstep(0.0, 0.16, abs(flow - 0.52))) * 0.75);
    // It has to be dark behind the number
    paint = mix(paint, #20342c, smoothstep(1.02, 0.72, length(q * vec2(0.9, 1.0))) * 0.88);
    vec3 own;
    vec2 at = dndPlace(spot + (side.yz * 80.0) + vec2(sin((time * 0.6) + (spot.y * 0.03)) * 7.0, time * 5.5), 21.0, own);
    at = dndTurn(at, (own.x * 6.2832) + (time * (own.y - 0.5) * 1.3));
    float a = atan(at.y, at.x), petals = 0.46 + (0.24 * abs(cos(a * 2.5))), r = length(at);
    float bloom = smoothstep(0.05, -0.05, r - petals) * step(0.55, own.z);
    paint = mix(paint, mix(#e85880, #ffd0dc, smoothstep(0.10, 0.60, r)), bloom);
    paint = mix(paint, #f8d048, smoothstep(0.17, 0.10, r) * bloom);
    shine = #ff80a0 * bloom * 0.05;`,
  tauren: /* glsl */`
    // A blanket from the plains, in bands, with the sun coming up through it and the wind getting under one corner
    vec2 p = spot + (side.xy * 70.0);
    p.y += sin((spot.x * 0.05) - (time * 0.9)) * 1.6;
    vec3 bands[5] = vec3[5](#7c2c1c, #1c5058, #b06c24, #40281c, #8c3c1c);
    float row = floor(p.y / 15.0), y = fract(p.y / 15.0);
    vec3 own = dndHash(vec3(row, 5.0, 9.0));
    paint = bands[int(mod(row, 5.0))];
    vec3 thread = own.x < 0.5 ? #f0d8a0 : #e0a044;
    // Steps, diamonds or arrows: all made of small squares, as they'd have to be
    vec2 knot = floor(vec2(p.x, fract(p.y / 15.0) * 15.0) / 1.25);
    float x = abs(mod(knot.x, 16.0) - 8.0), up = abs(knot.y - 5.5), pattern = 0.0;
    float kind = mod(row, 3.0);
    if ( kind < 0.5 ) pattern = step(abs((x * 0.62) - up), 0.9);
    else if ( kind < 1.5 ) pattern = max(step(x + up, 4.2), step(abs(x + up - 6.8), 0.7));
    else pattern = step(abs(mod((knot.x * 0.5) + (up * 1.0), 6.0) - 2.0), 0.9);
    paint = mix(paint, thread, pattern * step(0.08, y) * step(y, 0.92));
    paint = mix(paint, #180c08, dndLine((min(y, 1.0 - y)) * 15.0, 0.6));
    vec2 in_ = fract(p / 1.25) - 0.5;
    paint *= 1.02 - (0.55 * dot(in_, in_)) - (0.10 * step(0.5, fract(p.x / 2.5)));
    float dawn = pow(0.5 + (0.5 * sin((dot(spot, vec2(0.022, 0.030))) - (time * 0.6) + (side.z * 6.0))), 3.0);
    paint = mix(paint, paint * vec3(1.7, 1.35, 0.95), dawn * 0.75);
    shine = #ffa040 * pattern * dawn * 0.10;`,
  troll: /* glsl */`
    // The loa are watching, mon. Masks in jade and gold on temple stone, and their eyes light when they've made up their minds
    vec2 p = spot + (side.xy * 90.0);
    float rock = dndCloud(vec3(p / 12.0, 3.0)).x;
    paint = mix(#123c40, #2c7470, rock);
    // A key pattern cut in it
    vec2 k = floor(p / 2.6);
    float mx = mod(k.x, 8.0), my = mod(k.y + (floor(k.x / 8.0) * 4.0), 8.0);
    float ring = max(abs(mx - 3.5), abs(my - 3.5)), key = max(step(abs(ring - 3.5), 0.1), step(abs(ring - 1.5), 0.1) * step(1.0, abs(mx - my)));
    paint = mix(paint, #0c2428, key * 0.75);
    vec3 own;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 40.0, own);
    float r = length(at * vec2(1.15, 0.92)), here = step(0.25, own.z), wake = pow(0.5 + (0.5 * sin((time * 0.8) + (own.x * 30.0))), 3.0);
    vec2 h = vec2(abs(at.x), at.y);
    // Plumes, the face, its brow, eyes, nose, teeth and tusks
    float a = atan(at.y, h.x), plume = smoothstep(0.03, -0.03, r - 1.0 - (0.15 * sin(a * 15.0))) * step(0.10, at.y + (h.x * 0.2));
    paint = mix(paint, mix(#c83818, #f0a020, step(0.0, sin(a * 15.0 + 1.5))), plume * here);
    float face = smoothstep(0.03, -0.03, r - 0.80) * here;
    vec3 mask = mix(#a86c20, #f0c860, clamp(0.55 + (at.y * 0.5) - (h.x * 0.25), 0.0, 1.0));
    mask = mix(mask, #1c7c68, step(0.0, sin((at.y * 15.0) + (h.x * 9.0))) * step(0.34, h.x));
    mask = mix(mask, #4c1c0c, smoothstep(0.045, 0.015, abs(h.y - 0.40 + (h.x * -0.35))) * step(h.x, 0.62));
    vec2 e = h - vec2(0.30, 0.14);
    float socket = smoothstep(0.03, -0.03, length(e * vec2(1.0, 1.5)) - 0.20), eye = smoothstep(0.03, -0.03, length(e * vec2(1.0, 1.5)) - 0.12);
    mask = mix(mask, #1c0c08, socket);
    mask = mix(mask, mix(#5c2410, #a0ff70, wake), eye);
    mask = mix(mask, #6c3410, smoothstep(0.03, -0.01, h.x - (0.05 + ((0.12 - h.y) * 0.22))) * step(h.y, 0.12) * step(-0.20, h.y));
    float mouth = step(h.x, 0.42) * step(abs(h.y + 0.42), 0.13);
    mask = mix(mask, mix(#fff0c8, #2c1008, step(0.62, abs(fract(h.x * 6.0) - 0.5) * 2.0)), mouth);
    paint = mix(paint, mask, face);
    float tusk = smoothstep(0.02, -0.02, abs(length(h - vec2(0.30, -0.10)) - 0.50) - (0.075 * smoothstep(0.15, -0.6, h.y))) * step(0.28, h.x) * step(h.y, 0.12) * here;
    paint = mix(paint, #f8f0d0, tusk);
    shine = #70ff48 * eye * face * wake * 0.55;`,
  vulpera: /* glsl */`
    // Dunes at dusk with the sand coming off the tops, a caravan's lamps far off, and small prints that go straight past the trap
    vec2 p = spot + (side.xy * 60.0);
    float sky = q.y + (dndCloud(vec3(spot / 40.0, side.x * 9.0)).x * 0.35);
    paint = mix(#d86840, #2c1c50, smoothstep(0.35, 1.45, sky));
    vec3 own;
    float star = smoothstep(0.16, 0.05, dndSpeck(dndSpot / 8.5, own)) * (0.5 + (0.5 * sin((time * 1.6) + (own.x * 40.0))));
    paint = mix(paint, #fff0d0, star * smoothstep(0.7, 1.3, q.y));
    float lamps = 0.0;
    for ( int i = 0; i < 4; i++ ) {
      float n = float(i), x = (q.x * (1.0 + (n * 0.14))) + (side.y * 30.0) + (n * 7.0);
      float top = 0.72 - (n * 0.52) + (sin((x * 1.5) + (time * 0.05 * (n + 1.0))) * 0.24) + (sin((x * 3.7) + (n * 2.0)) * 0.07), under = top - q.y;
      float here = smoothstep(0.0, max(1.5 * dndPixel / dndReach, 0.015), under);
      vec3 sand = mix(mix(#5c2c40, #a05428, n / 3.0), mix(#c87c60, #ffc070, n / 3.0), exp(-max(under, 0.0) * 9.0) * 0.85);
      sand *= 1.0 - (0.45 * smoothstep(0.10, 0.60, under));
      float ripple = sin((under * (34.0 - (n * 5.0))) + (sin((x * 5.0) + n) * 1.4) + (time * 0.5));
      sand *= 0.94 + (0.08 * ripple);
      paint = mix(paint, sand, here);
      // Blown off the top
      float blow = smoothstep(0.50, 0.80, dndNoise(vec3((x * 5.0) - (time * 2.6), q.y * 15.0, n * 5.0)).x) * exp(-abs(under + 0.04) * 22.0);
      paint = mix(paint, #ffd8a0, blow * 0.65);
      if ( n < 0.5 ) lamps = smoothstep(0.075, 0.035, length(vec2((fract((x * 2.2) - (time * 0.06)) - 0.5) / 2.2, under - 0.035))) * step(0.35, fract(floor((x * 2.2) - (time * 0.06)) * 0.618));
      else lamps *= 1.0 - here;
    }
    paint = mix(paint, #fff0a0, lamps);
    // Left, right, left, right
    vec2 walk = dndTurn(spot + vec2(0.0, dndReach * 0.95), 0.28);
    float pace = floor(walk.x / 9.0), foot = mod(pace, 2.0) < 0.5 ? 1.0 : -1.0;
    dndUnit = 4.6;
    vec2 at = vec2((fract(walk.x / 9.0) - 0.5) * 9.0, walk.y - (foot * 3.0)) / dndUnit;
    float print_ = dndIcon(@paw-print, dndTurn(at, 1.5708)) * smoothstep(0.0, 0.25, fract((time * 0.09) - (pace * 0.06))) * smoothstep(1.0, 0.7, fract((time * 0.09) - (pace * 0.06)));
    paint = mix(paint, #ffdc9c, print_ * 0.80);
    shine = #ffb040 * lamps * 0.6;`,
  worgen: /* glsl */`
    // Good Gilnean wallpaper, and something's been at it. It's raining behind, and the moon's out, and so is whoever did it
    vec2 p = spot + (side.xy * 70.0);
    vec2 grid = p / vec2(21.0, 29.0);
    grid.y += mod(floor(grid.x), 2.0) * 0.5;
    vec2 at = (fract(grid) - 0.5) * vec2(21.0, 29.0);
    vec2 h = vec2(abs(at.x), at.y);
    float grain = dndNoise(vec3(spot.x / 1.1, spot.y / 5.0, 3.0)).x;
    paint = mix(#1c2c30, #28444c, grain * 0.6);
    // A damask: a drop with leaves curling out of it
    float drop_ = length(vec2(h.x * 1.25, h.y + (h.x * 0.6))) - 5.0;
    float leaf = min(abs(length(h - vec2(5.2, 5.2)) - 3.8), abs(length(h - vec2(5.6, -6.4)) - 4.4));
    float figure = max(dndLine(drop_, 0.55), smoothstep(-1.8, -2.4, drop_));
    figure = max(figure, dndLine(leaf, 0.75) * step(0.8, h.x));
    figure = max(figure, dndLine(h.x, 0.4) * step(6.0, abs(h.y)));
    float gas = 0.75 + (0.25 * sin((time * 0.7) + (side.y * 6.0)));
    paint = mix(paint, mix(#6c6448, #b8a470, grain) * gas, figure);
    // What shows through the slashes
    vec2 torn = dndTurn(spot + ((side.yz - 0.5) * 36.0), 0.95 + ((side.x - 0.5) * 1.3));
    float ragged = (dndNoise(vec3(torn / vec2(4.0, 1.6), side.z * 20.0)).x - 0.5) * 2.2;
    float lane = (fract((torn.y / 13.0) + 0.5) - 0.5) * 13.0, which = floor((torn.y / 13.0) + 0.5);
    float wide = 4.3 * sqrt(max(1.0 - pow((torn.x + (which * 6.0)) / 46.0, 2.0), 0.0));
    float open = smoothstep(0.5, -0.5, abs(lane) + ragged - wide) * step(abs(which), 1.5) * step(0.1, wide);
    float curl = smoothstep(2.4, 0.4, abs(lane) + ragged - wide) * step(abs(which), 1.5) * step(0.1, wide) * (1.0 - open);
    float fur = dndNoise(vec3(torn.y / 0.9, torn.x / 11.0, 7.0)).x;
    vec3 night = mix(#0c1424, #38507c, fur);
    float rain = smoothstep(0.72, 0.84, dndNoise(vec3(spot.x / 0.9, (spot.y / 13.0) + (time * 2.4), 4.0)).x);
    float moon = pow(0.5 + (0.5 * sin((torn.x * 0.05) - (time * 0.8))), 3.0);
    night = mix(night, #b0d0ff, (rain * 0.45) + (moon * fur * 0.65));
    paint = mix(paint, #d8d0b8, curl * 0.85);
    paint = mix(paint, night, open);
    shine = #80b0ff * open * ((moon * fur * 0.22) + (rain * 0.05));`
};
