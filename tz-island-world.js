/* Gemeinsame Pazifik-Inselwelt: Unterwasserchips, begehbare Inseln und tiefer Meeresboden. */
(function () {
  "use strict";

  const SCALE = 0.60;
  const BASE_SWIM_RANGE = 40;
  const SWIM_RANGE_PER_LEVEL = 28;
  const LIMIT = 220;
  const MAX_DIVE_DEPTH = 70;
  const BOTTOM_Y = -80;
  const BEACH_OFFSET_Y = -0.4;
  const START = { x: -21, z: 9 };

  function create(options) {
    const { THREE, scene, water, walls, floor, bar, player, chips } = options;
    const currentSwimRange = () => {
      const value = typeof options.swimRange === "function" ? Number(options.swimRange()) : BASE_SWIM_RANGE;
      return Math.max(BASE_SWIM_RANGE, Math.min(LIMIT - 1, Number.isFinite(value) ? value : BASE_SWIM_RANGE));
    };
    const api = {
      ready: false,
      root: null,
      landMeshes: [],
      bottomY: BOTTOM_Y,
      _ray: new THREE.Raycaster(),
      _origin: new THREE.Vector3(),
      _down: new THREE.Vector3(0, -1, 0),
      groundY(x, z) {
        if (!api.ready || !api.landMeshes.length) return null;
        api._origin.set(x, 20, z);
        api._ray.set(api._origin, api._down);
        const hits = api._ray.intersectObjects(api.landMeshes, false);
        for (const hit of hits) {
          if (hit.point.y >= -0.5) return hit.point.y;
        }
        return null;
      },
      isWater(x, z) {
        return api.ready && Math.abs(x) <= LIMIT && Math.abs(z) <= LIMIT && api.groundY(x, z) === null;
      },
      syncHeight(target) {
        if (!api.ready || !target) return false;
        const landY = api.groundY(target.x, target.z);
        if (landY === null || target.y >= landY) return false;
        target.y = landY;
        target.vy = 0;
        return true;
      },
      placeChip(chip) {
        if (!api.ready) return false;
        const range = currentSwimRange();
        let minRadius = chip.userData && Number.isFinite(chip.userData.swimMin)
          ? chip.userData.swimMin : BASE_SWIM_RANGE * 0.6;
        let maxRadius = chip.userData && Number.isFinite(chip.userData.swimMax)
          ? chip.userData.swimMax : range;
        minRadius = Math.max(0, Math.min(range - 0.25, minRadius));
        maxRadius = Math.max(minRadius + 0.25, Math.min(range, maxRadius));
        for (let tries = 0; tries < 320; tries++) {
          const radius = Math.sqrt(minRadius * minRadius + Math.random() * (maxRadius * maxRadius - minRadius * minRadius));
          const angle = Math.random() * Math.PI * 2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          if (!api.isWater(x, z)) continue;
          if (player && Math.hypot(x - player.x, z - player.z) < 2.5) continue;
          chip.position.set(x, 0.15, z);
          chip.visible = true;
          return true;
        }
        chip.visible = false;
        return false;
      },
      move(target, dx, dz) {
        if (typeof options.movementEnabled === "function" && !options.movementEnabled()) {
          target.x += dx;
          target.z += dz;
          return true;
        }
        if (!api.ready) {
          target.x += dx;
          target.z += dz;
          return true;
        }
        let nx = Math.max(-LIMIT, Math.min(LIMIT, target.x + dx));
        let nz = Math.max(-LIMIT, Math.min(LIMIT, target.z + dz));
        const range = currentSwimRange();
        const radius = Math.hypot(nx, nz);
        if (radius > range) {
          const factor = range / radius;
          nx *= factor;
          nz *= factor;
        }
        const landY = api.groundY(nx, nz);
        if (landY !== null) {
          if (target.y < -0.6 || Math.abs(landY - target.y) <= 1.25) {
            target.x = nx;
            target.z = nz;
            target.y = landY;
            target.vy = 0;
          }
          return true;
        }
        target.x = nx;
        target.z = nz;
        if (target.y > -0.25) {
          target.y = 0;
          target.vy = 0;
        }
        return true;
      },
      adopt(root) {
        if (!root) return false;
        api.root = root;
        root.name = root.name || "insel-pazifikgruppe";
        root.scale.setScalar(SCALE);
        root.position.set(0, BEACH_OFFSET_Y, 0);
        api.landMeshes.length = 0;
        root.traverse((object) => {
          if (object.isMesh && /^(Insel[_\s]*\d*|Breiter[_\s]Sandstrand[_\s]*\d*|Vulkankegel|Krater)$/i.test(object.name)) {
            api.landMeshes.push(object);
            object.frustumCulled = true;
          }
        });
        scene.add(root);
        root.updateMatrixWorld(true);
        scene.children.forEach((object) => {
          if (object.name === "legacy-pool-rim" || object.name === "legacy-depth-grid") {
            object.visible = false;
          }
        });
        if (walls) walls.visible = false;
        if (floor) floor.visible = false;
        if (bar) bar.visible = false;
        if (water) {
          water.visible = true;
          water.scale.set((LIMIT * 2 + 4) / 14, 1, (LIMIT * 2 + 4) / 14);
          water.position.y = -0.02;
          if (water.material) {
            water.material.transparent = true;
            water.material.opacity = 0.22;
            water.material.depthWrite = false;
          }
        }
        const bottom = new THREE.Mesh(
          new THREE.PlaneGeometry(LIMIT * 2 + 4, LIMIT * 2 + 4),
          new THREE.MeshStandardMaterial({ color: 0x244756, roughness: 0.95, metalness: 0 })
        );
        bottom.name = "Pazifik-Meeresboden";
        bottom.rotation.x = -Math.PI / 2;
        bottom.position.y = api.bottomY;
        scene.add(bottom);
        api.ready = true;
        if (player) {
          player.x = START.x;
          player.z = START.z;
          const initialGround = api.groundY(player.x, player.z);
          player.y = initialGround === null ? 0 : initialGround;
          player.vy = 0;
        }
        if (chips) chips.forEach((chip) => {
          if (api.placeChip(chip) && typeof options.onChipPlaced === "function") {
            options.onChipPlaced(chip);
          }
        });
        return true;
      }
    };

    if (options.load !== false) {
      if (!THREE.GLTFLoader) {
        console.warn("GLTFLoader fehlt; die Pazifik-Inselgruppe wurde nicht geladen.");
        return api;
      }
      new THREE.GLTFLoader().load(
        "insel_pazifikgruppe.glb",
        (gltf) => api.adopt(gltf.scene),
        undefined,
        (error) => console.warn("Pazifik-Inselgruppe konnte nicht geladen werden.", error)
      );
    }
    return api;
  }

  function rangeForLevel(level) {
    const value = Math.max(0, Math.min(6, Number(level) || 0));
    return Math.min(LIMIT - 1, BASE_SWIM_RANGE + SWIM_RANGE_PER_LEVEL * value);
  }

  window.TZIslandWorld = {
    create,
    scale: SCALE,
    limit: LIMIT,
    start: START,
    baseSwimRange: BASE_SWIM_RANGE,
    swimRangePerLevel: SWIM_RANGE_PER_LEVEL,
    rangeForLevel
  };
})();
