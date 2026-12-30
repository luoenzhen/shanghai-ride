"""Download CC0 skies, scanned materials and props from Poly Haven."""
import json, os, urllib.request, sys
out = sys.argv[1]; UA = {"User-Agent": "shanghai-ride/1.0"}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120).read()
HDRI = "qwantani_sunrise_puresky belfast_sunset_puresky industrial_sunset_puresky industrial_sunset_02_puresky table_mountain_2_puresky evening_road_01_puresky kloofendal_48d_partly_cloudy_puresky qwantani_morning_puresky kloofendal_overcast_puresky qwantani_dusk_2_puresky qwantani_night_puresky kloppenheim_06_puresky".split()
TEX = {"2k": "clean_asphalt asphalt_02 asphalt_04 asphalt_06 rectangular_paving precast_stone_paving granite_tile concrete_pavers_02 pavement_04 floor_pavement leafy_grass bark_platanus large_sandstone_blocks".split(),
 "1k": "concrete_wall_008 rectangular_facade_tiles red_brick_03 red_brick brick_wall_09 grey_plaster white_plaster_02 worn_plaster_wall yellow_plaster concrete_tile_facade granite_wall stone_tile_wall sandstone_blocks_05 clay_roof_tiles_02 grey_roof_tiles roof_tiles_14 bitumen concrete_floor_worn_001 brushed_concrete metal_plate painted_metal_shutter forest_leaves_02".split()}
MODELS = "street_lamp_01 street_lamp_02 water_manhole_cover exterior_aircon_unit utility_box_01 utility_box_02 modular_street_seating planter_box_01 planter_box_02 metal_trash_can shrub_02 shrub_03 shrub_04 covered_car security_camera_01 potted_plant_04".split()
def save(p, u):
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "wb").write(get(u)); print(p, os.path.getsize(p), flush=True)
for h in HDRI:
    f = json.loads(get("https://api.polyhaven.com/files/" + h)); save(f"{out}/hdri/{h}.hdr", f["hdri"]["4k"]["hdr"]["url"])
for res, names in TEX.items():
    for t in names:
        try:
            f = json.loads(get("https://api.polyhaven.com/files/" + t))
            for k, s in (("Diffuse", "c"), ("nor_gl", "n"), ("arm", "m")):
                if k in f: save(f"{out}/tex/{t}_{s}.jpg", f[k][res]["jpg"]["url"])
        except Exception as e: print("SKIP", t, e)
for m in MODELS:
    try:
        g = json.loads(get("https://api.polyhaven.com/files/" + m))["gltf"]["1k"]["gltf"]
        save(f"{out}/models/{m}/{m}.gltf", g["url"])
        for p, v in g["include"].items(): save(f"{out}/models/{m}/{p}", v["url"])
    except Exception as e: print("SKIP", m, e)
