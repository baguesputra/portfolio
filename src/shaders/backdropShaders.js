export const VERTEX_SHADER_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

export const SILK_FRAGMENT_SHADER = `
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTheme;

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

float silkHeight(vec2 p, float aspect, float t, float scr, float vel, vec2 ptr, float ptrAmt) {
  vec2 rp = rot2(-0.34) * p;
  rp.y += scr * 2.15;

  // Localized pointer silk ripple
  vec2 ptrPos = (ptr - 0.5) * vec2(aspect, 1.0);
  vec2 dPtr = p - ptrPos;
  float ptrDist = dot(dPtr, dPtr);
  float ripple = exp(-ptrDist * 4.8) * sin(sqrt(ptrDist) * 10.0 - t * 2.2) * ptrAmt * 0.085;

  // Two-pass organic silk domain warp coupled strongly to scroll progress
  float q = snoise(vec3(rp * 0.82, t * 0.11 + scr * 0.85));
  float r = snoise(vec3(rp * 1.18 + vec2(q * 0.65, -q * 0.52), t * 0.14 + scr * 1.45));

  float foldA = sin(rp.x * 2.35 + rp.y * 1.45 + r * 2.75 + scr * 2.8 + t * 0.22);
  float foldB = cos(rp.x * 1.40 - rp.y * 2.20 + q * 2.10 - scr * 1.9 + t * 0.16);
  float body = 0.62 * foldA + 0.38 * foldB + 0.28 * r;

  return (body * (1.0 + vel * 0.24)) + ripple;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  vec2 ptrUV = vec2(uPointer.x, 1.0 - uPointer.y);
  float t = uTime;
  float scr = uScroll;
  float vel = uVelocity;

  float h = silkHeight(p, aspect, t, scr, vel, ptrUV, uPointerActive);

  // Finite-difference surface normals (universally compatible across WebGL1)
  float eps = 0.008;
  float hx = silkHeight(p + vec2(eps, 0.0), aspect, t, scr, vel, ptrUV, uPointerActive);
  float hy = silkHeight(p + vec2(0.0, eps), aspect, t, scr, vel, ptrUV, uPointerActive);
  vec3 N = normalize(vec3((h - hx) / eps * 0.36, (h - hy) / eps * 0.36, 1.0));

  // Scroll-choreographed studio key-light + soft pointer reflection blend
  vec2 scrollLightXY = vec2(
    0.42 * cos(scr * 4.4 + 0.45),
    0.46 - 0.55 * sin(scr * 3.2)
  );
  vec2 ptrOffset = (ptrUV - 0.5) * 0.58;
  vec2 lightXY = mix(scrollLightXY, scrollLightXY * 0.6 + ptrOffset, uPointerActive * 0.42);
  vec3 L = normalize(vec3(lightXY, 0.85));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);

  float diffuse = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);
  float spec = pow(max(dot(N, H), 0.0), 11.0);
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 2.2);

  float foldBand = smoothstep(-0.78, 0.88, h * 0.55 + (diffuse - 0.5) * 0.72);
  float sheen = spec * (0.48 + vel * 0.52) + fresnel * (0.24 + vel * 0.22);

  // Dark Mode Palette: Obsidian -> Prussian -> Royal Indigo -> Electric Cobalt -> Glacier Cyan
  vec3 dObsidian = vec3(0.020, 0.031, 0.067);
  vec3 dPrussian = vec3(0.043, 0.090, 0.212);
  vec3 dIndigo   = vec3(0.118, 0.169, 0.420);
  vec3 dCobalt   = vec3(0.145, 0.388, 0.922);
  vec3 dGlacier  = vec3(0.220, 0.741, 0.973);

  vec3 darkCol = mix(dObsidian, dPrussian, smoothstep(0.06, 0.46, foldBand));
  darkCol = mix(darkCol, dIndigo, smoothstep(0.34, 0.68, foldBand) * 0.72);
  darkCol = mix(darkCol, dCobalt, smoothstep(0.54, 0.88, foldBand) * 0.68);
  darkCol += mix(dCobalt, dGlacier, 0.75) * clamp(sheen, 0.0, 1.0) * 0.54;

  // Light Mode Palette: White -> Porcelain -> Cerulean Silk -> Periwinkle -> Ice Highlight
  vec3 lWhite     = vec3(1.000, 1.000, 1.000);
  vec3 lPorcelain = vec3(0.933, 0.957, 0.988);
  vec3 lCerulean  = vec3(0.812, 0.890, 0.992);
  vec3 lPeriwinkle = vec3(0.576, 0.773, 0.992);
  vec3 lIce       = vec3(0.878, 0.949, 0.996);

  vec3 lightCol = mix(lWhite, lPorcelain, smoothstep(0.06, 0.46, foldBand));
  lightCol = mix(lightCol, lCerulean, smoothstep(0.38, 0.76, foldBand) * 0.78);
  lightCol = mix(lightCol, lPeriwinkle, smoothstep(0.62, 0.96, foldBand) * 0.38);
  lightCol = mix(lightCol, lIce, clamp(sheen, 0.0, 1.0) * 0.48);

  vec3 col = mix(darkCol, lightCol, uTheme);

  // Framing composition spotlight around Hero + calm edges
  vec2 frameDelta = uv - vec2(0.62 - scr * 0.14, 0.32 + scr * 0.25);
  float vig = smoothstep(1.18, 0.18, length(frameDelta));
  vec3 darkEdge = dObsidian * 0.92;
  vec3 lightEdge = lWhite;
  col = mix(mix(darkEdge, lightEdge, uTheme), col, 0.72 + 0.28 * vig);

  // Triangular GPU micro-dithering to remove 8-bit gradient banding
  float n1 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float n2 = fract(sin(dot(gl_FragCoord.xy + 0.5, vec2(39.346, 11.135))) * 43758.5453);
  float dither = ((n1 + n2) - 1.0) * (1.1 / 255.0);
  col = clamp(col + dither, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`

export const FLUTED_BEAMS_FRAGMENT_SHADER = `
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTheme;

float beamShaft(vec2 uv, float aspect, vec2 origin, float angle, float width, float spread) {
  vec2 delta = (uv - origin) * vec2(aspect, 1.0);
  vec2 dir = vec2(sin(angle), -cos(angle));
  float along = dot(delta, dir);
  float perp = delta.x * dir.y - delta.y * dir.x;

  float beamWidth = width + max(along, 0.0) * spread;
  float crossProfile = exp(-(perp * perp) / max(beamWidth * beamWidth, 0.0005));
  float longitudinal = smoothstep(-0.32, 0.18, along) * exp(-max(along, 0.0) * 0.72);

  return crossProfile * longitudinal;
}

vec3 sampleBeams(vec2 uv, float aspect, float t, float scr, float vel, vec2 ptrUV, float ptrAmt) {
  // Primary Cobalt Studio Key Beam: starts behind Hero upper-right, sweeps across fluted glass on scroll
  vec2 o1 = vec2(0.76 - scr * 0.54 + sin(t * 0.18) * 0.02, 1.12);
  float a1 = -0.44 + scr * 0.92 + sin(t * 0.14) * 0.03;
  float b1 = beamShaft(uv, aspect, o1, a1, 0.17, 0.34);

  // Secondary Sapphire-Indigo Counter Beam: sweeps from upper-left to intersect cleanly mid-page
  vec2 o2 = vec2(0.16 + scr * 0.62 + cos(t * 0.15) * 0.02, 1.16);
  float a2 = 0.42 - scr * 0.80 + cos(t * 0.12) * 0.025;
  float b2 = beamShaft(uv, aspect, o2, a2, 0.19, 0.38);

  // Tertiary Glacier-Cyan Horizon Ray: ascends softly through middle/lower chapters
  float hMask = smoothstep(0.12, 0.90, scr);
  vec2 o3 = vec2(0.50 + sin(scr * 3.14159) * 0.22, -0.14);
  float a3 = 3.14159 - 0.18 * (scr - 0.5);
  float b3 = beamShaft(uv, aspect, o3, a3, 0.22, 0.42) * (0.28 + 0.72 * hMask);

  // Desktop Pointer Optical Column: shines smoothly down hovered glass flutes
  float ptrCol = exp(-pow((uv.x - ptrUV.x) * aspect, 2.0) / 0.042);
  float ptrVert = smoothstep(-0.15, 0.95, 1.0 - abs(uv.y - ptrUV.y) * 0.72);
  float bPtr = ptrCol * ptrVert * ptrAmt * 0.58;

  // Ambient studio architectural zenith wash behind Hero + active scroll lift
  float zenith = exp(-pow(uv.y - (1.0 - scr * 0.35), 2.0) / 0.36) * 0.22;

  float cobalt = b1 * 0.95 + b2 * 0.55 + zenith * 0.85 + bPtr * 0.45;
  float indigo = b2 * 0.92 + b1 * 0.22 + zenith * 0.45;
  float cyan   = (b3 * 0.90 + b1 * 0.28 + bPtr * 0.85) * (1.0 + vel * 0.42);

  return vec3(cobalt, indigo, cyan);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 ptrUV = vec2(uPointer.x, 1.0 - uPointer.y);

  float t = uTime;
  float scr = uScroll;
  float vel = uVelocity;

  // DPR-independent vertical architectural glass flutes
  float cols = clamp(28.0 * aspect, 18.0, 46.0);
  float fluteCoord = uv.x * cols + scr * 0.35;
  float cell = fract(fluteCoord) - 0.5;

  // Cylindrical glass rib refraction + razor-clean bevel catch-light
  float lensSlope = sin(cell * 3.14159265);
  float refractX = lensSlope * 0.024;
  float prismSpan = 0.0048 * (1.0 + vel * 0.9);

  vec2 uvR = vec2(uv.x + refractX + prismSpan, uv.y);
  vec2 uvG = vec2(uv.x + refractX, uv.y);
  vec2 uvB = vec2(uv.x + refractX - prismSpan, uv.y);

  vec3 beamR = sampleBeams(uvR, aspect, t, scr, vel, ptrUV, uPointerActive);
  vec3 beamG = sampleBeams(uvG, aspect, t, scr, vel, ptrUV, uPointerActive);
  vec3 beamB = sampleBeams(uvB, aspect, t, scr, vel, ptrUV, uPointerActive);

  // Combine refracted primary beam intensities with subtle prism edge separation
  float cobaltVal = (beamR.x * 0.28 + beamG.x * 0.44 + beamB.x * 0.28);
  float indigoVal = (beamR.y * 0.25 + beamG.y * 0.45 + beamB.y * 0.30);
  float cyanVal   = (beamR.z * 0.22 + beamG.z * 0.42 + beamB.z * 0.36);

  float lightEnergy = clamp(cobaltVal * 0.58 + indigoVal * 0.44 + cyanVal * 0.52, 0.0, 1.35);

  // Subtle glass rib specular & bevel edge that ONLY illuminates where beam energy hits
  float ribEdge = pow(smoothstep(0.28, 0.50, abs(cell)), 1.6);
  float ribCenter = exp(-(cell * cell) / 0.032) * 0.35;
  float fluteCatch = (ribEdge * (0.68 + vel * 0.48) + ribCenter) * lightEnergy;

  // Subtle horizontal perspective glass floor shimmer shifting smoothly with scroll
  float fluteMod = 0.88 + 0.12 * cos(cell * 6.2831853);

  // Dark Mode Palette: Midnight Obsidian + Smoked Sapphire Glass + Cobalt/Indigo/Glacier Beams
  vec3 dObsidian = vec3(0.020, 0.031, 0.067);
  vec3 dSmoked   = vec3(0.043, 0.094, 0.220);
  vec3 dIndigo   = vec3(0.145, 0.200, 0.510);
  vec3 dCobalt   = vec3(0.145, 0.388, 0.922);
  vec3 dGlacier  = vec3(0.220, 0.741, 0.973);

  vec3 darkCol = dObsidian;
  darkCol += dSmoked * clamp(lightEnergy * 0.72, 0.0, 1.0) * fluteMod;
  darkCol += dIndigo * clamp(indigoVal * 0.56, 0.0, 1.0);
  darkCol += dCobalt * clamp(cobaltVal * 0.58, 0.0, 1.0);
  darkCol += dGlacier * clamp(cyanVal * 0.38 + fluteCatch * 0.26, 0.0, 0.72);
  darkCol += mix(dCobalt, dGlacier, 0.65) * clamp(ribEdge * vel * lightEnergy * 0.18, 0.0, 0.35);

  // Light Mode Palette: Pure White + Cool Crystal Flutes + Cerulean/Sapphire Optical Speculars
  vec3 lWhite     = vec3(1.000, 1.000, 1.000);
  vec3 lCrystal   = vec3(0.929, 0.957, 0.992);
  vec3 lCerulean  = vec3(0.796, 0.878, 0.988);
  vec3 lPeriwinkle = vec3(0.576, 0.773, 0.992);
  vec3 lCobalt    = vec3(0.145, 0.388, 0.922);

  vec3 lightCol = lWhite;
  lightCol = mix(lightCol, lCrystal, clamp(lightEnergy * 0.65, 0.0, 0.85) * fluteMod);
  lightCol = mix(lightCol, lCerulean, clamp(cobaltVal * 0.52 + indigoVal * 0.35, 0.0, 0.72));
  lightCol = mix(lightCol, lPeriwinkle, clamp(cyanVal * 0.38, 0.0, 0.45));
  lightCol = mix(lightCol, lCobalt, clamp(fluteCatch * 0.095, 0.0, 0.16));

  vec3 col = mix(darkCol, lightCol, uTheme);

  // Gentle vignette keeping corners calm and typography high-contrast
  vec2 vigDelta = uv - vec2(0.5, 0.46);
  float vig = smoothstep(0.95, 0.18, length(vigDelta));
  col = mix(mix(dObsidian * 0.94, lWhite, uTheme), col, 0.76 + 0.24 * vig);

  // Triangular GPU micro-dithering to eliminate 8-bit banding on beam falloffs
  float n1 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float n2 = fract(sin(dot(gl_FragCoord.xy + 0.5, vec2(39.346, 11.135))) * 43758.5453);
  float dither = ((n1 + n2) - 1.0) * (1.1 / 255.0);
  col = clamp(col + dither, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`

export const TOPOGRAPHIC_FRAGMENT_SHADER = `
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTheme;

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

float terrainHeight(vec2 p, float aspect, float t, float scr, vec2 ptr, float ptrAmt) {
  vec2 rp = rot2(-0.22) * p;
  vec2 drift = rp + vec2(scr * 0.65, -scr * 1.65);
  float zSlice = t * 0.045 + scr * 0.95;

  float n1 = snoise(vec3(drift * 1.05, zSlice));
  float n2 = snoise(vec3(drift * 2.05 + vec2(n1 * 0.24, -n1 * 0.18), zSlice * 1.25));
  float h = 0.72 * n1 + 0.28 * n2;

  // Desktop pointer subtly lifts nearby contour elevation
  vec2 ptrPos = (ptr - 0.5) * vec2(aspect, 1.0);
  vec2 dPtr = p - ptrPos;
  float ptrDist = dot(dPtr, dPtr);
  h += exp(-ptrDist * 3.8) * 0.095 * ptrAmt;

  return h;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 ptrUV = vec2(uPointer.x, 1.0 - uPointer.y);

  float t = uTime;
  float scr = uScroll;
  float vel = uVelocity;

  float h = terrainHeight(p, aspect, t, scr, ptrUV, uPointerActive);

  // Finite-difference gradient normalization for uniform pixel-crisp contour lines
  float eps = 0.0045;
  float hx = terrainHeight(p + vec2(eps, 0.0), aspect, t, scr, ptrUV, uPointerActive);
  float hy = terrainHeight(p + vec2(0.0, eps), aspect, t, scr, ptrUV, uPointerActive);
  float gradLen = max(length(vec2((hx - h) / eps, (hy - h) / eps)), 0.08);
  float dpY = 1.0 / max(uResolution.y, 1.0);
  float dhPx = max(gradLen * dpY, 0.0002);

  float levels = 11.0;
  float vMinor = h * levels;
  float dMinor = abs(fract(vMinor - 0.5) - 0.5);
  float distMinorPx = dMinor / (dhPx * levels);
  float minorLine = 1.0 - smoothstep(0.35, 1.45, distMinorPx);

  float vMajor = h * (levels * 0.25);
  float dMajor = abs(fract(vMajor - 0.5) - 0.5);
  float distMajorPx = dMajor / (dhPx * levels * 0.25);
  float majorLine = 1.0 - smoothstep(0.60, 1.85, distMajorPx);

  // Hypsometric atmospheric wash + Hero luminance + pointer spotlight
  float elevNorm = clamp(h * 0.5 + 0.5, 0.0, 1.0);
  vec2 dPtr = p - (ptrUV - 0.5) * vec2(aspect, 1.0);
  float ptrGlow = exp(-dot(dPtr, dPtr) * 2.8) * uPointerActive;
  float heroGlow = exp(-dot(uv - vec2(0.68 - scr * 0.12, 0.72), uv - vec2(0.68 - scr * 0.12, 0.72)) * 2.6);

  // Calm edge fade so perimeter stays ultra-clean
  float radialFade = smoothstep(1.08, 0.18, length(uv - vec2(0.5, 0.48)));
  float lineFade = 0.22 + 0.78 * radialFade;

  // Dark Mode Palette: Obsidian valleys -> Prussian wash -> Cobalt/Glacier contours
  vec3 dObsidian  = vec3(0.020, 0.031, 0.067);
  vec3 dPrussian  = vec3(0.043, 0.094, 0.220);
  vec3 dIndigo    = vec3(0.118, 0.176, 0.420);
  vec3 dMinorTint = vec3(0.180, 0.340, 0.720);
  vec3 dCobalt    = vec3(0.231, 0.510, 0.965);
  vec3 dGlacier   = vec3(0.220, 0.741, 0.973);

  vec3 darkBase = mix(dObsidian, dPrussian, smoothstep(0.22, 0.88, elevNorm) * 0.62);
  darkBase += dIndigo * heroGlow * 0.14;
  darkBase += dPrussian * ptrGlow * 0.26;

  vec3 darkMajorCol = mix(dCobalt, dGlacier, clamp(0.32 + ptrGlow * 0.65 + vel * 0.35, 0.0, 1.0));
  float darkMinorAlpha = minorLine * lineFade * (0.20 + ptrGlow * 0.24 + heroGlow * 0.08);
  float darkMajorAlpha = majorLine * lineFade * (0.48 + ptrGlow * 0.36 + vel * 0.22);

  vec3 darkCol = mix(darkBase, dMinorTint, darkMinorAlpha);
  darkCol = mix(darkCol, darkMajorCol, clamp(darkMajorAlpha, 0.0, 0.86));

  // Light Mode Palette: White base -> Porcelain wash -> Royal Blue/Cerulean contours
  vec3 lWhite     = vec3(1.000, 1.000, 1.000);
  vec3 lPorcelain = vec3(0.937, 0.961, 0.992);
  vec3 lSlateBlue = vec3(0.392, 0.522, 0.780);
  vec3 lRoyal     = vec3(0.114, 0.306, 0.847);
  vec3 lCobalt    = vec3(0.145, 0.388, 0.922);

  vec3 lightBase = mix(lWhite, lPorcelain, smoothstep(0.20, 0.85, elevNorm) * 0.78);
  lightBase = mix(lightBase, lPorcelain, ptrGlow * 0.32);

  vec3 lightMajorCol = mix(lCobalt, lRoyal, clamp(0.35 + ptrGlow * 0.55 + vel * 0.25, 0.0, 1.0));
  float lightMinorAlpha = minorLine * lineFade * (0.13 + ptrGlow * 0.15 + heroGlow * 0.05);
  float lightMajorAlpha = majorLine * lineFade * (0.28 + ptrGlow * 0.24 + vel * 0.14);

  vec3 lightCol = mix(lightBase, lSlateBlue, lightMinorAlpha);
  lightCol = mix(lightCol, lightMajorCol, clamp(lightMajorAlpha, 0.0, 0.52));

  vec3 col = mix(darkCol, lightCol, uTheme);

  // Subtle composition framing vignette
  float vig = smoothstep(1.02, 0.18, length(uv - vec2(0.5, 0.48)));
  col = mix(mix(dObsidian * 0.94, lWhite, uTheme), col, 0.80 + 0.20 * vig);

  // Triangular GPU micro-dithering to remove 8-bit gradient banding
  float n1 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float n2 = fract(sin(dot(gl_FragCoord.xy + 0.5, vec2(39.346, 11.135))) * 43758.5453);
  float dither = ((n1 + n2) - 1.0) * (1.1 / 255.0);
  col = clamp(col + dither, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`

export const GLASS_WAVE_3D_FRAGMENT_SHADER = `
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTheme;

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float mapRibbon(vec3 pos, float t, float scr, vec2 ptrUV, float ptrAmt) {
  // Scroll-choreographed sculpture travel (frames Hero right -> sweeps calmly across sections)
  pos -= vec3(
    0.46 * cos(scr * 3.8),
    0.06 - 0.14 * sin(scr * 3.14159),
    0.0
  );

  pos.xz = rot2(scr * 2.2 + t * 0.18 + (ptrUV.x - 0.5) * ptrAmt * 0.42) * pos.xz;
  pos.yz = rot2(0.42 + sin(scr * 3.1 + t * 0.14) * 0.28 + (ptrUV.y - 0.5) * ptrAmt * 0.28) * pos.yz;
  pos.xy = rot2(-0.28 + scr * 0.45) * pos.xy;

  float R = 1.16;
  float a = atan(pos.z, pos.x);
  float radial = length(pos.xz) - R;
  float yWave = pos.y - 0.26 * sin(a * 2.0 + t * 0.36 + scr * 2.8);

  vec2 cross = rot2(a * 1.5 + scr * 2.2 + t * 0.2) * vec2(radial, yWave);
  return sdRoundBox(cross, vec2(0.30, 0.036), 0.022) * 0.52;
}

vec3 calcNormal(vec3 pos, float t, float scr, vec2 ptrUV, float ptrAmt) {
  const float e = 0.0022;
  vec2 k = vec2(1.0, -1.0);
  return normalize(
    k.xyy * mapRibbon(pos + k.xyy * e, t, scr, ptrUV, ptrAmt) +
    k.yyx * mapRibbon(pos + k.yyx * e, t, scr, ptrUV, ptrAmt) +
    k.yxy * mapRibbon(pos + k.yxy * e, t, scr, ptrUV, ptrAmt) +
    k.xxx * mapRibbon(pos + k.xxx * e, t, scr, ptrUV, ptrAmt)
  );
}

vec3 studioEnv(vec3 R, float theme) {
  // Procedural 3-panel photographic studio softbox reflection
  float keyPanel  = smoothstep(0.35, 0.92, dot(R, normalize(vec3(0.48, 0.78, 0.38))));
  float rimStrip  = smoothstep(0.46, 0.96, dot(R, normalize(vec3(-0.78, 0.32, 0.54))));
  float lowerFill = smoothstep(0.10, 0.85, dot(R, normalize(vec3(0.15, -0.72, 0.65))));

  vec3 darkBase  = vec3(0.035, 0.075, 0.190);
  vec3 darkKey   = vec3(0.220, 0.741, 0.973);
  vec3 darkRim   = vec3(0.145, 0.388, 0.922);
  vec3 darkFill  = vec3(0.118, 0.169, 0.420);

  vec3 dEnv = darkBase + darkKey * keyPanel * 0.95 + darkRim * rimStrip * 0.82 + darkFill * lowerFill * 0.38;

  vec3 lightBase = vec3(0.860, 0.918, 0.992);
  vec3 lightKey  = vec3(1.000, 1.000, 1.000);
  vec3 lightRim  = vec3(0.376, 0.647, 0.980);
  vec3 lightFill = vec3(0.576, 0.773, 0.992);

  vec3 lEnv = lightBase + lightKey * keyPanel * 0.32 + lightRim * rimStrip * 0.36 + lightFill * lowerFill * 0.22;

  return mix(dEnv, lEnv, theme);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 2.0;
  vec2 ptrUV = vec2(uPointer.x, 1.0 - uPointer.y);

  float t = uTime;
  float scr = uScroll;
  float vel = uVelocity;

  vec3 ro = vec3(0.0, 0.0, 3.6);
  vec3 rd = normalize(vec3(p, -1.55));

  float tRay = 0.0;
  float minDist = 10.0;
  float hit = 0.0;

  for (int i = 0; i < 52; i++) {
    vec3 pos = ro + rd * tRay;
    float d = mapRibbon(pos, t, scr, ptrUV, uPointerActive);
    minDist = min(minDist, d);
    if (d < 0.002) {
      hit = 1.0;
      break;
    }
    tRay += d;
    if (tRay > 7.5) {
      break;
    }
  }

  vec3 dObsidian = vec3(0.020, 0.031, 0.067);
  vec3 dCobalt   = vec3(0.145, 0.388, 0.922);
  vec3 dGlacier  = vec3(0.220, 0.741, 0.973);

  vec3 lWhite    = vec3(1.000, 1.000, 1.000);
  vec3 lPorcelain = vec3(0.922, 0.953, 0.992);
  vec3 lCerulean = vec3(0.750, 0.858, 0.988);

  // Soft studio volumetric halo around the sculpture in negative space
  float aura = exp(-minDist * 3.2) * (0.36 + vel * 0.14);
  vec3 darkBg = dObsidian + mix(dCobalt, dGlacier, 0.35) * aura * 0.34;
  vec3 lightBg = mix(lWhite, lPorcelain, aura * 0.85);
  vec3 bgCol = mix(darkBg, lightBg, uTheme);

  vec3 col = bgCol;

  if (hit > 0.5) {
    vec3 hitPos = ro + rd * tRay;
    vec3 N = calcNormal(hitPos, t, scr, ptrUV, uPointerActive);
    vec3 V = -rd;
    vec3 R = reflect(rd, N);
    vec3 T = refract(rd, N, 0.76);

    float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
    vec3 envRefl = studioEnv(R, uTheme);
    vec3 envRefr = studioEnv(T, uTheme);

    vec3 L = normalize(vec3(0.55 - scr * 0.35, 0.72, 0.45));
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 38.0);

    // Smoked sapphire-glass body + crisp Fresnel edges
    vec3 darkGlassBody = mix(vec3(0.039, 0.098, 0.251), envRefr * vec3(0.45, 0.68, 1.0), 0.65);
    vec3 darkGlass = mix(darkGlassBody, envRefl, 0.25 + fresnel * 0.72);
    darkGlass += mix(dCobalt, vec3(0.729, 0.902, 0.992), 0.75) * spec * (0.55 + vel * 0.35);
    darkGlass += dGlacier * fresnel * (0.28 + vel * 0.22);

    vec3 lightGlassBody = mix(lPorcelain, lCerulean, 0.42) * 0.96 + envRefr * 0.16;
    vec3 lightGlass = mix(lightGlassBody, envRefl, 0.22 + fresnel * 0.58);
    lightGlass = mix(lightGlass, vec3(0.145, 0.388, 0.922), fresnel * 0.24 + spec * 0.14);

    vec3 ribbonCol = mix(darkGlass, lightGlass, uTheme);

    // Distance fade keeps readability calm across UI sheets
    float depthBlend = clamp(exp(-(tRay - 2.2) * 0.22), 0.48, 1.0);
    col = mix(bgCol, ribbonCol, 0.84 * depthBlend);
  }

  // Calm perimeter vignette
  float vig = smoothstep(1.08, 0.20, length(uv - vec2(0.5, 0.48)));
  col = mix(mix(dObsidian * 0.94, lWhite, uTheme), col, 0.78 + 0.22 * vig);

  // Triangular GPU micro-dithering to remove 8-bit gradient banding
  float n1 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float n2 = fract(sin(dot(gl_FragCoord.xy + 0.5, vec2(39.346, 11.135))) * 43758.5453);
  float dither = ((n1 + n2) - 1.0) * (1.1 / 255.0);
  col = clamp(col + dither, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`
