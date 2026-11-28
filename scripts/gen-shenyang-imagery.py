# -*- coding: utf-8 -*-
"""为沈阳地图生成清爽的矢量风格底图（白色路网 + 浅灰白地面 + 淡绿公园 + 淡蓝水系）。

瓦片来自 Esri World Light Gray Canvas 公共服务（矢量底图，非卫星影像）；输出按
js/geo_shenyang.js 的等距投影（LAT0/LON0/kx/ky，每格 250 m）配准，尺寸与
js/data_shenyang.js 的 W×H 对应。

用法：python scripts/gen-shenyang-imagery.py
"""
import io
import math
import os
import time
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "scripts", ".osm-cache", "shenyang", "vector")
OUT = os.path.join(ROOT, "img", "shenyang-real.webp")

# v2 扩图（纳入新民市）：投影系数不变，西北角向西 248 格、向北 116 格，东南角不变
KX, KY = 332.387, 444.278          # 与 geo_shenyang.js 的 proj 一致（格/度）
DX, DY = 248, 116
LON0, LAT0 = 123.20 - DX / KX, 42.02 + DY / KY
LON1, LAT1 = 123.754, 41.597
W, H = 432, 304                    # 与 data_shenyang.js 的 cfg 一致
SCALE = 20                         # 每格像素数（输出 3680×3760，路网清晰）
ZOOM = 14
TILE = 256
# 清爽矢量底图：浅灰白地面 + 白色路网 + 淡绿地。比卫星影像更接近游戏原生风格。
URL = ("https://server.arcgisonline.com/ArcGIS/rest/services/"
       "Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}")


def merc_x(lon):
    return (lon + 180.0) / 360.0 * (2 ** ZOOM) * TILE


def merc_y(lat):
    r = math.radians(lat)
    return (1.0 - math.log(math.tan(r) + 1.0 / math.cos(r)) / math.pi) / 2.0 * (2 ** ZOOM) * TILE


def fetch(url):
    last = None
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "city-metro-star/1.0 (non-commercial)"})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read()
        except Exception as e:                                  # noqa: BLE001 - 网络重试
            last = e
            time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"下载失败 {url}: {last}")


def main():
    os.makedirs(CACHE, exist_ok=True)
    x0, x1 = int(merc_x(LON0) // TILE), int(merc_x(LON1) // TILE)
    y0, y1 = int(merc_y(LAT0) // TILE), int(merc_y(LAT1) // TILE)
    mosaic = Image.new("RGB", ((x1 - x0 + 1) * TILE, (y1 - y0 + 1) * TILE), (247, 248, 250))
    for ty in range(y0, y1 + 1):
        for tx in range(x0, x1 + 1):
            path = os.path.join(CACHE, f"{ZOOM}-{tx}-{ty}.png")
            if os.path.exists(path):
                with open(path, "rb") as f:
                    data = f.read()
            else:
                data = fetch(URL.format(z=ZOOM, x=tx, y=ty))
                with open(path, "wb") as f:
                    f.write(data)
            tile = Image.open(io.BytesIO(data)).convert("RGB")
            mosaic.paste(tile, ((tx - x0) * TILE, (ty - y0) * TILE))
    print(f"瓦片 {x1 - x0 + 1}×{y1 - y0 + 1}，拼接 {mosaic.size[0]}×{mosaic.size[1]}")

    def src(px, py):
        lon = LON0 + (px / SCALE) / KX
        lat = LAT0 - (py / SCALE) / KY
        return merc_x(lon) - x0 * TILE, merc_y(lat) - y0 * TILE

    ow, oh = W * SCALE, H * SCALE
    mesh = []
    step = 64                                                    # 输出像素网格步长
    xs = list(range(0, ow, step))
    if xs[-1] != ow:
        xs.append(ow)
    ys = list(range(0, oh, step))
    if ys[-1] != oh:
        ys.append(oh)
    for gy in range(len(ys) - 1):
        for gx in range(len(xs) - 1):
            xa, xb, ya, yb = xs[gx], xs[gx + 1], ys[gy], ys[gy + 1]
            ax, ay = src(xa, ya)
            bx, by = src(xb, ya)
            cx, cy = src(xb, yb)
            dx, dy = src(xa, yb)
            mesh.append(((xa, ya, xb, yb), (ax, ay, dx, dy, cx, cy, bx, by)))
    out = mosaic.transform((ow, oh), Image.Transform.MESH, mesh, resample=Image.Resampling.BICUBIC)
    out.save(OUT, "WEBP", quality=88, method=6)
    print(f"写出 {OUT} {ow}×{oh} {os.path.getsize(OUT)} bytes")


if __name__ == "__main__":
    main()
