# Optional Photorealistic 3D Models (`.glb` / `.gltf`)

The `/process` 3D experience uses a **modular auto-detecting asset loader** (`src/components/Process3D/ModelAsset.jsx`).

Currently **no external `.glb` files are present in this folder**, so every scene automatically renders its high-detail procedural PBR architectural environment with zero errors or 404s.

## Drop-In Asset List
To upgrade any scene to photorealistic Blender / Sketchfab / Ready Player Me assets, place the matching Draco-compressed `.glb` file below and rebuild (no code edits required):

| Filename | Scene Upgraded | Recommended Poly Budget |
| :--- | :--- | :--- |
| `building.glb` | Scene 01 — Consultancy Building Exterior | < 40k tris |
| `reception.glb` | Scene 02 — Reception Lobby | < 35k tris |
| `office.glb` | Scene 03 — Counsellor Room | < 35k tris |
| `student.glb` | Student Character (scenes 01, 03, 11, 13) | < 25k tris |
| `counsellor.glb` | Counsellor Character (scene 03) | < 25k tris |
| `university.glb` | Scene 13 — Overseas University Campus | < 50k tris |
| `airport.glb` | Scene 11 — International Airport Terminal | < 45k tris |
| `airplane.glb` | Scenes 11 & 12 — Commercial Aircraft | < 20k tris |

## Optimization Tips
- Compress textures to `WebP` / `KTX2` (`1024px` max for mobile smoothness).
- Apply **Draco compression** (`gltf-transform optimize in.glb out.glb --compress draco`).
- Keep each `.glb` under `2–4 MB` for fast initial loading.
