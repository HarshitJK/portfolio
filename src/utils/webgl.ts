let supported: boolean | undefined
export function webgl() {
  if (supported === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2')
    supported = !!gl?.getExtension('EXT_color_buffer_float')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  }
  return supported
}
