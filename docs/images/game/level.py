#!/usr/bin/env python3
"""Makes the small level the in-game pictures show: 48 tiles, a few events and decorations, a click track.
Everything in it is made here. Usage: level.py <folder>"""
import json, math, os, struct, subprocess, sys, wave, zlib

out = sys.argv[1]
os.makedirs(out, exist_ok=True)

def png(name, inside, size=160):
    """A white shape on nothing; `inside` gets x and y from -1 to 1."""
    rows = b""
    for y in range(size):
        rows += b"\0"
        for x in range(size):
            hits = sum(inside(((x + a) / size) * 2 - 1, ((y + b) / size) * 2 - 1) for a in (.25, .75) for b in (.25, .75))
            rows += bytes((255, 255, 255, hits * 255 // 4))
    part = lambda kind, data: struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))
    with open(os.path.join(out, name), "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + part(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)) + part(b"IDAT", zlib.compress(rows, 9)) + part(b"IEND", b""))

def star(x, y):
    fifth = 2 * math.pi / 5
    a = abs((math.atan2(x, -y) + fifth / 2) % fifth - fifth / 2)   # from the nearest point of the star
    r = math.hypot(x, y)
    return r * (math.cos(a) + math.sin(a) * 1.9) < 0.92

png("circle.png", lambda x, y: math.hypot(x, y) < 0.92)
png("ring.png", lambda x, y: 0.66 < math.hypot(x, y) < 0.92)
png("star.png", star)
png("triangle.png", lambda x, y: y < 0.75 and abs(x) * 1.7 < y + 0.85)
png("square.png", lambda x, y: max(abs(x), abs(y)) < 0.8)

# Kick on every beat, a clap on every second, a plain bass line; 150 BPM, 60 beats.
rate, beat = 44100, 44100 * 60 // 150
def note(f, clap):
    for i in range(beat):
        t = i / rate
        v = 0.8 * math.sin(2 * math.pi * (45 * t + 9 * (1 - math.exp(-t * 30)))) * math.exp(-t * 14)
        v += 0.12 * math.sin(2 * math.pi * f * t) * min(1, t * 200) * math.exp(-t * 4)
        if clap: v += 0.3 * math.sin(i * i * 12.9898 % 6.2832) * math.exp(-t * 40)
        yield int(max(-1, min(1, v)) * 26000)
beats = [struct.pack("<%dh" % beat, *note(f, clap)) for f in (110, 110, 146.83, 164.81) for clap in (False, True)]
wav = os.path.join(out, "click.wav")
with wave.open(wav, "wb") as w:
    w.setparams((1, 2, rate, 0, "NONE", ""))
    for b in range(60): w.writeframes(beats[b // 4 % 4 * 2 + b % 2])
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-ac", "2", "-c:a", "vorbis", "-strict", "-2", os.path.join(out, "click.ogg")], check=True)

angles = [0] * 12 + [45, 0, 315, 0, 0, 45, 90, 45, 0, 0, 315, 270, 315, 0, 0, 0, 0, 45, 0, 315, 0, 0, 0, 0, 45, 45, 0, 0, 315, 315, 0, 0, 0, 0, 0, 0]
E = lambda floor, kind, **k: dict(floor=floor, eventType=kind, **k)
cam = lambda floor, **k: E(floor, "MoveCamera", **{**dict(duration=1, relativeTo="Player", position=[0, 0], rotation=0, zoom=100, angleOffset=0, ease="OutSine", eventTag=""), **k})
sepia = lambda floor, on: E(floor, "SetFilter", filter="Sepia", enabled=on, intensity=60 if on else 0, duration=0, ease="Linear", disableOthers=False, angleOffset=0, eventTag="")
actions = [
    cam(4, zoom=130), E(6, "Twirl"),
    cam(8, zoom=160, duration=2), cam(8, rotation=8, angleOffset=180), cam(8, rotation=0, zoom=140, angleOffset=360, ease="InOutSine"),
    E(8, "Flash", duration=1, plane="Background", startColor="ffffff", startOpacity=40, endColor="ffffff", endOpacity=0, angleOffset=0, ease="Linear", eventTag=""),
    E(10, "MoveDecorations", duration=2, tag="stars", rotationOffset=90, angleOffset=0, ease="OutSine", eventTag=""),
    E(11, "Twirl"), sepia(12, True),
    E(13, "ShakeScreen", duration=1, strength=40, intensity=60, fadeOut=True, angleOffset=0, eventTag=""),
    cam(14, zoom=170, rotation=-4), sepia(16, False),
    E(18, "MoveTrack", startTile=[0, "ThisTile"], endTile=[4, "ThisTile"], gapLength=0, duration=1, positionOffset=[0, 0], rotationOffset=0, scale=[110, 110], opacity=100, angleOffset=0, ease="OutBack", eventTag=""),
    cam(24, zoom=150), E(30, "SetSpeed", speedType="Multiplier", beatsPerMinute=150, bpmMultiplier=2, angleOffset=0),
    E(38, "SetSpeed", speedType="Multiplier", beatsPerMinute=150, bpmMultiplier=0.5, angleOffset=0), cam(40, zoom=180), E(43, "Twirl"),
]
deco = lambda floor, image, pos, color, scale=100, tag="", depth=5, opacity=100: E(floor, "AddDecoration", decorationImage=image, position=pos, relativeTo="Tile", pivotOffset=[0, 0],
    rotation=0, lockRotation=False, scale=[scale, scale], lockScale=False, tile=[1, 1], color=color, opacity=opacity, depth=depth, parallax=[0, 0], parallaxOffset=[0, 0], tag=tag, imageSmoothing=True)
decorations = [
    deco(6, "circle.png", [0, 3], "3b5b8c", 260, "planet", 20, 70), deco(14, "ring.png", [2, -3], "5b4b8c", 220, "halo", 20, 70),
    deco(18, "square.png", [2, 3], "2f7f79", 90, "", 15, 80), deco(26, "triangle.png", [0, 3], "8c5b3b", 120, "", 15, 80),
    deco(5, "star.png", [0, 2.2], "ffd86b", 40, "stars"), deco(9, "star.png", [0, -2.2], "ffd86b", 55, "stars"), deco(12, "star.png", [0, 2.4], "ffd86b", 35, "stars"), deco(22, "star.png", [0, -2.4], "ffd86b", 50, "stars"),
]
settings = dict(version=15, artist="", specialArtistType="None", song="Example level", author="", songFilename="click.ogg", bpm=150, volume=60, offset=0, pitch=100, hitsound="Kick",
    hitsoundVolume=60, countdownTicks=4, trackColorType="Single", trackColor="debb7b", trackStyle="Standard", backgroundColor="1b2233", showDefaultBGIfNoImage=False, relativeTo="Player", position=[0, 0], rotation=0, zoom=150)
with open(os.path.join(out, "example.adofai"), "w", encoding="utf-8-sig") as f:
    json.dump(dict(angleData=angles, settings=settings, actions=actions, decorations=decorations), f, indent="\t")
