# Shanghai Ride · 骑行上海

Ride a bicycle through real central Shanghai, at sunrise or on a rainy night. Runs in the browser: **https://luoenzhen.github.io/shanghai-ride/**

- Real streets, names, waterways, parks, bridges, elevated roads and building footprints from OpenStreetMap: about 106 km² from Zhongshan Park to Century Park.
- Where OpenStreetMap has no building footprints, plausible blocks are generated, and most building heights are estimated from type and shape.
- Four timed rides, free roam from any street, traffic with signals, pedestrians, English and Chinese.

## Controls
`W`/`S` pedal and brake, `A`/`D` steer, `Shift` sprint, `Space` hop, mouse drag to look, `C` camera, `B` bell, `M` map, `T` sunrise/night, `R` reset, `Esc` pause. Gamepad and touch also work.

## How it is made
`src/` is the game (three.js, WebGL 2). `tools/` builds the data: `fetch_osm.py` and `fetch_assets.py` run in GitHub Actions, `bake_city.py` turns the map into 400 m tiles, and the Blender scripts model the rider, bicycle, vehicles and street furniture. `./build.sh` bundles into `site/`, which GitHub Actions publishes.

## Credits
- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the ODbL. The derived map files in `site/data` are also under the ODbL.
- Skies and scanned materials: [Poly Haven](https://polyhaven.com) (CC0). People: [MakeHuman](http://www.makehumancommunity.org) system assets (CC0).
- [three.js](https://threejs.org) and [ez-tree](https://github.com/dgreenheck/ez-tree) (MIT). Fonts: Instrument Sans and Noto Serif SC (OFL).
- Shops and house numbers: OpenStreetMap (ODbL) and [Overture Maps](https://overturemaps.org) places (CDLA-Permissive-2.0, with Foursquare data under Apache-2.0). Positions are cross-checked against each street address. Fronts with no known shop are left blank. Motion capture: [CMU Graphics Lab](http://mocap.cs.cmu.edu). The riding game [Down the Wall](https://anstap-ride.pages.dev/) was the inspiration.

## Checking the rules

`tests/run.sh <runner>` rides blindly around five places and counts any time the rider or a pedestrian crosses a wall, or a pedestrian stands on a road. All three counts should be 0.
