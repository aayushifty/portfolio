import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

import { applyAayushTraits } from "./spidermanTexture";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  const basePath = import.meta.env.BASE_URL || "/";
  dracoLoader.setDecoderPath(`${basePath}draco/`);
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return (async (): Promise<GLTF | null> => {
      try {
        const encryptedBlob = await decryptFile(
          `${basePath}models/character.enc`,
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));
        const gltf = await loader.loadAsync(blobUrl).finally(() => URL.revokeObjectURL(blobUrl));

        const character = gltf.scene;
        applyAayushTraits(character);
        await renderer.compileAsync(character, camera, scene);
        character.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            child.frustumCulled = true;
          }
        });
        setCharTimeline(character, camera);
        setAllTimeline();
        for (const foot of ["footR", "footL"]) {
          const bone = character.getObjectByName(foot);
          if (bone) bone.position.y = 3.36;
        }
        dracoLoader.dispose();
        return gltf;
      } catch (err) {
        console.error("Error loading GLTF model:", err);
        throw err;
      }
    })();
  };

  return { loadCharacter };
};

export default setCharacter;
