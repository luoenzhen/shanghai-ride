# Shanghai Ride · 骑行上海

Ride a bicycle through real central Shanghai, at sunrise or on a rainy night. Runs in the browser: **https://luoenzhen.github.io/shanghai-ride/**

- Real streets, names, waterways, parks, bridges, elevated roads and building footprints from OpenStreetMap: about 106 km² from Zhongshan Park to Century Park.
- 68,000 buildings, every one from a mapped outline: OpenStreetMap first, then [3D-GloBFP](https://zenodo.org/records/15487037) (Che et al. 2024, CC BY 4.0), outlines traced from satellite images with an estimated height for each part. The satellite outlines are shifted locally to line up with OpenStreetMap, and their heights are corrected against buildings of known height. Roofs, materials and facade details are generated from size, type and district (`src/arch.js`, `src/relief.js`); they are typical of Shanghai, not surveyed. About twenty landmarks are modelled by hand in `src/landmarks.js`.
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

## Vehicles

Pick the bicycle or the electric bike on the start screen, or press `V` when stopped. The electric bike holds 25 km/h, the legal limit in China; `Shift` takes the limiter off, up to 45 km/h, and drains the battery bar. Its model is original (`tools/ebike.py`). Timed rides keep separate best times for each.

If single-letter keys do nothing, a browser extension such as Vimium is probably taking them. The game claims the keyboard first, and the Controls page lights up every key it hears.

## People, bins and leaves

Fourteen pedestrians (`tools/people.py`, `tools/clips.py`): eight adults, two grandparents, a schoolboy, a small girl, a security guard and a street sweeper. They walk alone, as couples hand in hand, as parents or grandparents with children, with a pram, or in groups; guards stand at the doors of banks, hotels and big shops. The sorting bins, pram, broom and fallen leaves are original models (`tools/street.py`), drawn after looking at photographs of Shanghai pavements. No photograph is used in the game.

## Solid traffic

`src/collide.js` treats every vehicle, rider, parked car, roadwork and the player as an oriented box; no move may end with two boxes sharing space. `src/traffic.js` steers each vehicle by its front wheels along a lane, looks ahead along the exact path it will sweep, gives way at crossings, pulls out round slow or standing things when the way is clear, and keeps out of ramps and piers under the elevated roads (`graph.room`, `graph.lane` in `src/city.js`).

`tools/vehicles.py` models the fleet: saloon, taxi, police car, electric fastback, small electric box, SUV, people carrier, vans, ambulance, box truck, washer, fire engine, buses in three schemes and a courier's three-wheeler. Bodies are lofted; panel gaps, glass and lamps are painted in metres on side, front, rear and roof views. All are our own designs, unbranded, with blank number plates.

## Street life

`src/street.js` puts out what stands on real pavements: benches with people on them, café terraces, planters, menu boards, e-bikes in painted bays, cloth banners between trees, lanterns, parked cars, roadworks with cones you can knock over, speed humps. `src/rooms.js` opens the shop fronts nearest to you and builds the room behind them, with staff and guests. `src/dogs.js` and `tools/dogs.py` are dogs on leads (gait and fur shells in the shader); `src/bags.js` is what people carry. Hawkers' carts are rare on purpose: Shanghai keeps street trading to licensed spots.

## Other riders, stalls and advertising

`src/cyclists.js` puts bicycles and electric bikes in the cycle lane: they keep right, stop at red lights, overtake, turn left in two stages, and ring or beep if you hold them up. E-bike riders wear helmets, some deliver food, and in the rain many wear capes. `src/stalls.js` parks street vendors (sweet potatoes, candied hawthorn, savoury pancakes, flowers, coffee, fruit, balloons) on wide pavements and pedestrian streets; the carts are original models (`tools/carts.py`).

`src/ads.js` adds backlit boxes, notice boards, lamp-post banners, wall screens and bus shelters. Shelters and poles stand at the real bus stops in OpenStreetMap, under their real names. On Nanjing Road the tall neon signs carry the names of the shops mapped there; their lettering and colours are ours, not the shops' logos. The posters are original artwork for no particular brand (`tools/bake_ads.py`, `tools/ads/`), typeset over scenes from the game and rendered still lifes.

## Weather, trees and transport

Five kinds of weather (`src/weather.js`, `src/sky.js`): after the rain, sunrise, windy day, rainy day and rainy night. The wind gusts, bends trees, carries leaves, slows and pushes riders, and people lean into it.

Trees are grown in your browser by `src/treegen.js`, so no two visits have the same ones: twelve species and five shrubs, one species per street as the city plants them, mixed groves in parks. The leaf artwork is drawn by `tools/leafcards.py`.

`src/transit.js` puts shelters, route signs and waiting passengers at the mapped bus stops, with the routes that serve each one, and metro entrances at the mapped exits with station name, line numbers and exit number (`tools/fetch_transit.py`, `tools/bake_transit.py`). Buses pull in at the stops.

## Orders, directions and watch mode

An order starts at a mapped restaurant and ends at a mapped house number (`newOrder` in `src/main.js`). `src/nav.js` works out turns and street names along the way and also rides the bike in watch mode. The pace of the title screen and short missions was inspired by Yellow Shift (yellow-shift-nyc.vercel.app); no code or assets were taken from it.

## Checking the rules

`tests/run.sh <runner>` rides blindly around five places and counts any time the rider or a pedestrian crosses a wall, or a pedestrian stands on a road. All three counts should be 0.

## Lanes and villas

Two fifths of the buildings here are old low houses. `family()` in `src/arch.js` tells them apart by outline: long rows become shikumen lanes (one builder's brick per lane, stone-framed black gates with carved, pointed or inscribed tops, coped gables, washing on poles, curved gables over shop fronts) and detached ones become garden villas (steep red tiles, chimneys, porches, some half-timbered). The carving itself is in `src/relief.js`.

## Elevated expressways

`src/highway.js` furnishes the decks from their outlines: camera gantries with an 80 km/h limit and a board that shows your speed, warning signs on the parapets, billboards on tall posts beside the road and on roofs it passes. Lamps stand on the outer parapets only; street lamps and trees below never reach through a deck.

## Single buildings checked in street view

`tools/looks.py` (after `heritage.py`) corrects about a hundred buildings along 南京西路 and 淮海中路: height, kind of front and main colour (`PAINT` in `src/facade.js`, stored in the upper half of the style byte), and adds the office tower of 中信泰富广场, which both maps lack. Only facts are taken from the pictures.

## Shop windows

`src/windows.js` paints the glass of the 36 shops nearest to the rider (18 on phones): dish posters, cut-out lettering, frosted bands, curtains, lanterns, strings of lights, flat listings at estate agents, with the shop's own mapped name. What kind of decoration belongs to which kind of shop, and where it sits, follows street view; the pictures are all drawn in code, nothing is copied from photographs or brands.

## Open ground between the buildings

`tools/plots.py` (last, after everything else that touches the ground tiles; running it again replaces its own work) deals with plots the map leaves empty. Where OpenStreetMap says *construction* or *brownfield* and little is built, `src/sites.js` puts up a printed hoarding with gates, concrete frames behind netting and tower cranes. Other bare paving within 46 m of a street gets lawns with edging, hedges along the street, trees, paths between, and here and there a row of parked cars. No buildings are invented: what is drawn on a building site is only typical of one.

`Peds.apart()` eases any two people who end up in the same place away from each other, standing or walking.

## Footbridges

`tools/footbridges.py` (once, straight after `bake_city.py`) gives every mapped footbridge over a street one level deck 5.1 m up, flights of stairs or ramps down to the pavement, and slim piers off the carriageway. `buildDecks` in `src/ground.js` draws steps and steel railings and leaves parapets open wherever another deck or a stair joins. Fences, trees, bikes, signs and people keep off ramps and stairs (`ground.deckAt`).

`tools/decks.py` (after `footbridges.py`) says how each bridge and expressway looks: footbridge colours looked up one by one in street view (`SEEN`, 42 of 72; the others stand where street view has no picture of them and get one of the commonest colours), and their form: white arches, glass or stone corridors between buildings, a truss, the orange rail and flower boxes of 延安高架, the sound barriers of 南北高架, and the junction corners where kerbs are painted yellow. It also lays the pavements of road bridges level with their carriageway and draws footbridges over the creek back to the kerb. Only facts such as colour and type of railing are taken from the photographs; no imagery is copied. The flood wall along the creek (`build` in `src/ground.js`) stops wherever a bridge deck meets it. `python3 signs.py boards` redoes the direction boards alone.

## The Bund

`tools/bund.py` (once per bake) lays out everything between the kerb of Zhongshan Road and the river wall along the real river line: granite walk, flower wall with openings, two planted belts, lamps, benches, kiosks, places to stand at the rail, the ferry pontoons mapped by OpenStreetMap and the fairway for boats. `src/bund.js` builds it, fills it with people and runs the ferries, cruise boats and barges. In reality the walk stands a few metres above the road on top of the flood wall; here it is level so that one can ride onto it.

## Yu Garden

`tools/yuyuan.py` (last in the order, once per bake) sorts the mapped buildings of the quarter into bazaar blocks, garden halls, pavilions, temple halls and the lake teahouse, lowers the bridges to the water, and works out pond banks, the garden wall and its gate, rockeries, lantern strings and places for people. `src/chinese.js` draws the houses: a small kit of swept tiled roofs, hip-and-gable and pointed roofs, timber fronts, lattice windows, open shops and name boards, run in the same worker as the other named buildings. `src/yuyuan.js` adds lake, zigzag bridge, lotus, fish, rocks, lanterns and the crowd. Outlines and names are the map's; the detailing is our own reading of the style, not a survey of each house.

## Music

The rider's earphones play four original pieces written for this game. `tools/music.py` holds the scores and renders them to `site/assets/music` with sampled instruments from the [Fluid R3 soundfont](https://github.com/gleitz/midi-js-soundfonts) (Frank Wen, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)); percussion is synthesised. `src/music.js` picks a piece to suit place and weather. N skips, L takes the earphones off. The bronze bull on the Bund is our own sculpture, made in `tools/statues.py`.

## Roads

Centre lines, directions and lane counts are OpenStreetMap's. `tools/fit_roads.py` (called by `bake_city.py`) makes carriageways fit beside each other: missing lane counts come from the same street, lanes narrow to the mapped gap, halves of a divided road that would still overlap are moved apart by a metre or two, and ramps down to the river tunnels are taken off the street. Full order: `bake_city.py`, `footbridges.py`, `decks.py`, `bake_poi.py`, `heritage.py`, `looks.py`, `signals.py`, `bund.py`, `yuyuan.py`, `signs.py`, `plots.py`. Drivers keep junctions open when there is no room beyond, and go round whoever stands in their lane.

## Signs and lane arrows

`tools/signs.py` (last in the order, once per bake) reads the street graph junction by junction: crossed name plates with both streets on the corners, direction boards with the real streets to the left, ahead and right, arrows for each lane from the turns that one-way rules allow, solid lines before the stop line, speed limits, one-way and no-entry signs. Compass letters follow each street's axis and are checked against the real bearing. OpenStreetMap has turn lanes for only a handful of streets here and speed limits for about 280 stretches; elsewhere the limit of the same street is used, or the usual one for its class (50 main, 40 secondary, 30 to 40 local). Cars turn only where the arrow on their lane points.

## Traffic lights

`tools/signals.py` (run after `bake_city.py` and `heritage.py`) turns the street graph and OpenStreetMap's signal nodes into one table, `site/data/signals.bin`: every approach to a signalled junction with its stop line and its place in the junction's cycle. Lamps, cars, bicycles and the self-steering ride all read that table, so what the lamp shows is what traffic does. Turning right on red after stopping is allowed, as in Shanghai; vehicles with sirens on may pass slowly.

## Named buildings

Fifty-odd well-known buildings are put together one by one from their real outlines and from what photographs show: the whole Bund, the old department stores of Nanjing Road, Wukang Mansion, the Peace Hotel, Cathay Theatre, the Paramount and others. `src/heritage_list.js` describes each (storeys, materials, windows, columns, tops), `src/heritageworker.js` turns that into geometry, and `tools/heritage.py` (run after `bake_city.py`) supplies outlines and takes the plain blocks away.

## Statues

Statues and sculptures stand where OpenStreetMap puts them (`src/statues.js`): Chen Yi on the Bund, Marx and Engels in Fuxing Park, Pushkin, Nie Er, Tian Han, Cai Yuanpei and others, guardian lions at temple gates and the old bank on the Bund, and life-size bronzes on pedestrian streets. The figures are our own, sculpted from CC0 MakeHuman bodies by `tools/statues.py`; they mark the places and do not copy the sculptors' work or claim a likeness. The logo is drawn by `tools/logo.py`.

## Phones and tablets

Browsers on phones close a page that takes too much memory, so touch devices get a lighter build of the same city (`LITE` in `src/util.js`): half-size pictures from `site/assets/lite` (made by `tools/lite.py`; run it again after changing any texture), compact building walls, and copies dropped once the graphics chip has them. If the browser still closes the page, the next visit asks for less. Add `?lite` to try it on a computer, `?full` to turn it off. `node tests/phone_memory.cjs` measures it.
