import * as THREE from 'three';

/**
 * Phones get lighter materials. The physical layers (clear coat, sheen,
 * iridescence, see-through glass) make very large shaders, and glass also draws
 * the whole scene a second time. That is enough to hang or crash some Android
 * graphics chips, after which Chrome turns 3D off for the site.
 */
let lite = false;

/** Lighter materials from now on, for phones and for a table rebuilt after a graphics crash. */
export function setLiteMaterials(on: boolean): void {
  lite = on;
}

/** How see-through a glass pen is when it can't use real glass. */
const LITE_GLASS_OPACITY = 0.72;

/** Settings only the physical material has; a standard material would warn about them. */
const PHYSICAL_ONLY = [
  'clearcoat',
  'clearcoatRoughness',
  'clearcoatMap',
  'clearcoatRoughnessMap',
  'clearcoatNormalMap',
  'clearcoatNormalScale',
  'sheen',
  'sheenColor',
  'sheenRoughness',
  'iridescence',
  'iridescenceIOR',
  'iridescenceThicknessRange',
  'transmission',
  'thickness',
  'ior',
  'attenuationColor',
  'attenuationDistance',
  'specularIntensity',
  'specularColor',
  'reflectivity',
  'dispersion',
  'anisotropy',
  'anisotropyRotation',
] as const;

/** A physical material on computers; on phones a standard one with the same colour, roughness and metal. */
export function physical(params: THREE.MeshPhysicalMaterialParameters): THREE.MeshStandardMaterial {
  if (!lite) return new THREE.MeshPhysicalMaterial(params);
  const rest: Record<string, unknown> = { ...params };
  for (const key of PHYSICAL_ONLY) delete rest[key];
  const m = new THREE.MeshStandardMaterial(rest as THREE.MeshStandardMaterialParameters);
  if (params.transmission) {
    m.transparent = true;
    m.opacity = Math.min(m.opacity, LITE_GLASS_OPACITY);
    m.userData.baseOpacity = m.opacity;
  }
  return m;
}
