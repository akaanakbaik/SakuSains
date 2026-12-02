import * as THREE from "three";
import { PALETTE } from "../timeline";

export interface SceneMaterials {
  roomFloor: THREE.MeshLambertMaterial;
  woodFrame: THREE.MeshLambertMaterial;
  woodDark: THREE.MeshLambertMaterial;
  mattress: THREE.MeshLambertMaterial;
  pillow: THREE.MeshPhongMaterial;
  blanket: THREE.MeshPhongMaterial;
  blanketTrim: THREE.MeshPhongMaterial;
  pajama: THREE.MeshLambertMaterial;
  skin: THREE.MeshPhongMaterial;
  hair: THREE.MeshPhongMaterial;
  moonBeam: THREE.MeshBasicMaterial;
  cerebellum: THREE.MeshPhongMaterial;
  brainstem: THREE.MeshPhongMaterial;
  spinalCord: THREE.MeshLambertMaterial;
  neuronSoma: THREE.MeshPhongMaterial;
  myelinSheath: THREE.MeshPhongMaterial;
  synapseSpark: THREE.MeshBasicMaterial;
  dreamCloud: THREE.MeshLambertMaterial;
  dreamPaper: THREE.MeshPhongMaterial;
  dreamWood: THREE.MeshLambertMaterial;
  dreamGold: THREE.MeshPhongMaterial;
}

export function createSceneMaterials(): SceneMaterials {
  return {
    roomFloor: new THREE.MeshLambertMaterial({
      color: "#261E1B",
    }),
    woodFrame: new THREE.MeshLambertMaterial({
      color: PALETTE.woodWarm,
    }),
    woodDark: new THREE.MeshLambertMaterial({
      color: PALETTE.woodDark,
    }),
    mattress: new THREE.MeshLambertMaterial({
      color: PALETTE.mattressCream,
    }),
    pillow: new THREE.MeshPhongMaterial({
      color: PALETTE.pillowSoft,
      shininess: 12,
    }),
    blanket: new THREE.MeshPhongMaterial({
      color: PALETTE.blanketNavy,
      shininess: 16,
      specular: "#2B4370",
    }),
    blanketTrim: new THREE.MeshPhongMaterial({
      color: "#3A5487",
      shininess: 18,
    }),
    pajama: new THREE.MeshLambertMaterial({
      color: PALETTE.pajamaTeal,
    }),
    skin: new THREE.MeshPhongMaterial({
      color: PALETTE.sleeperSkin,
      shininess: 18,
      specular: "#5C4033",
    }),
    hair: new THREE.MeshPhongMaterial({
      color: PALETTE.sleeperHair,
      shininess: 22,
      specular: "#3A3F4B",
    }),
    moonBeam: new THREE.MeshBasicMaterial({
      color: PALETTE.moonBeam,
      transparent: true,
      opacity: 0.085,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    cerebellum: new THREE.MeshPhongMaterial({
      color: PALETTE.cerebellumBase,
      shininess: 26,
      specular: "#593535",
    }),
    brainstem: new THREE.MeshPhongMaterial({
      color: PALETTE.brainstemBase,
      shininess: 24,
      specular: "#5E4B45",
    }),
    spinalCord: new THREE.MeshLambertMaterial({
      color: "#D9C3B8",
    }),
    neuronSoma: new THREE.MeshPhongMaterial({
      color: "#E5988B",
      emissive: "#6E2B25",
      emissiveIntensity: 0.35,
      shininess: 42,
      specular: "#FFE4D6",
    }),
    myelinSheath: new THREE.MeshPhongMaterial({
      color: "#F2D7C9",
      emissive: "#573D35",
      emissiveIntensity: 0.2,
      shininess: 32,
      specular: "#FFF5EB",
    }),
    synapseSpark: new THREE.MeshBasicMaterial({
      color: PALETTE.activeGlow,
      transparent: true,
      opacity: 0.92,
    }),
    dreamCloud: new THREE.MeshLambertMaterial({
      color: PALETTE.dreamCloud,
      emissive: "#24365E",
      emissiveIntensity: 0.24,
    }),
    dreamPaper: new THREE.MeshPhongMaterial({
      color: PALETTE.dreamPaper,
      emissive: "#574321",
      emissiveIntensity: 0.18,
      shininess: 20,
      side: THREE.DoubleSide,
    }),
    dreamWood: new THREE.MeshLambertMaterial({
      color: "#9A6F4E",
    }),
    dreamGold: new THREE.MeshPhongMaterial({
      color: PALETTE.dreamGold,
      emissive: "#C98A1E",
      emissiveIntensity: 0.45,
      shininess: 48,
      specular: "#FFFBEB",
    }),
  };
}
