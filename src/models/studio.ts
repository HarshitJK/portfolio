import * as T from 'three'

// Both exports use +Y up, with lenses facing +Z. Register the optical
// centers as well as the shell height so rotation shares one pivot.
export function studio(source: T.Object3D, cyber: boolean, env: T.Texture) {
  const scene = new T.Scene()
  const model = source.clone()
  const bounds = new T.Box3().setFromObject(model)
  const optics = new T.Box3()
  model.traverse((node) => {
    if (node instanceof T.Mesh && /Jade|Optics/i.test(node.material.name))
      optics.expandByObject(node)
  })
  const scale = 1 / (bounds.max.y - bounds.min.y)
  const pivot = optics.isEmpty()
    ? bounds.getCenter(new T.Vector3())
    : optics.getCenter(new T.Vector3())
  model.scale.setScalar(scale)
  model.position.copy(pivot).multiplyScalar(-scale)
  if (!optics.isEmpty()) model.position.z += 0.345
  const mount = new T.Group()
  mount.add(model)
  scene.add(mount)
  scene.environment = env
  scene.environmentIntensity = 0.85
  function lamp(
    color: string,
    intensity: number,
    x: number,
    y: number,
    z: number,
  ) {
    const light = new T.DirectionalLight(color, intensity)
    light.position.set(x, y, z)
    scene.add(light)
  }
  lamp('#fff3e2', 2.1, -3, 4, 3)
  lamp('#d8edff', 1.1, 4, 1, 2)
  lamp(cyber ? '#00ffa0' : '#ff1729', 5, 2, 1, -2)
  lamp(cyber ? '#65ffc8' : '#ff5a32', 3, -3, -1, -3)
  scene.add(new T.HemisphereLight(0xdfeaff, 0x493336, 0.35))
  return { scene, mount }
}

// Rectangular softboxes only appear in the metal's reflections.
export function softboxes(gl: T.WebGLRenderer) {
  const room = new T.Scene()
  room.background = new T.Color(0.035, 0.04, 0.055)
  function panel(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    power: number,
  ) {
    const p = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ color: new T.Color(power, power, power) }),
    )
    p.position.set(x, y, z)
    p.lookAt(0, 0, 0)
    room.add(p)
  }
  panel(-3, 3, 3, 2, 5, 5)
  panel(3, 1, 2, 0.75, 5, 3)
  panel(0, 4, -1, 6, 2, 6)
  panel(-3, 0, -3, 1, 6, 6)
  panel(3, 1, -2, 1, 6, 5)
  panel(-1, -3, 1, 4, 0.8, 0.9)
  const pmrem = new T.PMREMGenerator(gl)
  const result = pmrem.fromScene(room, 0.04)
  pmrem.dispose()
  room.children.forEach((p) => {
    if (p instanceof T.Mesh) {
      p.geometry.dispose()
      p.material.dispose()
    }
  })
  return result
}
