import * as THREE from 'three';
import { AIRPORT, type AircraftPreset } from '../world/config';
import { clamp, damp, wrapAngle } from '../world/noise';
import { WORLD_HALF } from '../world/config';
import {
  heightAt, isOnRunway, normalAt, waterSurfaceAt,
} from '../world/terrain';
import { WHEEL_OFFSET } from './AircraftModel';

export interface FlightInput {
  throttleUp: boolean;
  throttleDown: boolean;
  pitchUp: boolean;
  pitchDown: boolean;
  rollLeft: boolean;
  rollRight: boolean;
  yawLeft: boolean;
  yawRight: boolean;
  boost: boolean;
  brake: boolean;
}

export const EMPTY_INPUT: FlightInput = {
  throttleUp: false, throttleDown: false, pitchUp: false, pitchDown: false,
  rollLeft: false, rollRight: false, yawLeft: false, yawRight: false, boost: false, brake: false,
};

export interface FlightSave {
  x: number; y: number; z: number; yaw: number; pitch: number; roll: number; speed: number; throttle: number; boostEnergy: number; onGround?: boolean;
}

export interface FlightEvents {
  onCrash?: (reason: 'water' | 'ground', x: number, y: number, z: number) => void;
  onTouchdown?: () => void;
  onTakeoff?: () => void;
}

/** Surface the aircraft flies over / collides with. */
export function groundSurfaceAt(x: number, z: number): { h: number; water: boolean } {
  const land = heightAt(x, z);
  const w = waterSurfaceAt(x, z);
  if (w !== null && w > land) {
    // Inland lakes / caldera / ocean: the top of the water body is the surface.
    if (w > land) return { h: w, water: true };
  }
  if (land < 0) return { h: 0, water: true };
  return { h: land, water: false };
}

export class FlightModel {
  pos = new THREE.Vector3();
  yaw = 0;
  pitch = 0;
  roll = 0;
  speed = 0;
  throttle = 0;
  boostEnergy = 1;
  boostActive = false;
  braking = false;
  pitchVel = 0;
  rollVel = 0;
  yawVel = 0;
  onGround = true;
  crashed = false;
  crashTimer = 0;
  crashReason: 'water' | 'ground' = 'ground';
  stall = false;
  stallSeverity = 0;
  gForce = 1;
  vspeed = 0;
  altitudeAGL = 0;
  altitudeMSL = AIRPORT.elev;
  rpm = 800;
  boundaryWarning = false;
  events: FlightEvents = {};
  private gearCompress = 0;
  private flightTime = 0;
  private time = 0;

  get heading(): number {
    const h = (-this.yaw * 180) / Math.PI;
    return ((h % 360) + 360) % 360;
  }

  headingLabel(): string {
    const dirs = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];
    return dirs[Math.round(this.heading / 45) % 8];
  }

  /** Forward unit vector in world space. */
  forward(out = new THREE.Vector3()): THREE.Vector3 {
    const cp = Math.cos(this.pitch);
    return out.set(-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp);
  }

  resetOnRunway(): void {
    this.pos.set(AIRPORT.x, AIRPORT.elev + WHEEL_OFFSET, AIRPORT.startZ);
    this.yaw = 0; this.pitch = 0; this.roll = 0;
    this.speed = 0; this.throttle = 0; this.boostEnergy = 1;
    this.boostActive = false; this.braking = false;
    this.pitchVel = 0; this.rollVel = 0; this.yawVel = 0;
    this.onGround = true; this.crashed = false; this.crashTimer = 0;
    this.stall = false; this.stallSeverity = 0; this.gForce = 1;
    this.vspeed = 0; this.altitudeAGL = 0; this.altitudeMSL = AIRPORT.elev;
    this.boundaryWarning = false; this.gearCompress = 0;
  }

  resetInAir(x: number, y: number, z: number, yaw: number, speed = 62, throttle = 0.7): void {
    this.pos.set(x, y, z);
    this.yaw = yaw; this.pitch = 0; this.roll = 0;
    this.speed = speed; this.throttle = throttle; this.boostEnergy = 1;
    this.boostActive = false; this.braking = false;
    this.pitchVel = 0; this.rollVel = 0; this.yawVel = 0;
    this.onGround = false; this.crashed = false; this.crashTimer = 0;
    this.pitchVel = 0.04;
  }

  serialize(): FlightSave {
    return {
      x: this.pos.x, y: this.pos.y, z: this.pos.z, yaw: this.yaw, pitch: this.pitch, roll: this.roll,
      speed: this.speed, throttle: this.throttle, boostEnergy: this.boostEnergy, onGround: this.onGround,
    };
  }

  restore(s: Partial<FlightSave>): void {
    if (typeof s.x === 'number' && typeof s.y === 'number' && typeof s.z === 'number') {
      this.pos.set(s.x, s.y, s.z);
      // Guard against a save that ended up below the terrain.
      const g = groundSurfaceAt(s.x, s.z);
      if (this.pos.y < g.h + WHEEL_OFFSET + 0.2) this.pos.y = g.h + WHEEL_OFFSET + 0.2;
    }
    if (typeof s.yaw === 'number') this.yaw = s.yaw;
    if (typeof s.pitch === 'number') this.pitch = clamp(s.pitch, -0.9, 0.9);
    if (typeof s.roll === 'number') this.roll = clamp(s.roll, -1.0, 1.0);
    if (typeof s.speed === 'number') this.speed = clamp(s.speed, 0, 160);
    if (typeof s.throttle === 'number') this.throttle = clamp(s.throttle, 0, 1);
    if (typeof s.boostEnergy === 'number') this.boostEnergy = clamp(s.boostEnergy, 0.05, 1);
    this.crashed = false; this.crashTimer = 0;
    this.pitchVel = 0; this.rollVel = 0; this.yawVel = 0;
    if (s.onGround && typeof s.y === 'number') {
      // Only trust ground state when actually sitting on the surface near the saved position
      const g = groundSurfaceAt(this.pos.x, this.pos.z);
      if (Math.abs(this.pos.y - (g.h + WHEEL_OFFSET)) < 2.0 && !g.water) {
        this.onGround = true;
        this.pos.y = g.h + WHEEL_OFFSET;
        this.roll = 0;
        if (this.pitch > 0.15) this.pitch = 0;
        if (this.speed > 70) this.speed = 0;
      } else {
        this.onGround = false;
      }
    } else {
      this.onGround = false;
    }
  }

  update(dtRaw: number, input: FlightInput, preset: AircraftPreset): void {
    const dt = Math.min(Math.max(dtRaw, 0), 0.05);
    this.time += dt;
    if (dt <= 0) return;

    if (this.crashed) {
      this.crashTimer -= dt;
      this.speed = damp(this.speed, 0, 3, dt);
      this.vspeed = damp(this.vspeed, 0, 3, dt);
      if (this.crashTimer <= 0) {
        this.resetOnRunway();
      }
      return;
    }
    this.flightTime += dt;

    // ---------------------------------------------------------------- throttle
    if (input.throttleUp) this.throttle += dt * 0.62;
    if (input.throttleDown) this.throttle -= dt * 0.72;
    if (input.brake && this.onGround) this.throttle -= dt * 0.35;
    this.throttle = clamp(this.throttle, 0, 1);

    // ------------------------------------------------------------------- boost
    const wantBoost = input.boost && this.throttle > 0.2 && this.boostEnergy > 0.015 && !(input.brake && this.onGround);
    this.boostActive = wantBoost;
    if (this.boostActive) this.boostEnergy = Math.max(0, this.boostEnergy - dt * 0.235);
    else this.boostEnergy = Math.min(1, this.boostEnergy + dt * (input.boost ? 0.03 : 0.095));
    this.braking = input.brake;

    const pitchIn = (input.pitchUp ? 1 : 0) - (input.pitchDown ? 1 : 0);
    const rollIn = (input.rollRight ? 1 : 0) - (input.rollLeft ? 1 : 0);
    const yawIn = (input.yawRight ? 1 : 0) - (input.yawLeft ? 1 : 0);

    const maxV = preset.maxSpeed;
    const stallV = preset.stallSpeed;
    const accel = preset.accel;
    const boostMul = this.boostActive ? 1.95 : 1;

    // -------------------------------------------------------------- on ground
    if (this.onGround) {
      const gy = heightAt(this.pos.x, this.pos.z);
      const groundY = isOnRunway(this.pos.x, this.pos.z) ? AIRPORT.elev : gy;
      // Thrust / drag / rolling resistance
      const thrust = this.throttle * accel * boostMul;
      const aeroDrag = accel * Math.pow(this.speed / maxV, 2) * 0.5;
      let friction = 0;
      if (this.throttle < 0.04) friction += 1.9 + this.speed * 0.035;
      if (input.brake) friction += preset.brake * 2.0;
      if (!isOnRunway(this.pos.x, this.pos.z)) friction += 0.9 + this.speed * 0.03; // grass rolling drag
      let dv = thrust - aeroDrag - friction;
      if (this.speed <= 0 && dv < 0) dv = 0;
      this.speed = Math.max(0, this.speed + dv * dt);
      // Steering (nose wheel) — A/D or arrow keys
      const steer = yawIn !== 0 ? yawIn : rollIn;
      const steerAuth = clamp(this.speed / 7, 0, 1) * (1 - 0.55 * clamp(this.speed / 70, 0, 1));
      this.yaw -= steer * 0.62 * steerAuth * dt;
      this.yawVel = damp(this.yawVel, -steer * 0.3 * steerAuth, 5, dt);
      // Rotation / pitch
      const rotAuth = clamp((this.speed - stallV * 1.08) / (stallV * 0.42), 0, 1.25);
      const pTarget = pitchIn * preset.pitchRate * 1.25 * rotAuth;
      this.pitchVel = damp(this.pitchVel, pTarget, 7, dt);
      this.pitch += this.pitchVel * dt;
      if (this.pitch < 0) { this.pitch = 0; if (this.pitchVel < 0) this.pitchVel = 0; }
      if (this.pitch > 0.9) { this.pitch = 0.9; this.pitchVel = 0; }
      if (pitchIn === 0 && this.pitch < 0.16) {
        this.pitch = damp(this.pitch, 0, 5.5, dt);
        if (this.pitch < 0.004) { this.pitch = 0; this.pitchVel = 0; }
      }
      // Roll settles on ground
      this.roll = damp(this.roll, 0, 9, dt);
      this.rollVel = damp(this.rollVel, 0, 9, dt);

      const wheelY = groundY + WHEEL_OFFSET;
      this.pos.y = damp(this.pos.y, wheelY, 18, dt);
      const fx = -Math.sin(this.yaw) * Math.cos(this.pitch);
      const fz = -Math.cos(this.yaw) * Math.cos(this.pitch);
      this.pos.x += fx * this.speed * dt;
      this.pos.z += fz * this.speed * dt;
      this.vspeed = 0;
      this.altitudeMSL = this.pos.y - WHEEL_OFFSET;
      this.altitudeAGL = 0;
      this.stall = false; this.stallSeverity = 0; this.gForce = 1;
      this.gearCompress = damp(this.gearCompress, 1, 8, dt);

      // Lift-off?
      if (this.speed > stallV * 1.23 && this.pitch > 0.06) {
        this.onGround = false;
        this.pitchVel = Math.max(this.pitchVel, 0.2);
        this.events.onTakeoff?.();
      }
      this.updateRpm(preset, 1);
      this.checkBounds();
      return;
    }

    // -------------------------------------------------------------------- air
    this.gearCompress = damp(this.gearCompress, 0, 6, dt);
    const overStall = clamp((stallV * 1.04 - this.speed) / (stallV * 0.4), 0, 1);
    this.stallSeverity = overStall;
    this.stall = this.speed < stallV * 1.05;
    const authority = clamp(this.speed / preset.cruiseSpeed, 0.1, 1.35) * (1 - 0.62 * overStall);

    // Roll
    let rollTarget: number;
    if (rollIn !== 0) rollTarget = rollIn * preset.rollRate * authority * (this.boostActive ? 1.1 : 1);
    else rollTarget = -this.roll * 1.15 - this.rollVel * 0.1; // gentle self-levelling when released
    this.rollVel = damp(this.rollVel, rollTarget, rollIn !== 0 ? 8.5 : 5.2, dt);
    this.roll += this.rollVel * dt;
    const maxRoll = 1.22;
    if (this.roll > maxRoll) { this.roll = maxRoll; if (this.rollVel > 0) this.rollVel = 0; }
    if (this.roll < -maxRoll) { this.roll = -maxRoll; if (this.rollVel < 0) this.rollVel = 0; }

    // Pitch
    const pTarget = pitchIn * preset.pitchRate * authority;
    this.pitchVel = damp(this.pitchVel, pTarget, pitchIn !== 0 ? 5.8 : 4.6, dt);
    this.pitch += this.pitchVel * dt;
    const maxPitch = 1.02;
    if (this.pitch > maxPitch) { this.pitch = maxPitch; if (this.pitchVel > 0) this.pitchVel = 0; }
    if (this.pitch < -maxPitch) { this.pitch = -maxPitch; if (this.pitchVel < 0) this.pitchVel = 0; }
    // Stall noses over gently
    if (overStall > 0.15) {
      this.pitchVel -= overStall * 0.55 * dt;
      this.pitch -= overStall * 0.12 * dt;
    }

    // Yaw: banked turn + rudder
    const bankTurn = -(13.6 * Math.tan(clamp(this.roll, -1.15, 1.15)) / Math.max(this.speed, 22)) * preset.turnG * (1 - 0.55 * overStall);
    const rudder = -yawIn * preset.yawRate * authority * 0.95;
    const yawTarget = bankTurn + rudder;
    this.yawVel = damp(this.yawVel, yawTarget, 3.8, dt);
    this.yaw += this.yawVel * dt;

    // Speed: thrust - drag + gravity along flight path
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const thrust = this.throttle * accel * boostMul * (1 + 0.12 * (1 - clamp(this.speed / preset.cruiseSpeed, 0, 1)));
    const dragAero = accel * Math.pow(this.speed / maxV, 2) * (this.boostActive ? 1.08 : 1);
    const airBrake = this.braking ? preset.brake * 1.25 + this.speed * 0.12 : 0;
    const stallDrag = overStall * accel * 1.3;
    const overSpeed = Math.max(0, this.speed - maxV * 1.02) * 1.1;
    const gravityAlong = -9.81 * 0.5 * sp;
    const prevSpeed = this.speed;
    this.speed += (thrust - dragAero - airBrake - stallDrag - overSpeed + gravityAlong) * dt;
    this.speed = clamp(this.speed, 0, preset.boostSpeed * 1.18);

    // Velocity
    const fx = -Math.sin(this.yaw) * cp;
    const fy = sp;
    const fz = -Math.cos(this.yaw) * cp;
    let sink = -overStall * 11.5;
    // Steep bank without enough lift → sinks a little
    sink -= Math.max(0, 1 / Math.max(0.35, Math.cos(this.roll)) - 1) * 3.2;
    if (this.braking) sink -= 0.6;
    const vy = this.speed * fy + sink;
    this.vspeed = vy;
    this.pos.x += fx * this.speed * dt;
    this.pos.z += fz * this.speed * dt;
    this.pos.y += vy * dt;

    // Ceiling
    if (this.pos.y > 7200) {
      this.pos.y = 7200;
      if (this.pitch > 0) { this.pitch = damp(this.pitch, 0, 2.5, dt); this.pitchVel = Math.min(this.pitchVel, 0); }
    }

    // G-force (for HUD / camera)
    const turnAccel = Math.abs(this.yawVel * this.speed);
    const gTarget = 1 + turnAccel / 9.81 * 0.65 + (this.boostActive ? 0.3 : 0) + Math.abs(prevSpeed - this.speed) / Math.max(dt, 0.001) * 0.02;
    this.gForce = damp(this.gForce, clamp(gTarget, 0.4, 4), 5, dt);

    // Ground / water contact
    const surf = groundSurfaceAt(this.pos.x, this.pos.z);
    const bellyY = this.pos.y - WHEEL_OFFSET;
    this.altitudeMSL = bellyY;
    this.altitudeAGL = bellyY - surf.h;

    if (bellyY <= surf.h + 0.02) {
      // Evaluate touchdown
      let safe = !surf.water && vy > -8.5 && this.pitch > -0.24 && this.pitch < 0.62 && Math.abs(this.roll) < 0.38 && this.speed < 115;
      if (safe && !isOnRunway(this.pos.x, this.pos.z)) {
        const n = normalAt(this.pos.x, this.pos.z, 5);
        if (n.y < 0.935) safe = false; // too steep / rocky
      }
      if (safe) {
        this.onGround = true;
        this.pos.y = surf.h + WHEEL_OFFSET;
        if (this.pitch < 0) this.pitch = 0;
        this.pitch = Math.min(this.pitch, 0.1);
        this.roll = 0; this.rollVel = 0; this.yawVel = 0; this.pitchVel = 0;
        this.speed = Math.min(this.speed, maxV * 0.92);
        this.vspeed = 0;
        this.events.onTouchdown?.();
      } else {
        this.crashed = true;
        this.crashReason = surf.water ? 'water' : 'ground';
        this.crashTimer = 1.9;
        this.speed *= 0.25;
        this.events.onCrash?.(this.crashReason, this.pos.x, surf.h, this.pos.z);
      }
    }

    this.updateRpm(preset, 0);
    this.checkBounds();
  }

  private updateRpm(preset: AircraftPreset, ground: number): void {
    const target = 780 + this.throttle * (2250 + clamp(this.speed / preset.maxSpeed, 0, 1.3) * 620) + (this.boostActive ? 520 : 0) + ground * 80 * this.throttle;
    this.rpm = damp(this.rpm, target, 3.5, 0.0167);
  }

  private checkBounds(): void {
    const lim = WORLD_HALF - 240;
    this.boundaryWarning = Math.abs(this.pos.x) > lim - 420 || Math.abs(this.pos.z) > lim - 420;
    if (Math.abs(this.pos.x) > lim || Math.abs(this.pos.z) > lim) {
      this.pos.x = clamp(this.pos.x, -lim, lim);
      this.pos.z = clamp(this.pos.z, -lim, lim);
      if (!this.onGround) {
        const dx = -this.pos.x, dz = -this.pos.z;
        const targetYaw = Math.atan2(-dx, -dz);
        this.yaw = wrapAngle(this.yaw + wrapAngle(targetYaw - this.yaw) * 0.03);
        this.roll = damp(this.roll, 0, 3, 0.05);
      }
    }
    if (this.pos.x < -WORLD_HALF + 10) this.pos.x = -WORLD_HALF + 10;
  }

  /** True when the plane's collision envelope overlaps terrain at a hypothetical position. */
  terrainAhead(dist: number): number {
    const f = this.forward();
    const sx = this.pos.x + f.x * dist, sz = this.pos.z + f.z * dist;
    return groundSurfaceAt(sx, sz).h;
  }
}
