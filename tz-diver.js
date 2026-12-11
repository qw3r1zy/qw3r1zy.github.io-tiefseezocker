/* Prozeduraler Tiefsee-Taucher im Look des Tiefsee-Zocker-Trailers. */
(function (global) {
function createTzDiver(THREE) {
const root = new THREE.Group();
root.name = "tiefsee-taucher-root";
root.scale.setScalar(1.13 * 0.58);
const pose = new THREE.Group();
pose.name = "tiefsee-taucher-pose";
root.add(pose);
function mat(color, roughness = 0.45, metalness = 0, emissive = 0, emissiveIntensity = 0) {
return new THREE.MeshStandardMaterial({ color, roughness, metalness, emissive, emissiveIntensity });
}
function capsule(radius, length, material) {
const group = new THREE.Group();
group.add(new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 12), material));
for (const y of [-length / 2, length / 2]) {
const cap = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 10), material);
cap.position.y = y;
group.add(cap);
}
return group;
}
function add(mesh, parent, x, y, z) {
mesh.position.set(x, y, z);
parent.add(mesh);
return mesh;
}
// Trailerpalette: dunkler Tank/Flossen, koralloranger Anzug, goldener Halsring, türkisfarbene Visierkante.
const dark = mat(0x071d31, 0.3, 0.5);
const gold = mat(0xffbd58, 0.25, 0.65, 0x4b2400, 0.3);
const cyan = mat(0x42e5e0, 0.24, 0.45, 0x052f34, 0.55);
const suit = new THREE.MeshBasicMaterial({ color: 0xf2764e });
const helmetMaterial = mat(0xd8e7e8, 0.2, 0.08);
const visorMaterial = mat(0x12394b, 0.13, 0.45, 0x13b6c3, 0.55);
const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.78, 12), dark);
add(tank, pose, -0.27, 0.04, -0.04);
const body = capsule(0.31, 0.56, suit);
body.rotation.z = -0.08;
pose.add(body);
add(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.17, 12), gold), pose, 0, 0.48, 0);
add(new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 16), helmetMaterial), pose, 0, 0.82, 0);
const visor = new THREE.Mesh(
new THREE.SphereGeometry(0.275, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
visorMaterial
);
visor.position.set(0, 0.83, 0.14);
visor.rotation.x = 0.18;
pose.add(visor);
const rim = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.028, 8, 32), cyan);
rim.position.set(0, 0.83, 0.1);
pose.add(rim);
const arms = [];
const legs = [];
for (const side of [-1, 1]) {
const armPivot = new THREE.Group();
armPivot.position.set(side * 0.31, 0.22, 0.03);
pose.add(armPivot);
const arm = capsule(0.105, 0.45, suit);
arm.position.set(side * 0.08, -0.18, 0.02);
arm.rotation.z = side * -0.45;
armPivot.add(arm);
arms.push(armPivot);
const legPivot = new THREE.Group();
legPivot.position.set(side * 0.18, -0.34, 0.03);
pose.add(legPivot);
const leg = capsule(0.115, 0.39, dark);
leg.position.y = -0.24;
legPivot.add(leg);
const fin = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.52, 5), cyan);
fin.position.set(0, -0.57, 0.12);
fin.rotation.z = Math.PI;
legPivot.add(fin);
legs.push(legPivot);
}
const lamp = new THREE.PointLight(0x6bf4ee, 0.22, 3.2);
lamp.position.set(0.03, 0.83, 0.5);
pose.add(lamp);
let enabled = false;
let phase = 0;
let blend = 0;
let previousX = null;
let previousZ = null;
function setSkinEnabled(value) {
const next = Boolean(value);
if (next === enabled) return;
enabled = next;
root.visible = next;
blend = 0;
phase = 0;
previousX = null;
previousZ = null;
pose.position.y = 0;
for (const limb of arms) limb.rotation.x = 0;
for (const limb of legs) limb.rotation.x = 0;
}
function update(dt, x, z, forceWalk = false) {
if (!enabled) return;
dt = Math.max(0, Math.min(0.08, Number(dt) || 0));
x = Number(x) || 0;
z = Number(z) || 0;
let speed = 0;
if (previousX !== null && dt > 0) speed = Math.hypot(x - previousX, z - previousZ) / dt;
previousX = x;
previousZ = z;
const moving = forceWalk || speed > 0.08;
const target = moving ? 1 : 0;
blend += (target - blend) * Math.min(1, dt * (moving ? 9 : 6));
if (moving || blend > 0.002) phase = (phase + dt * (8.9 + Math.min(speed, 6) * 0.52)) % (Math.PI * 2);
const swing = Math.sin(phase) * 0.66 * blend;
arms[0].rotation.x = swing;
arms[1].rotation.x = -swing;
legs[0].rotation.x = -swing * 1.08;
legs[1].rotation.x = swing * 1.08;
pose.position.y = Math.abs(Math.sin(phase * 2)) * 0.025 * blend;
}
return { root, setSkinEnabled, update };
}
global.TzDiver = { create: createTzDiver };
})(window);