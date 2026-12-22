import * as THREE from 'three';
import { clamp, damp } from '../world/noise';
import type { AircraftModel } from '../aircraft/AircraftModel';
import { groundSurfaceAt, type FlightModel } from '../aircraft/FlightModel';

export type CameraMode = 'chase' | 'cockpit' | 'orbit';

const MODE_LABELS: Record<CameraMode, string> = {
  chase: '追尾视角',
  cockpit: '驾驶舱',
  orbit: '自由观景',
};

/** Menu showcase composition: camera sits just south-southwest of the plane, looking north-northeast at the snow range. */
const MENU_CAM_THETA = -0.26;
const MENU_POSE_YAW = MENU_CAM_THETA + Math.PI + 0.55;

export function cameraModeLabel(m: CameraMode): string {
  return MODE_LABELS[m];
}

export class CameraRig {
  readonly camera: THREE.PerspectiveCamera;
  mode: CameraMode = 'chase';
  autoSpin = false;
  enabled = true;

  private canvas: HTMLCanvasElement | null = null;
  private camYaw = 0;
  private camPitch = 0;
  private chaseDist = 17;
  private orbitYaw = 0.6;
  private orbitPitch = 0.24;
  private orbitDist = 26;
  private lookYawOffset = 0;
  private lookPitchOffset = 0;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private targetLook = new THREE.Vector3();
  private desired = new THREE.Vector3();
  private tmp = new THREE.Vector3();
  private tmp2 = new THREE.Vector3();
  private shakeAmt = 0;
  private shakeTime = 0;
  private fov = 62;
  private initialized = false;
  private menuSpin = 0;
  private fwd = new THREE.Vector3();

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
  }

  attach(canvas: HTMLCanvasElement): void {
    if (this.canvas) this.detach();
    this.canvas = canvas;
    canvas.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    canvas.addEventListener('wheel', this.onWheel, { passive: false });
    canvas.addEventListener('contextmenu', this.onContext);
  }

  detach(): void {
    if (!this.canvas) return;
    this.canvas.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    this.canvas.removeEventListener('wheel', this.onWheel);
    this.canvas.removeEventListener('contextmenu', this.onContext);
    this.canvas = null;
  }

  private onContext = (e: Event) => { e.preventDefault(); };

  private onDown = (e: PointerEvent) => {
    if (!this.enabled) return;
    if (e.button !== 0) return;
    this.dragging = true;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  };

  private onMove = (e: PointerEvent) => {
    if (!this.dragging || !this.enabled) return;
    const dx = e.clientX - this.lastX;
    const dy = e.clientY - this.lastY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    const sens = 0.0042;
    if (this.mode === 'orbit') {
      this.orbitYaw -= dx * sens;
      this.orbitPitch = clamp(this.orbitPitch + dy * sens, -0.45, 1.2);
      this.autoSpin = false;
    } else {
      this.lookYawOffset = clamp(this.lookYawOffset - dx * sens * 0.8, -0.9, 0.9);
      this.lookPitchOffset = clamp(this.lookPitchOffset - dy * sens * 0.6, -0.5, 0.5);
    }
  };

  private onUp = () => { this.dragging = false; };

  private onWheel = (e: WheelEvent) => {
    if (!this.enabled) return;
    e.preventDefault();
    if (this.mode === 'orbit') {
      this.orbitDist = clamp(this.orbitDist + Math.sign(e.deltaY) * 4.5, 11, 160);
    } else if (this.mode === 'chase') {
      this.chaseDist = clamp(this.chaseDist + Math.sign(e.deltaY) * 2.2, 10, 44);
    }
  };

  setMode(mode: CameraMode, model?: AircraftModel): void {
    this.mode = mode;
    if (mode === 'orbit') {
      this.orbitYaw = this.camYaw + 0.5;
      this.orbitPitch = 0.26;
      this.orbitDist = 30;
    }
    this.lookYawOffset = 0;
    this.lookPitchOffset = 0;
    this.camera.near = mode === 'cockpit' ? 0.08 : 0.45;
    this.camera.updateProjectionMatrix();
    model?.setCockpitView(mode === 'cockpit');
  }

  cycle(model: AircraftModel): CameraMode {
    const order: CameraMode[] = ['chase', 'cockpit', 'orbit'];
    const next = order[(order.indexOf(this.mode) + 1) % order.length];
    this.setMode(next, model);
    return next;
  }

  toggleCockpit(model: AircraftModel): CameraMode {
    this.setMode(this.mode === 'cockpit' ? 'chase' : 'cockpit', model);
    return this.mode;
  }

  /** Return the camera rig to a clean chase state behind the aircraft (call after teleporting / resetting). */
  snap(flight: FlightModel, model: AircraftModel): void {
    this.mode = 'chase';
    this.initialized = false;
    this.dragging = false;
    this.camYaw = flight.yaw;
    this.camPitch = flight.pitch * 0.55;
    this.chaseDist = 17;
    this.lookYawOffset = 0;
    this.lookPitchOffset = 0;
    this.shakeAmt = 0;
    this.camera.near = 0.45;
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    model.setCockpitView(false);
  }

  /** Reset the cinematic camera so it snaps back around the menu plane. */
  resetCinematic(): void {
    this.initialized = false;
  }

  /** Menu cinematic camera: low hero shot of the parked plane with the snow range behind. */
  cinematic(dt: number, model: AircraftModel, lookHeight = 1.25): void {
    // Showcase pose: the aircraft is turned toward the camera for a front three-quarter view.
    // Flight state is untouched; syncModelTransform() restores the real orientation on launch.
    model.group.rotation.set(0, MENU_POSE_YAW, 0, 'YXZ');
    model.group.updateMatrixWorld(true);
    const center = this.tmp.copy(model.group.position).add(new THREE.Vector3(0, lookHeight, 0));
    this.menuSpin += dt * 0.11;
    // Slow, bounded drift instead of a full orbit so the snow range stays in frame.
    const theta = MENU_CAM_THETA + Math.sin(this.menuSpin) * 0.2;
    const pitch = 0.06 + Math.sin(this.menuSpin * 0.7) * 0.015;
    const dist = 16.5 + Math.sin(this.menuSpin * 0.5) * 1.1;
    const cp = Math.cos(pitch);
    // Keep the plane on the right third: aim to the left of it by a fraction of the frustum half-width.
    const frac = this.camera.aspect < 1.2 ? 0.3 : 0.37;
    const halfW = dist * Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5)) * this.camera.aspect;
    const off = frac * halfW;
    const rightX = Math.cos(theta);
    const rightZ = -Math.sin(theta);
    const look = this.tmp2.set(center.x - rightX * off, center.y + 0.7, center.z - rightZ * off);
    this.desired.set(
      center.x + Math.sin(theta) * cp * dist,
      center.y + Math.sin(pitch) * dist + 1.05,
      center.z + Math.cos(theta) * cp * dist,
    );
    const g = groundSurfaceAt(this.desired.x, this.desired.z).h;
    if (this.desired.y < g + 1.9) this.desired.y = g + 1.9;
    if (!this.initialized) {
      this.camera.position.copy(this.desired);
      this.targetLook.copy(look);
      this.initialized = true;
    }
    this.camera.position.lerp(this.desired, 1 - Math.exp(-2.2 * dt));
    this.targetLook.lerp(look, 1 - Math.exp(-3.5 * dt));
    this.camera.lookAt(this.targetLook);
    this.camera.fov = damp(this.camera.fov, 46, 2, dt);
    this.camera.updateProjectionMatrix();
  }

  update(dt: number, model: AircraftModel, flight: FlightModel, menu = false): void {
    if (!this.enabled) return;
    model.group.updateMatrixWorld();
    const planePos = model.group.position;
    const speedK = clamp(flight.speed / 85, 0, 1.5);

    // shake source
    const shakeTarget = clamp(
      (flight.boostActive ? 0.55 : 0) + Math.max(0, flight.gForce - 1.25) * 0.22 + (flight.stall ? 0.4 : 0) + (flight.onGround ? speedK * 0.12 : 0),
      0, 1.2,
    );
    this.shakeAmt = damp(this.shakeAmt, shakeTarget, 3.5, dt);
    this.shakeTime += dt * (14 + speedK * 18);

    if (this.mode === 'cockpit') {
      const eye = model.eye.clone().applyMatrix4(model.group.matrixWorld);
      this.camera.position.copy(eye);
      this.camera.quaternion.copy(model.group.quaternion);
      // small head motion
      this.camera.rotateY(this.lookYawOffset * 0.9);
      this.camera.rotateX(this.lookPitchOffset * 0.8);
      const sh = this.shakeAmt * 0.004;
      this.camera.rotateX(Math.sin(this.shakeTime * 1.7) * sh);
      this.camera.rotateY(Math.cos(this.shakeTime * 1.3) * sh);
      this.camera.rotateZ(Math.sin(this.shakeTime * 2.1) * sh * 0.6);
      this.lookYawOffset = damp(this.lookYawOffset, 0, this.dragging ? 0 : 2.6, dt);
      this.lookPitchOffset = damp(this.lookPitchOffset, 0, this.dragging ? 0 : 2.6, dt);
      this.camera.fov = damp(this.camera.fov, 66 + speedK * 6 + (flight.boostActive ? 3 : 0), 3, dt);
      this.camera.updateProjectionMatrix();
      this.initialized = true;
      return;
    }

    if (this.mode === 'orbit') {
      if (this.autoSpin && !this.dragging) this.orbitYaw += dt * 0.11;
      const cy = this.orbitYaw;
      const cp = this.orbitPitch;
      const target = this.tmp.copy(planePos).add(new THREE.Vector3(0, 1.3, 0));
      this.desired.set(
        target.x + Math.sin(cy) * Math.cos(cp) * this.orbitDist,
        target.y + Math.sin(cp) * this.orbitDist,
        target.z + Math.cos(cy) * Math.cos(cp) * this.orbitDist,
      );
      this.avoidTerrain(this.desired, target);
      if (!this.initialized) { this.camera.position.copy(this.desired); this.initialized = true; }
      this.camera.position.lerp(this.desired, 1 - Math.exp(-6.5 * dt));
      this.targetLook.lerp(target, 1 - Math.exp(-8 * dt));
      this.camera.lookAt(this.targetLook);
      this.camera.fov = damp(this.camera.fov, 52, 2.5, dt);
      this.camera.updateProjectionMatrix();
      return;
    }

    // ------------------------------------------------------------- chase view
    const targetYaw = flight.yaw + this.lookYawOffset * 0.55;
    const targetPitch = flight.pitch * 0.55 + this.lookPitchOffset * 0.4;
    if (!this.initialized) {
      this.camYaw = targetYaw;
      this.camPitch = targetPitch;
    }
    this.camYaw += this.wrapDelta(targetYaw - this.camYaw) * (1 - Math.exp(-3.2 * dt));
    this.camPitch = damp(this.camPitch, targetPitch, 2.4, dt);
    this.lookYawOffset = damp(this.lookYawOffset, 0, this.dragging ? 0 : 1.6, dt);
    this.lookPitchOffset = damp(this.lookPitchOffset, 0, this.dragging ? 0 : 1.6, dt);

    const dist = this.chaseDist + speedK * 4 + (flight.boostActive ? 3.2 : 0);
    const cp = Math.cos(this.camPitch);
    const behindX = Math.sin(this.camYaw) * cp;
    const behindZ = Math.cos(this.camYaw) * cp;
    const behindY = -Math.sin(this.camPitch) * 0.7;
    const upOff = 3.2 + speedK * 0.6;
    this.desired.set(
      planePos.x + behindX * dist,
      planePos.y + behindY * dist + upOff,
      planePos.z + behindZ * dist,
    );

    // look ahead of the aircraft a little
    flight.forward(this.fwd);
    const look = this.tmp2.copy(planePos).addScaledVector(this.fwd, 9 + speedK * 8);
    look.y += 1.3;

    this.avoidTerrain(this.desired, planePos);
    if (!this.initialized) {
      this.camera.position.copy(this.desired);
      this.targetLook.copy(look);
      this.initialized = true;
    }
    this.camera.position.lerp(this.desired, 1 - Math.exp(-5.5 * dt));
    this.targetLook.lerp(look, 1 - Math.exp(-7.5 * dt));
    this.camera.lookAt(this.targetLook);
    // slight camera roll with the aircraft for a more dynamic feel
    this.camera.rotateZ(flight.roll * 0.16 + Math.sin(this.shakeTime * 1.4) * this.shakeAmt * 0.004);
    // shake
    if (this.shakeAmt > 0.002) {
      const s = this.shakeAmt * 0.055;
      this.camera.position.x += Math.sin(this.shakeTime * 2.3) * s;
      this.camera.position.y += Math.sin(this.shakeTime * 3.1 + 1.2) * s * 0.7;
      this.camera.position.z += Math.cos(this.shakeTime * 2.7 + 0.4) * s;
    }
    this.camera.fov = damp(this.camera.fov, 60 + speedK * 9 + (flight.boostActive ? 7 : 0) + (flight.stall ? 3 : 0), 2.6, dt);
    this.camera.updateProjectionMatrix();
  }

  private avoidTerrain(pos: THREE.Vector3, focus: THREE.Vector3): void {
    // Raise camera above local terrain
    const g = groundSurfaceAt(pos.x, pos.z).h;
    const minY = g + 3.2;
    if (pos.y < minY) pos.y = minY;
    // Sample the line from the aircraft to the camera so hills never occlude the plane.
    for (let i = 1; i <= 4; i++) {
      const t = i / 5;
      const sx = focus.x + (pos.x - focus.x) * t;
      const sz = focus.z + (pos.z - focus.z) * t;
      const sy = focus.y + (pos.y - focus.y) * t;
      const sg = groundSurfaceAt(sx, sz).h + 2.2;
      if (sy < sg) {
        const lift = sg - sy;
        pos.y += lift * (1.15 - t * 0.5);
      }
    }
    if (pos.y < g + 3.2) pos.y = g + 3.2;
  }

  private wrapDelta(a: number): number {
    let d = a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }
}
