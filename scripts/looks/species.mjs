/** What moves on the sets for the Player's Handbook's species, by set. They're written as index.mjs says. */
export const HANDBOOK = {
  aasimar: /* glsl */`
    // Wings folded over each other, and dawn going through them. A halo turns round each number
    vec2 p = (spot + (side.xy * 60.0)) / 11.0, cell;
    float far = dndScales(vec2(p.x, -p.y), cell);
    vec3 own = dndHash(vec3(cell, side.x * 9.0));
    float dawn = pow(0.5 + (0.5 * sin((spot.y * 0.045) - (spot.x * 0.02) - (time * 0.8) + (side.z * 6.0))), 2.0);
    paint = mix(#6c4870, #b88894, own.x * 0.6);
    paint = mix(paint, #f0b890, dawn * 0.55);
    // Each feather's barbs and its edge
    paint = mix(paint, #44284c, smoothstep(1.05, 0.55, length(q)) * 0.60);
    float barb = 0.5 + (0.5 * sin((abs(p.x - cell.x) * 16.0) + (far * 14.0)));
    paint *= mix(0.86, 1.04, barb);
    paint = mix(paint, #3c2448, smoothstep(0.70, 1.0, far) * 0.7);
    float r = length(q), a = atan(q.y, q.x);
    float ring = dndLine((r - 1.0) * dndReach, 1.1);
    float ray = smoothstep(0.55, 0.95, cos((a * 12.0) + (time * 0.35))) * smoothstep(1.02, 1.08, r) * smoothstep(1.36, 1.16, r);
    float halo = max(ring, ray * 0.8);
    paint = mix(paint, #fff0b8, halo);
    shine = (#ffc870 * halo * 0.30) + (#ffa878 * dawn * 0.05);
    rim = #ffd898;
    glow = #ffc468 * ((halo * 0.30) + (dawn * 0.05));`,
  dragonborn: /* glsl */`
    // Heavy scales, with a breath going through them: fire, cold, lightning, acid and poison, each in turn
    vec2 p = (spot + (side.xy * 60.0)) / 10.0, cell;
    float far = dndScales(p, cell);
    vec3 own = dndHash(vec3(cell, side.z * 20.0));
    vec3 breaths[6] = vec3[6](#ff6418, #80d8ff, #4c70ff, #a4d020, #30b060, #ff6418);
    float when = (time * 0.22) - (dot(cell, vec2(0.012, 0.030))) + (side.x * 0.4), part = fract(when);
    int which = int(mod(floor(when), 5.0));
    float breath = smoothstep(0.0, 0.10, part) * (1.0 - smoothstep(0.30, 0.85, part));
    vec3 hot = breaths[which];
    paint = mix(#5c3018, #9c6028, own.x);
    // A ridge down the middle of each, and dark under the one above
    paint *= 0.75 + (0.45 * smoothstep(0.9, 0.0, abs(p.x - cell.x)));
    paint = mix(paint, #1c0c08, smoothstep(0.62, 1.0, far));
    float lip = smoothstep(0.55, 0.80, far) * smoothstep(1.0, 0.86, far);
    paint = mix(paint, hot, breath * mix(0.18, 0.95, lip));
    shine = hot * breath * lip * 0.35;`,
  dwarf: /* glsl */`
    // Knotwork cut in the mountain and filled with metal, that heats as the bellows go
    float rock = dndCloud(vec3((spot + (side.xy * 60.0)) / 15.0, 3.0)).x, grit = dndNoise(vec3(spot / 1.4, side.z * 20.0)).x;
    paint = mix(#24262c, #5c5c60, (rock * 0.8) + (grit * 0.2));
    vec2 p = dndTurn(spot + (side.xy * 90.0), 0.7854) / 15.0;
    vec2 cell = floor(p), at = fract(p) - 0.5;
    float over = mod(cell.x + cell.y, 2.0);
    // Bands that go over and under, each with a line down both its sides
    float across = abs(at.x), down = abs(at.y);
    float up = step(0.5, over);
    float one = max(dndLine((across - 0.24) * 15.0, 0.75), dndLine(across * 15.0, 0.4) * 0.7);
    float two = max(dndLine((down - 0.24) * 15.0, 0.75), dndLine(down * 15.0, 0.4) * 0.7);
    float cutone = mix(step(0.32, down), 1.0, up), cuttwo = mix(1.0, step(0.32, across), up);
    float metal = max(one * cutone, two * cuttwo);
    float under = max(step(across, 0.24) * cutone, step(down, 0.24) * cuttwo);
    paint = mix(paint, #14161c, under * 0.45);
    float bellows = pow(0.5 + (0.5 * sin(time * 1.1)), 2.0);
    float heat = smoothstep(0.35, 0.75, dndNoise(vec3((spot + (side.yz * 50.0)) / 24.0, time * 0.25)).x) * mix(0.45, 1.0, bellows);
    vec3 band = mix(#b08840, #ff7418, smoothstep(0.1, 0.6, heat));
    band = mix(band, #ffe49c, smoothstep(0.65, 1.0, heat));
    paint = mix(paint, band, metal);
    shine = #ff6410 * ((metal * heat * 0.40) + (under * heat * 0.05));`,
  elf: /* glsl */`
    // Four hours of trance: silver tendrils growing through a twilight wood, and the odd leaf coming down
    vec3 air = dndCloud(vec3((spot + (side.xy * 60.0)) / 34.0, time * 0.05));
    paint = mix(#0c3038, #28705c, smoothstep(0.25, 0.8, air.x));
    paint = mix(paint, #604c98, smoothstep(0.52, 0.85, air.y) * 0.6);
    vec2 p = spot + (side.yz * 90.0);
    float light = 0.0;
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i);
      vec2 at = dndTurn(p, (n * 1.05) + 0.4);
      float y = at.y + (sin((at.x * 0.075) + (n * 2.0) + (time * 0.25)) * 8.0) + (sin((at.x * 0.031) - (time * 0.17)) * 7.0);
      float lane = (fract(y / 40.0) - 0.5) * 40.0;
      float stem = dndLine(lane, 0.65);
      // Curls that come off it on both sides
      float step_ = at.x / 17.0, way = mod(floor(step_), 2.0) < 0.5 ? 1.0 : -1.0;
      vec2 to = vec2((fract(step_) - 0.5) * 17.0, (lane * way) - 5.6);
      float r = length(to), a = atan(to.y, to.x);
      float curl = dndLine(r - 5.4 + (0.75 * (a + 1.6)), 0.5) * step(r, 6.6) * step(-1.6, a);
      float run = pow(0.5 + (0.5 * sin((at.x * 0.05) - (time * 0.9) + (n * 2.0))), 3.0);
      float vine = max(stem, curl);
      paint = mix(paint, mix(#7ca8a0, #f0fff4, run), vine * mix(0.8, 1.0, run));
      light = max(light, vine * run);
    }
    vec3 own;
    vec2 at = dndPlace(spot + (side.xy * 60.0) + vec2(sin(time * 0.6) * 5.0, time * 5.0), 30.0, own);
    float leaf = dndIcon(@oak-leaf, dndTurn(at * 1.3, (own.x * 6.0) + (time * (own.y - 0.5)))) * step(0.62, own.z);
    paint = mix(paint, mix(#d8a840, #a0d070, own.x), leaf);
    shine = #a0ffe0 * light * 0.10;`,
  gnome: /* glsl */`
    // A burrow full of gems and small illusions: rings of colour that pop out of nowhere, and are gone if you look
    float soil = dndCloud(vec3((spot + (side.xy * 60.0)) / 12.0, 3.0)).x;
    paint = mix(#2c1c30, #5c3c48, soil);
    vec3 own;
    float edge = dndTiles((spot + (side.yz * 80.0)) / 12.0, own);
    float gem = step(0.60, own.z) * smoothstep(0.10, 0.16, edge);
    vec3 tone = 0.5 + (0.5 * cos(6.2832 * (own.x + vec3(0.0, 0.33, 0.67))));
    float glint = pow(0.5 + (0.5 * sin((own.y * 30.0) + (time * 1.3) + (dot(spot, own.xy - 0.5) * 0.25))), 4.0);
    paint = mix(paint, tone * mix(0.28, 0.75, glint), gem);
    paint = mix(paint, #ffffff, gem * smoothstep(0.75, 1.0, glint) * 0.4);
    vec3 trick;
    vec2 at = dndPlace(spot + (side.xy * 90.0), 42.0, trick);
    float life = fract((time * 0.16) + trick.z), r = length(at) * dndUnit, a = atan(at.y, at.x);
    float size = 15.0 * smoothstep(0.0, 0.35, life), fade = smoothstep(0.0, 0.1, life) * smoothstep(1.0, 0.6, life);
    // It winds as it opens
    float wind = dndLine((fract((r / 4.4) - (a / 6.2832) - (time * 0.35)) - 0.5) * 4.4, 0.85) * smoothstep(size, size - 1.5, r) * fade;
    vec3 shade = 0.5 + (0.5 * cos(6.2832 * ((r * 0.035) + trick.x - (time * 0.08) + vec3(0.0, 0.33, 0.67))));
    shade = mix(shade, #ffffff, 0.25);
    float spark = smoothstep(0.86, 0.98, cos(a * 7.0)) * dndLine(r - (size * 1.12), 1.0) * fade;
    paint = mix(paint, shade, max(wind, spark));
    shine = (shade * max(wind, spark) * 0.22) + (tone * gem * glint * 0.10);`,
  goliath: /* glsl */`
    // Skin like a mountainside, with marks for the giants in the family: each side has one of the six
    float rock = dndCloud(vec3((spot + (side.xy * 70.0)) / 22.0, 3.0)).x, fine = dndNoise(vec3(spot / 2.0, side.z * 20.0)).x;
    paint = mix(#48505c, #8c949c, (rock * 0.85) + (fine * 0.15));
    float strata = abs(fract((spot.y / 13.0) + (rock * 2.2)) - 0.5);
    paint *= 0.82 + (0.4 * strata);
    // Cloud, fire, frost, hill, stone and storm
    vec3 kin[6] = vec3[6](#d8e4ff, #ff7830, #70dcff, #90c040, #d0b078, #a880ff);
    vec3 blood = kin[int(min(side.x * 6.0, 5.0))];
    float r = length(q), a = atan(q.x, q.y);
    float turn = (a / 6.2832 * 6.0) + 0.5, across = (fract(turn) - 0.5) * 6.2832 / 6.0 * r;
    float soft = max(1.2 * dndPixel / dndReach, 0.015), wide = 0.05;
    // Blocks and steps, as they'd be cut in stone
    float mark = smoothstep(soft, -soft, abs(r - 0.93) - wide) * step(0.12, abs(across));
    mark = max(mark, smoothstep(soft, -soft, abs(max(abs(across) * 1.6, abs(r - 1.22)) - 0.16) - 0.035));
    mark = max(mark, smoothstep(soft, -soft, abs(abs(across) + ((r - 1.60) * 0.8)) - wide) * step(1.45, r));
    float beat = pow(0.5 + (0.5 * sin((time * 0.9) - (r * 2.2) + (side.y * 6.0))), 2.0);
    paint = mix(paint, #20242c, smoothstep(0.02, 0.0, abs(r - 0.93) - wide - 0.03) * 0.25);
    paint = mix(paint, mix(blood * 0.32, blood, 0.25 + (beat * 0.75)), mark);
    shine = blood * mark * beat * 0.16;`,
  halfling: /* glsl */`
    // A quilt somebody's grandmother made, with a four-leaf clover on it for luck. Firelight goes over it
    vec2 p = (spot + (side.xy * 90.0)) / 24.0, cell = floor(p), at = (fract(p) - 0.5) * 24.0;
    vec3 own = dndHash(vec3(cell, 4.0));
    vec3 cloth[5] = vec3[5](#2c6c38, #a84828, #b07c20, #2c5c80, #7c3454);
    int which = int(min(own.x * 5.0, 4.0));
    paint = cloth[which];
    vec3 thread = mix(paint, #fff0c8, 0.55);
    // Checks, stripes, spots or plain
    float check = step(0.0, sin(at.x * 1.05) * sin(at.y * 1.05)), stripe = smoothstep(-0.2, 0.2, sin((at.x + at.y) * 1.1));
    float spots = smoothstep(1.5, 1.1, length((fract((at / 6.0) + 0.5) - 0.5) * 6.0));
    float print_ = own.y < 0.28 ? check * 0.35 : (own.y < 0.52 ? stripe * 0.35 : (own.y < 0.76 ? spots * 0.7 : 0.0));
    paint = mix(paint, thread, print_);
    float weave = 0.5 + (0.25 * (sin(spot.x * 3.2) + sin(spot.y * 3.2)));
    paint *= 0.88 + (0.16 * weave);
    // Four hearts round a middle
    float lucky = step(0.72, own.z);
    vec2 leaf = dndTurn(at, 0.7854 + (0.12 * sin((time * 0.8) + (own.x * 20.0))));
    leaf = vec2(max(abs(leaf.x), abs(leaf.y)), min(abs(leaf.x), abs(leaf.y)));
    float petal = length((leaf - vec2(5.0, 1.9)) / vec2(3.5, 2.5));
    float clover = max(smoothstep(1.05, 0.92, petal), step(leaf.x, 4.4) * smoothstep(0.4, 0.0, leaf.y - (leaf.x * 0.62))) * lucky;
    paint = mix(paint, #f4e8c4, lucky * smoothstep(10.2, 9.8, length(at)));
    paint = mix(paint, mix(#1c6c2c, #48a848, smoothstep(0.2, 2.2, leaf.y)), clover);
    // Stitches along the seams
    vec2 edge = 12.0 - abs(at);
    float near = min(edge.x, edge.y), run = edge.x < edge.y ? at.y : at.x;
    paint *= mix(0.55, 1.0, smoothstep(0.0, 1.0, near));
    paint = mix(paint, #fff4d8, dndLine(near - 1.7, 0.35) * step(0.35, fract(run / 2.4)));
    float fire = dndNoise(vec3(spot / 38.0, time * 0.55)).x;
    paint *= mix(0.80, 1.22, smoothstep(0.25, 0.75, fire));
    shine = #ff9030 * smoothstep(0.45, 0.85, fire) * 0.05;`,
  human: /* glsl */`
    // A tapestry with every colour of thread in it, still being woven. The gold one goes wherever it likes
    vec2 p = spot + (side.xy * 90.0);
    float warp = floor(p.x / 3.2), weft = floor(p.y / 3.2);
    vec2 at = fract(p / 3.2) - 0.5;
    float over = mod(warp + weft, 2.0);
    vec3 a = dndHash(vec3(floor(warp / 3.0), 5.0, 1.0)), b = dndHash(vec3(9.0, floor(weft / 3.0), 2.0));
    vec3 tones[6] = vec3[6](#a83030, #205c9c, #287850, #c08428, #683c90, #387c90);
    vec3 one = tones[int(min(a.x * 6.0, 5.0))], two = tones[int(min(b.x * 6.0, 5.0))];
    paint = mix(one, two, over) * (1.0 - (0.75 * pow(abs(mix(at.x, at.y, over)) * 2.0, 2.0)));
    paint *= mix(0.92, 0.72, abs(mix(at.y, at.x, over)) * 2.0);
    float line = 0.0, lead = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), x = n < 0.5 ? spot.x : spot.y, y = n < 0.5 ? spot.y : spot.x;
      float path = (sin((x * 0.052) + (side.y * 9.0) + (n * 2.0)) * 13.0) + (sin((x * 0.021) - (time * 0.10) + (side.z * 9.0)) * 15.0);
      float gold = dndLine(y - path - ((n - 0.5) * 34.0), 1.5);
      float head = fract((x / 130.0) - (time * 0.13) + (n * 0.5));
      line = max(line, gold);
      lead = max(lead, gold * smoothstep(0.55, 1.0, head));
    }
    float twist = 0.5 + (0.5 * sin((spot.x + spot.y) * 1.7));
    paint = mix(paint, mix(#c08c28, #ffe8a0, max(lead, twist * 0.5)), line);
    shine = #ffc850 * lead * 0.22;`,
  orc: /* glsl */`
    // Hands in red ochre on a cave wall, over older marks, by firelight. They flare when the die hits something
    float hide = dndCloud(vec3((spot + (side.xy * 60.0)) / 17.0, 3.0)).x, grain = dndNoise(vec3(spot / 1.7, side.x * 20.0)).x;
    paint = mix(#2c3830, #687464, (hide * 0.8) + (grain * 0.2));
    // Herds and spears, scratched in
    vec2 p = dndTurn(spot + (side.yz * 70.0), 0.5);
    float lane = (fract(p.y / 7.0) - 0.5) * 7.0;
    vec3 row = dndHash(vec3(floor(p.y / 7.0), floor(p.x / 22.0), 6.0));
    float old = dndLine(lane + (sin(p.x * 0.4) * 0.5), 0.45) * step(0.55, row.x) * step(0.3, grain);
    paint = mix(paint, #181c18, old * 0.7);
    vec3 own;
    vec2 at = dndPlace(spot + (side.xy * 90.0), 31.0, own);
    vec2 hand = dndTurn(at * 1.02, (own.x - 0.5) * 1.1);
    hand.x *= own.y < 0.5 ? 1.0 : -1.0;
    // A palm, then four fingers and a thumb: where each starts and ends
    float off = (length((hand - vec2(0.0, -0.42)) / vec2(0.40, 0.42)) - 1.0) * 0.40;
    const vec4 FINGERS[5] = vec4[5](vec4(-0.32, -0.20, -0.52, 0.40), vec4(-0.12, 0.0, -0.18, 0.74), vec4(0.10, 0.0, 0.13, 0.80), vec4(0.30, -0.10, 0.42, 0.62), vec4(0.28, -0.52, 0.80, -0.08));
    for ( int i = 0; i < 5; i++ ) {
      vec2 along = FINGERS[i].zw - FINGERS[i].xy, to = hand - FINGERS[i].xy;
      off = min(off, length(to - (along * clamp(dot(to, along) / dot(along, along), 0.0, 1.0))) - 0.105);
    }
    float palm = smoothstep(0.035, -0.035, off + ((grain - 0.5) * 0.05));
    float spatter = smoothstep(1.35, 0.7, length(at)) * smoothstep(0.62, 0.78, dndNoise(vec3(spot / 1.8, own.x * 20.0)).y);
    float worn = mix(0.72, 1.0, smoothstep(0.10, 0.45, grain + (hide * 0.3)));
    vec3 ochre = mix(#a03c1c, #ff4824, dndHit);
    paint = mix(paint, ochre, max(palm * worn, spatter * 0.35));
    float fire = dndNoise(vec3((spot + (side.yz * 50.0)) / 32.0, time * 0.45)).x;
    paint *= mix(0.80, 1.14, smoothstep(0.25, 0.75, fire));
    shine = #ff2c0c * palm * worn * dndHit * 0.55;`,
  tiefling: /* glsl */`
    // Three legacies in one blood: the fire goes from the Hells' red to the Abyss's violet to the grave's cold green
    float r = length(q);
    vec3 bend = dndCloud(vec3(spot / 27.0, (time * 0.10) + (side.x * 9.0)));
    vec2 p = spot + ((bend.xy - 0.5) * 46.0);
    float wisp = dndNoise(vec3(p.x / 9.0, (p.y / 24.0) - (time * 0.35), side.y * 9.0)).x;
    vec3 fires[4] = vec3[4](#ff2c18, #c030ff, #38d890, #ff2c18);
    float legacy = mod((time * 0.075) + (side.z * 0.5) + (bend.z * 0.3), 3.0);
    int which = int(floor(legacy));
    vec3 fire = mix(fires[which], fires[which + 1], smoothstep(0.65, 1.0, fract(legacy)));
    paint = mix(#14060c, #4c1024, smoothstep(0.25, 0.8, bend.x));
    float flame = smoothstep(0.52, 0.76, wisp), core = smoothstep(0.70, 0.86, wisp);
    paint = mix(paint, fire * 0.55, flame);
    paint = mix(paint, mix(fire, #fff0d0, 0.45), core);
    // A pair of horns on each side, wherever there's room beside the number: above it, in a corner, or in the middle of a d4
    vec3 where = vec3(0.0, 1.08, 0.50);
    if ( dndReach > 80.0 ) where = vec3(-0.69, 0.0, 0.27);
    else if ( dndReach > 55.0 ) where = vec3(0.0, 0.0, 0.52);
    else if ( dndReach > 50.0 ) where = vec3(-0.68, 0.66, 0.32);
    else if ( dndReach > 43.0 ) where = vec3(0.0, 0.88, 0.30);
    vec2 at = (q - where.xy) / where.z, h = vec2(abs(at.x), at.y);
    float soft = clamp(1.3 * dndPixel / (where.z * dndReach), 0.02, 0.2);
    // What's left of one circle once another's cut out of it, and a stone between them
    float cut = max(max(length(at) - 0.95, 0.80 - length(at - vec2(0.0, 0.42))), 0.12 - h.x);
    float gem = h.x + (abs(at.y + 0.62) * 0.7) - 0.17;
    float horn = smoothstep(soft, -soft, cut), brow = smoothstep(soft, -soft, gem);
    float ridge = 0.5 + (0.5 * sin(atan(at.y - 0.42, h.x) * 26.0));
    paint = mix(paint, #0a0306, smoothstep(0.24, 0.02, min(cut, gem)) * 0.92);
    paint = mix(paint, mix(#6c4c4c, #f4dcc4, (ridge * 0.14) + (0.86 * smoothstep(0.02, -0.16, cut))), horn);
    paint = mix(paint, mix(fire, #ffffff, 0.35), brow);
    horn = max(horn, smoothstep(0.24, 0.02, cut) * 0.8);
    shine = fire * ((flame * 0.16) + (core * 0.35)) * (1.0 - horn);
    rim = fire * 0.75;
    glow = fire * ((flame * 0.10) + (core * 0.30)) * (1.0 - horn);`
};

/** For the species of Eberron. */
export const EBERRON = {
  changeling: /* glsl */`
    // Pale and blank underneath. Faces go over it one after another, and none of them stays
    vec3 bend = dndCloud(vec3(spot / 30.0, (time * 0.07) + (side.x * 9.0)));
    paint = mix(#a0a4b8, #dcdce8, smoothstep(0.25, 0.75, bend.x));
    float when = (time * 0.16) + (bend.y * 0.9) + (dot(q, vec2(0.10, 0.16))) + (side.y * 3.0), part = fract(when), now = mod(floor(when), 4.0);
    float worn = smoothstep(0.10, 0.16, part) * (1.0 - smoothstep(0.76, 0.82, part));
    float seam = max(1.0 - smoothstep(0.0, 0.035, abs(part - 0.13)), 1.0 - smoothstep(0.0, 0.035, abs(part - 0.79)));
    vec2 p = spot + (side.xy * 60.0), cell;
    vec3 face;
    if ( now < 0.5 ) {
      // Scales
      float far = dndScales(p / 6.0, cell);
      face = mix(#c85c38, #702030, smoothstep(0.3, 1.0, far));
    } else if ( now < 1.5 ) {
      // Fur
      float fur = dndNoise(vec3(p.x / 1.3, (p.y + (sin(p.x * 0.12) * 5.0)) / 11.0, 4.0)).x;
      face = mix(#6c4018, #dca858, fur);
    } else if ( now < 2.5 ) {
      // Bark and leaf
      float ring = dndNoise(vec3(p.x / 14.0, p.y / 4.0, 8.0)).x;
      face = mix(#1c5838, #74b068, smoothstep(0.3, 0.7, ring));
    } else {
      // Stars
      vec3 own;
      float star = smoothstep(0.17, 0.05, dndSpeck(dndSpot / 9.0, own));
      face = mix(mix(#201c60, #5838a0, bend.z), #ffffff, star);
    }
    paint = mix(paint, face, worn * 0.92);
    paint = mix(paint, #ffffff, seam * 0.75);
    shine = #c0c8ff * seam * 0.12;`,
  kalashtar: /* glsl */`
    // Somebody else's dream behind the eyes: petals of light that open and close, the same on every side
    float r = length(q), a = atan(q.x, q.y);
    float breathe = 0.5 + (0.5 * sin(time * 0.55));
    vec3 dream = dndCloud((dndDeep(18.0) / 34.0) + vec3(0.0, time * 0.06, time * 0.04));
    paint = mix(#101850, #3c4cac, smoothstep(0.25, 0.8, dream.x));
    paint = mix(paint, #7848b8, smoothstep(0.55, 0.85, dream.y) * 0.6);
    float light = 0.0, soft = max(1.3 * dndPixel / dndReach, 0.02);
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i), count = 6.0 + (n * 3.0);
      float fold = abs(fract((a / 6.2832 * count) + (n * 0.5)) - 0.5) * 2.0;
      float edge = (0.72 + (n * 0.34)) + ((0.26 + (0.14 * breathe)) * pow(1.0 - (fold * fold), 0.7));
      float petal = 1.0 - smoothstep(0.015, 0.015 + soft, abs(r - edge));
      float fill = smoothstep(edge, edge - 0.35, r) * smoothstep(0.60, 0.85, r);
      paint = mix(paint, #8cc0ff, fill * 0.16);
      float wave = 0.45 + (0.55 * sin((time * 0.9) - (n * 1.3)) * sin((time * 0.9) - (n * 1.3)));
      light = max(light, petal * wave);
    }
    paint = mix(paint, #e4f0ff, light);
    shine = (#80a8ff * light * 0.45) + (#9060ff * smoothstep(0.6, 0.9, dream.y) * 0.08);
    rim = #7c94ff;
    glow = #6c90ff * light * 0.42;`,
  khoravar: /* glsl */`
    // Two bloodlines, wound together: a leaf-green ribbon and a blue one that cross and cross again, with gold where they meet
    vec2 p = dndTurn(spot, 0.62) + (side.xy * 70.0);
    float cloud = dndCloud(vec3(p / 30.0, time * 0.04)).x;
    paint = mix(#1c2438, #3c4c68, cloud);
    float row = floor(p.y / 36.0), y = (fract(p.y / 36.0) - 0.5) * 36.0;
    float x = (p.x * 0.105) + (row * 1.7) - (time * 0.35);
    float light = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), way = 1.0 - (2.0 * n);
      // Which is on top changes each time they cross. The one drawn last is
      float top = step(0.0, cos(x)) * 2.0 - 1.0;
      float who = way * top;
      float off = (y - (sin(x) * 10.0 * who)) / sqrt(1.0 + pow(cos(x) * 1.05, 2.0));
      vec3 ribbon = who > 0.0 ? mix(#1c7848, #68c878, 0.5 + (off / 9.0)) : mix(#2458a8, #70b4f0, 0.5 + (off / 9.0));
      float strand = 0.86 + (0.14 * sin((off * 3.4)));
      paint = mix(paint, #0c1020, smoothstep(6.4, 4.4, abs(off)) * 0.7);
      paint = mix(paint, ribbon * strand, dndLine(off, 4.4));
      paint = mix(paint, #ecd088, dndLine(abs(off) - 4.1, 0.45));
    }
    float meet = exp(-pow(sin(x) * 3.2, 2.0)) * exp(-(y * y) / 24.0);
    float glint = pow(0.5 + (0.5 * sin((time * 1.2) + (row * 2.0) + (floor(x / 3.1416) * 1.9))), 3.0);
    paint = mix(paint, #ffe8a0, meet * mix(0.25, 0.95, glint));
    shine = #ffd070 * meet * glint * 0.28;`,
  shifter: /* glsl */`
    // The change comes on: fur bristles across the skin in a wave, and eyes open in it, then it goes back under
    vec2 p = spot + (side.xy * 60.0);
    vec3 bend = dndCloud(vec3(p / 26.0, 3.0));
    vec3 skin = mix(#8c5434, #b87c50, bend.x);
    float tide = smoothstep(-0.35, 0.35, sin((time * 0.65) - (dot(spot, vec2(0.018, 0.030))) + (side.z * 1.5)) + ((bend.y - 0.5) * 1.1));
    vec2 comb = dndTurn(p, 0.25 + ((bend.z - 0.5) * 0.5));
    float hair = dndNoise(vec3(comb.x / 1.0, (comb.y / 15.0) + (tide * 0.4), 5.0)).x, tuft = dndNoise(vec3(comb.x / 3.4, comb.y / 19.0, 9.0)).x;
    vec3 fur = mix(#241408, #b07838, (hair * 0.65) + (tuft * 0.35));
    float band = smoothstep(0.08, 0.30, sin((p.x * 0.16) + (bend.y * 8.0) + (p.y * 0.06)));
    fur = mix(fur, fur * 0.35, band * 0.7);
    float edge = smoothstep(0.30, 0.62, tide + ((hair - 0.5) * 0.7));
    paint = mix(skin * (0.92 + (0.10 * hair)), fur, edge);
    vec3 own;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 33.0, own);
    // Two eyes, a little apart
    vec2 eye = vec2(abs(at.x) - 0.42, at.y - (abs(at.x) * 0.22) + 0.09);
    float lids = 0.24 * smoothstep(0.55, 0.95, tide) * step(0.25, own.z) * step(sin((time * 1.1) + (own.x * 30.0)), 0.985);
    float open = smoothstep(0.03, -0.03, abs(eye.y) - (lids * max(1.0 - pow(abs(eye.x) / 0.34, 2.0), 0.0))) * step(0.02, lids);
    float slit = smoothstep(0.075, 0.04, abs(eye.x));
    paint = mix(paint, mix(mix(#ffd040, #e87c10, abs(eye.x) * 3.0), #100804, slit), open);
    shine = #ffa818 * open * (1.0 - slit) * 0.35;`,
  warforgedkin: /* glsl */`
    // Roots of living wood under steel plates, with something bright going along them, and a ghulra that's nobody else's
    vec2 p = spot + (side.xy * 80.0);
    float light = 0.0;
    vec3 wood = dndNoise(vec3(p.x / 2.2, p.y / 17.0, 4.0));
    vec3 cords = mix(#20140c, #6c4828, wood.x);
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), y = p.x + (sin((p.y * 0.07) + (n * 2.4)) * 6.0) + (n * 6.0);
      float lane = (fract(y / 12.0) - 0.5) * 12.0, which = floor(y / 12.0);
      float vein = dndLine(lane, 0.80);
      float run = pow(0.5 + (0.5 * sin((p.y * 0.09) + (time * 1.6) + (which * 2.1) + (n * 3.0))), 4.0);
      cords *= mix(1.0, 0.45, smoothstep(4.0, 6.0, abs(lane)));
      cords = mix(cords, mix(#145c60, #90fff0, run), vein);
      light = max(light, vein * run);
    }
    vec3 own;
    float edge = dndTiles(p / 36.0, own);
    float plate = smoothstep(0.050, 0.066, edge), brush = dndNoise(vec3(dndTurn(spot, own.x * 3.0) * vec2(1.4, 0.10), own.y * 20.0)).x;
    float sweep = pow(0.5 + (0.5 * sin((dot(spot, vec2(0.05, 0.035))) - (time * 0.7) + (own.z * 3.0))), 4.0);
    vec3 steel = mix(#40484c, #949c9c, (brush * 0.6) + (own.z * 0.25)) + (#c8d0d0 * sweep * 0.22);
    steel = mix(steel, #c0a064, (1.0 - smoothstep(0.066, 0.110, edge)) * 0.75);
    paint = mix(cords, steel, plate);
    // The ghulra: a ring with lines out of it, different on each side
    float r = length(q), a = atan(q.y, q.x) + (side.z * 6.2832);
    float soft = max(1.2 * dndPixel / dndReach, 0.015), spoke = floor(a * 9.0 / 6.2832);
    vec3 mine = dndHash(vec3(mod(spoke, 9.0), side.xy * 30.0));
    float off = (fract(a * 9.0 / 6.2832) - 0.5) * 6.2832 / 9.0 * r;
    float rune = smoothstep(soft, -soft, abs(r - 0.90) - 0.022) * step(0.25, mine.y);
    rune = max(rune, smoothstep(soft, -soft, abs(off) - 0.022) * step(0.90, r) * step(r, 1.0 + (mine.x * 0.34)) * step(0.35, mine.z));
    float hum = 0.55 + (0.45 * sin(time * 0.8));
    paint = mix(paint, mix(#186468, #a0fff0, hum), rune);
    shine = #30e8d8 * ((light * (1.0 - plate) * 0.45) + (rune * hum * 0.30));`
};

/** For the species of Ravenloft. */
export const RAVENLOFT = {
  dhampir: /* glsl */`
    // Black silk over cold skin, and what goes through the veins isn't always its own. It speeds up when it's hungry
    vec3 bend = dndCloud(vec3((spot + (side.xy * 60.0)) / 28.0, 3.0));
    float fold = sin((spot.x * 0.07) + (bend.x * 9.0) - (time * 0.15));
    paint = mix(#0c080e, #34202c, smoothstep(-0.6, 1.0, fold));
    paint += #503848 * pow(max(fold, 0.0), 8.0) * 0.35;
    float beat = fract(time * 0.42), pulse = exp(-beat * 5.0) + (0.7 * exp(-abs(beat - 0.20) * 14.0));
    float light = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), size = 25.0 - (n * 12.0);
      vec3 net = dndNoise(vec3((spot + (side.yz * 70.0) + ((bend.xy - 0.5) * 20.0)) / size, 6.0 + (n * 9.0)));
      float vein = 1.0 - smoothstep(0.0, mix(0.055, 0.045, n), abs(net.x - 0.5));
      float run = smoothstep(0.35, 0.65, dndNoise(vec3(spot / 26.0, (time * 0.4) + n)).y);
      vein *= mix(1.0, 0.6, n);
      paint = mix(paint, mix(#5c0814, #e8182c, clamp((pulse * 0.7) + (run * 0.4), 0.0, 1.0)), vein);
      light = max(light, vein * (0.25 + (pulse * 0.75)));
    }
    // Now and then, a bite
    vec3 own;
    vec2 at = dndPlace(spot + (side.xy * 90.0), 46.0, own);
    float hole = min(length(at - vec2(0.24, 0.0)), length(at + vec2(0.24, 0.0))), drip = max(abs(abs(at.x) - 0.24) - 0.035, max(at.y, -at.y - (0.25 + (0.45 * fract((time * 0.10) + own.x)))));
    float wound = max(smoothstep(0.13, 0.09, hole), smoothstep(0.03, -0.01, drip)) * step(0.52, own.z);
    paint = mix(paint, #ff2c3c, wound);
    shine = #ff1428 * ((light * 0.20) + (wound * 0.12));`,
  hexblood: /* glsl */`
    // A bargain with a hag: a crown of living thorn round each number, in a bog with lights in it that aren't lanterns
    vec3 bog = dndCloud(vec3((spot + (side.xy * 60.0)) / 27.0, time * 0.08));
    paint = mix(#0c1c1c, #2c5448, smoothstep(0.25, 0.8, bog.x));
    paint = mix(paint, #54306c, smoothstep(0.52, 0.85, bog.y) * 0.75);
    float wisp = 0.0;
    vec3 own;
    vec2 at = dndPlace(spot + (side.yz * 90.0) + (vec2(sin(time * 0.5), cos(time * 0.37)) * 6.0), 29.0, own);
    wisp = exp(-dot(at, at) * 7.0) * step(0.45, own.z) * pow(0.5 + (0.5 * sin((time * 0.9) + (own.x * 30.0))), 2.0);
    vec3 lure = mix(#80ff90, #d070ff, step(0.5, own.y));
    paint = mix(paint, lure, clamp(wisp * 1.3, 0.0, 1.0));
    float r = length(q), a = atan(q.y, q.x) + (side.z * 6.2832), soft = max(1.2 * dndPixel / dndReach, 0.015), crown = 0.0, shade = 0.0;
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i);
      float twig = r - 1.06 - (0.12 * sin((a * (3.0 + n)) + (n * 2.1) + (0.18 * sin((time * 0.6) + n))));
      float thorn = pow(abs(fract((a * 11.0 / 6.2832) + (n * 0.33)) - 0.5) * 2.0, 5.0) * 0.17;
      float wide = 0.040 + (thorn * step(0.0, twig * (n < 1.5 ? 1.0 : -1.0)));
      float here = smoothstep(soft, -soft, abs(twig) - wide);
      shade = max(shade, smoothstep(0.08, 0.0, abs(twig) - wide));
      paint = mix(paint, #060c0c, smoothstep(0.05, 0.0, abs(twig) - wide) * 0.75);
      paint = mix(paint, mix(#4c3428, #b89878, clamp(0.5 + (twig * 9.0), 0.0, 1.0)), here);
      crown = max(crown, here);
    }
    shine = lure * wisp * 0.45 * (1.0 - crown);
    rim = #58a870;
    glow = lure * wisp * 0.55 * (1.0 - crown);`,
  lupin: /* glsl */`
    // Grey fur with the hackles up, that lies down again, as cloud goes over the moon
    vec2 p = spot + (side.xy * 60.0);
    vec3 bend = dndNoise(vec3(p / 38.0, 3.0));
    float wind = sin((p.y * 0.04) + (p.x * 0.02) - (time * 0.9));
    vec2 comb = dndTurn(p, ((bend.x - 0.5) * 1.5) + (wind * 0.07));
    // Locks of fur that hang over the ones below
    float row = floor((comb.y / 11.0) + (dndNoise(vec3(comb.x / 3.2, 4.0, 2.0)).x * 0.9)), in_ = fract((comb.y / 11.0) + (dndNoise(vec3(comb.x / 3.2, 4.0, 2.0)).x * 0.9));
    float hair = dndNoise(vec3((comb.x / 0.95) + (row * 7.0), comb.y / 13.0, row)).x, lock_ = dndNoise(vec3((comb.x / 3.6) + (row * 5.0), row * 3.0, 6.0)).x;
    float moon = smoothstep(0.30, 0.70, dndCloud(vec3((spot + vec2(time * 5.0, 0.0)) / 42.0, (time * 0.04) + (side.z * 9.0))).x);
    paint = mix(#1c2028, #707884, (hair * 0.55) + (lock_ * 0.40));
    paint *= mix(0.55, 1.12, smoothstep(0.0, 0.55, in_));
    paint = mix(paint, #dce8f8, moon * smoothstep(0.45, 0.85, (hair * 0.7) + (in_ * 0.35)) * 0.75);
    paint *= mix(0.75, 1.10, moon);
    // Claws, right through it
    vec2 torn = dndTurn(spot + ((side.yz - 0.5) * 30.0), 0.9 + ((side.y - 0.5) * 1.2));
    float lane = (fract(torn.y / 8.0) - 0.5) * 8.0, taper = 1.0 - smoothstep(6.0, 34.0, abs(torn.x + (floor(torn.y / 8.0) * 5.0)));
    float claw = dndLine(lane, 1.25 * taper) * step(0.05, taper) * step(abs(torn.y), 11.9) * step(0.5, side.z);
    paint = mix(paint, #500c14, claw * 0.9);
    shine = #a0c0ff * moon * 0.03;`,
  reborn: /* glsl */`
    // Not all of it was always the same person. The stitches hold, and now and then the storm that woke it jumps between them
    vec3 own;
    float edge = dndTiles((spot + (side.xy * 80.0)) / 33.0, own);
    float skin = dndCloud(vec3(spot / 13.0, own.x * 20.0)).x;
    vec3 tones[4] = vec3[4](#5c6c74, #6c7c64, #7c6874, #4c5c78);
    paint = tones[int(min(own.x * 4.0, 3.0))] * mix(0.68, 1.15, skin);
    float vein = 1.0 - smoothstep(0.0, 0.035, abs(dndNoise(vec3(spot / 13.0, own.y * 20.0)).y - 0.5));
    paint = mix(paint, #2c3c64, vein * 0.40);
    paint = mix(paint, #381c28, (1.0 - smoothstep(0.03, 0.13, edge)) * 0.75);
    float cut = 1.0 - smoothstep(0.012, 0.030, edge);
    paint = mix(paint, #10080c, cut);
    // Stitches go across the seam, by which way that runs
    vec2 slope = vec2(dFdx(edge), dFdy(edge));
    vec2 across = normalize(vec2(dot(slope, vec2(dFdx(spot.x), dFdx(spot.y))), dot(slope, vec2(dFdy(spot.x), dFdy(spot.y)))) + 0.00001);
    float run = abs(fract(((spot.x * 0.7071) + (spot.y * 0.7071)) / 5.0) - 0.5) * 5.0, runb = abs(fract(((spot.x * 0.7071) - (spot.y * 0.7071)) / 5.0) - 0.5) * 5.0;
    float stitch = (abs(across.x + across.y) < abs(across.x - across.y) ? dndLine(run, 0.55) : dndLine(runb, 0.55)) * (1.0 - smoothstep(0.075, 0.090, edge));
    paint = mix(paint, #e8dcc0, stitch);
    // Sparks along the seams
    float jump = pow(dndNoise(vec3(spot / 24.0, time * 1.3)).x, 3.0) * smoothstep(0.45, 0.75, dndNoise(vec3(side.x * 9.0, 2.0, time * 0.7)).x);
    float arc = exp(-abs(edge - 0.02 - ((dndNoise(vec3(spot / 3.5, time * 7.0)).x - 0.5) * 0.10)) * 60.0) * smoothstep(0.08, 0.30, jump);
    paint = mix(paint, #c8f0ff, arc);
    shine = #58b8ff * arc * 0.75;
    rim = #3c78a8;
    glow = #48a8ff * arc * 0.65;`
};
