import { useGLTF } from '@react-three/drei'

const DRACO_DECODER_PATH = 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/'

let configured = false

/**
 * Configures Draco mesh decompression once for any lazy-loaded glTF/GLB assets.
 */
export function ensureDracoConfigured(): void {
  if (configured) return
  useGLTF.setDecoderPath(DRACO_DECODER_PATH)
  configured = true
}
