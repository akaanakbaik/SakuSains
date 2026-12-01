import * as THREE from "three";
import { PALETTE } from "../timeline";

export interface AnatomicalMaterialSet {
  ribBone: THREE.MeshStandardMaterial;
  ribBoneFront: THREE.MeshStandardMaterial;
  lungRight: THREE.MeshStandardMaterial;
  lungLeft: THREE.MeshStandardMaterial;
  diaphragmMuscle: THREE.MeshStandardMaterial;
  centralTendon: THREE.MeshStandardMaterial;
  intercostalMuscle: THREE.MeshStandardMaterial;
  tracheaCartilage: THREE.MeshStandardMaterial;
  stomachTissue: THREE.MeshStandardMaterial;
  brainstemTissue: THREE.MeshStandardMaterial;
  nervePath: THREE.MeshStandardMaterial;
  nervePulse: THREE.MeshStandardMaterial;
  larynxCartilage: THREE.MeshStandardMaterial;
  larynxMucosa: THREE.MeshStandardMaterial;
  vocalFold: THREE.MeshStandardMaterial;
  airflowParticle: THREE.MeshStandardMaterial;
  acousticRing: THREE.MeshBasicMaterial;
}

export function createAnatomicalMaterials(): AnatomicalMaterialSet {
  return {
    ribBone: new THREE.MeshStandardMaterial({
      color: PALETTE.ribBone,
      roughness: 0.68,
      metalness: 0.04,
    }),
    ribBoneFront: new THREE.MeshStandardMaterial({
      color: PALETTE.ribBone,
      roughness: 0.62,
      metalness: 0.04,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }),
    lungRight: new THREE.MeshStandardMaterial({
      color: PALETTE.lungTissue,
      roughness: 0.78,
      metalness: 0.02,
      transparent: true,
      opacity: 0.88,
    }),
    lungLeft: new THREE.MeshStandardMaterial({
      color: PALETTE.lungDeep,
      roughness: 0.8,
      metalness: 0.02,
      transparent: true,
      opacity: 0.88,
    }),
    diaphragmMuscle: new THREE.MeshStandardMaterial({
      color: PALETTE.diaphragmMuscle,
      roughness: 0.66,
      metalness: 0.04,
      side: THREE.DoubleSide,
    }),
    centralTendon: new THREE.MeshStandardMaterial({
      color: PALETTE.centralTendon,
      roughness: 0.56,
      metalness: 0.05,
      side: THREE.DoubleSide,
    }),
    intercostalMuscle: new THREE.MeshStandardMaterial({
      color: PALETTE.intercostalMuscle,
      roughness: 0.7,
      metalness: 0.03,
      transparent: true,
      opacity: 0.55,
    }),
    tracheaCartilage: new THREE.MeshStandardMaterial({
      color: PALETTE.tracheaCartilage,
      roughness: 0.58,
      metalness: 0.05,
    }),
    stomachTissue: new THREE.MeshStandardMaterial({
      color: PALETTE.stomachTissue,
      roughness: 0.74,
      metalness: 0.02,
      transparent: true,
      opacity: 0.9,
    }),
    brainstemTissue: new THREE.MeshStandardMaterial({
      color: PALETTE.brainstemBase,
      roughness: 0.72,
      metalness: 0.03,
    }),
    nervePath: new THREE.MeshStandardMaterial({
      color: PALETTE.nerveBase,
      roughness: 0.46,
      metalness: 0.08,
      emissive: new THREE.Color("#5E4312"),
      emissiveIntensity: 0.25,
    }),
    nervePulse: new THREE.MeshStandardMaterial({
      color: PALETTE.nervePulse,
      roughness: 0.28,
      metalness: 0.05,
      emissive: new THREE.Color(PALETTE.nervePulse),
      emissiveIntensity: 1.15,
    }),
    larynxCartilage: new THREE.MeshStandardMaterial({
      color: "#D8CEC4",
      roughness: 0.6,
      metalness: 0.04,
    }),
    larynxMucosa: new THREE.MeshStandardMaterial({
      color: PALETTE.larynxMucosa,
      roughness: 0.64,
      metalness: 0.03,
      side: THREE.DoubleSide,
    }),
    vocalFold: new THREE.MeshStandardMaterial({
      color: PALETTE.vocalFold,
      roughness: 0.48,
      metalness: 0.04,
      emissive: new THREE.Color("#4B282A"),
      emissiveIntensity: 0.14,
    }),
    airflowParticle: new THREE.MeshStandardMaterial({
      color: PALETTE.airFlow,
      roughness: 0.3,
      metalness: 0.05,
      emissive: new THREE.Color(PALETTE.airFlow),
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.85,
    }),
    acousticRing: new THREE.MeshBasicMaterial({
      color: PALETTE.acousticWave,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    }),
  };
}
