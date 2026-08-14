import { MeshoptDecoder } from 'meshoptimizer';

let isDecoderReady = false;

export function getMeshoptDecoder() {
  if (!isDecoderReady && MeshoptDecoder) {
    if (typeof MeshoptDecoder.ready !== 'undefined') {
      MeshoptDecoder.ready.then(() => {
        isDecoderReady = true;
      });
    } else {
      isDecoderReady = true;
    }
  }
  return MeshoptDecoder;
}

export function setupMeshopt(loader) {
  const decoder = getMeshoptDecoder();
  if (loader && typeof loader.setMeshoptDecoder === 'function') {
    loader.setMeshoptDecoder(decoder);
  }
}
