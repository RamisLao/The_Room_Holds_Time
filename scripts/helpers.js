// --- Color interpolation ---
// For colors we can interpolate the individual RGBA components
function lerpColorArray(c1, c2, amt) {
  return c1.map((v, i) => lerp(v, c2[i], amt));
}