import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent
IMPORT = ROOT / "import"
PREVIEWS = ROOT / "previews"
POSTERS = ROOT / "posters"
IMAGES = ROOT / "images"
FULL = ROOT.parents[2] / "media" / "reel"
ORIGINALS = ROOT / "originals"
VIDEO_EXT = {".mp4", ".mov", ".m4v", ".webm", ".mkv"}
IMAGE_EXT = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp", ".heic", ".heif"}
SRGB_PROFILE = "/System/Library/ColorSync/Profiles/sRGB Profile.icc"
IMAGE_MAX = 1920


def run(*args):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *args], check=True)


def probe_size(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "json", str(path)],
        check=True, capture_output=True, text=True,
    ).stdout
    stream = json.loads(out)["streams"][0]
    return stream["width"], stream["height"]


HDR_TRANSFERS = {"arib-std-b67", "smpte2084"}
SDR_TAGS = ("-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
            "-bsf:v", "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1")


def probe_transfer(path):
    return subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=color_transfer", "-of", "csv=p=0", str(path)],
        check=True, capture_output=True, text=True,
    ).stdout.strip()


def sdr_source(src, tmp):
    if probe_transfer(src) not in HDR_TRANSFERS:
        return src
    if not shutil.which("avconvert"):
        raise RuntimeError("HDR clip needs tone mapping and avconvert (macOS) is missing")
    out = Path(tmp) / "sdr.mov"
    subprocess.run(["avconvert", "-s", str(src), "-p", "Preset1920x1080", "-o", str(out), "--replace"],
                   check=True, capture_output=True)
    return out


def slugify(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def aspect_of(width, height):
    if abs(width - height) / max(width, height) < 0.05:
        return "square"
    return "portrait" if height > width else "landscape"


SDR_PARAMS = "setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709"
FULL_RATE = ("-maxrate", "8M", "-bufsize", "16M", "-g", "60", "-keyint_min", "30")
FULL_SCALE = "scale='if(gt(iw,ih),-2,min(1080,trunc(iw/2)*2))':'if(gt(iw,ih),min(1080,trunc(ih/2)*2),-2)'"


def free_path(folder, name):
    target = folder / name
    stem, suffix = Path(name).stem, Path(name).suffix
    n = 1
    while target.exists():
        target = folder / f"{stem}-{n}{suffix}"
        n += 1
    return target


def identifier(slug, used):
    base = re.sub(r"[^a-zA-Z0-9]", "_", slug)
    if not re.match(r"[a-zA-Z_]", base):
        base = f"clip_{base}"
    name, n = base, 2
    while name in used:
        name = f"{base}_{n}"
        n += 1
    used.add(name)
    return name


def preview_scale(aspect):
    return "scale=-2:640" if aspect == "portrait" else "scale=-2:360"


def poster_size(width, height, aspect):
    target_h = 640 if aspect == "portrait" else 360
    return max(1, round(width * target_h / height)), target_h


TRANSPOSE = {2: Image.FLIP_LEFT_RIGHT, 3: Image.ROTATE_180, 4: Image.FLIP_TOP_BOTTOM,
             5: Image.TRANSPOSE, 6: Image.ROTATE_270, 7: Image.TRANSVERSE, 8: Image.ROTATE_90}


def macos_orientation(src):
    out = subprocess.run(["sips", "-g", "orientation", str(src)], check=True, capture_output=True, text=True).stdout
    match = re.search(r"orientation:\s*(\d)", out)
    return int(match.group(1)) if match else 1


def open_srgb(src, tmp):
    if shutil.which("sips") and Path(SRGB_PROFILE).exists():
        out = Path(tmp) / "srgb.png"
        subprocess.run(["sips", "-s", "format", "png", "-m", SRGB_PROFILE, str(src), "--out", str(out)],
                       check=True, capture_output=True)
        im = Image.open(out)
        im.load()
        turn = TRANSPOSE.get(macos_orientation(src))
        return im.transpose(turn) if turn else im
    return ImageOps.exif_transpose(Image.open(src))


def process_image(src, key):
    with tempfile.TemporaryDirectory() as tmp:
        im = open_srgb(src, tmp).convert("RGB")
        aspect = aspect_of(*im.size)
        image = IMAGES / f"{key}.webp"
        poster = POSTERS / f"{key}.webp"
        im.resize(poster_size(*im.size, aspect), Image.LANCZOS).save(poster, quality=80)
        full = im.copy()
        full.thumbnail((IMAGE_MAX, IMAGE_MAX), Image.LANCZOS)
        full.save(image, quality=85)
    return aspect, image.stat().st_size, None


def process_video(src, key):
    with tempfile.TemporaryDirectory() as tmp:
        source = sdr_source(src, tmp)
        width, height = probe_size(source)
        aspect = aspect_of(width, height)
        preview = PREVIEWS / f"{key}.mp4"
        poster = POSTERS / f"{key}.webp"

        run("-i", str(source), "-t", "5", "-an", "-vf", f"{preview_scale(aspect)},fps=24,{SDR_PARAMS}",
            "-c:v", "libx264", "-preset", "slow", "-crf", "30", "-pix_fmt", "yuv420p", *SDR_TAGS, "-movflags", "+faststart", str(preview))

        frame = Path(tmp) / "frame.png"
        run("-ss", "0.5", "-i", str(preview), "-frames:v", "1", str(frame))
        Image.open(frame).convert("RGB").save(poster, quality=80)

        full = encode_full(source, key, tmp)

    return aspect, preview.stat().st_size, full


def encode_full(source, key, tmp):
    out = Path(tmp) / "full.mp4"
    run("-i", str(source), "-vf", f"{FULL_SCALE},{SDR_PARAMS}", "-c:v", "libx264", "-preset", "slow", "-crf", "23",
        *FULL_RATE, "-pix_fmt", "yuv420p", *SDR_TAGS, "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(out))
    digest = hashlib.sha256(out.read_bytes()).hexdigest()[:8]
    name = f"{key}-{digest}.mp4"
    shutil.move(str(out), FULL / name)
    return name


def media_files(folder):
    return sorted(p for p in folder.iterdir() if p.is_file() and p.suffix.lower() in VIDEO_EXT | IMAGE_EXT)


def cards():
    out = []
    for path in sorted(IMPORT.iterdir()):
        if path.is_dir():
            files = media_files(path)
            if files:
                out.append((path, files))
        elif path.suffix.lower() in VIDEO_EXT | IMAGE_EXT:
            out.append((path, [path]))
    return out


def main():
    for folder in (IMPORT, PREVIEWS, POSTERS, IMAGES, FULL, ORIGINALS):
        folder.mkdir(parents=True, exist_ok=True)
    found = cards()
    if not found:
        print(f"No videos or images in {IMPORT}")
        return 0

    imports, entries, data_entries = [], [], []
    seen, used = set(), set()
    for source, files in found:
        slug = slugify(source.stem if source.is_file() else source.name)
        if not slug:
            print(f"skipped {source.name}: no usable characters for a slug; rename it")
            continue
        keys = [slug] if len(files) == 1 else [f"{slug}-{n}" for n in range(1, len(files) + 1)]
        if slug in seen or any((POSTERS / f"{k}.webp").exists() for k in keys):
            print(f"skipped {source.name}: slug '{slug}' is already used; rename it")
            continue
        seen.add(slug)
        items, aspect = [], None
        try:
            for src, key in zip(files, keys):
                still = src.suffix.lower() in IMAGE_EXT
                item_aspect, size, full = process_image(src, key) if still else process_video(src, key)
                aspect = aspect or item_aspect
                name = identifier(key, used)
                imports.append(f"import {name}Poster from 'url:../../assets/reel/posters/{key}.webp';")
                if still:
                    imports.append(f"import {name}Image from 'url:../../assets/reel/images/{key}.webp';")
                    entries.append(f"    '{key}': {{ poster: {name}Poster, image: {name}Image }},")
                    items.append(f"{{ image: '{key}' }}")
                    print(f"{key}: {item_aspect} still, image {size // 1024} KB")
                else:
                    imports.append(f"import {name}Preview from 'url:../../assets/reel/previews/{key}.mp4';")
                    entries.append(f"    '{key}': {{ preview: {name}Preview, poster: {name}Poster }},")
                    items.append(f"{{ video: '{key}', full: '{full}' }}")
                    print(f"{key}: {item_aspect}, preview {size // 1024} KB" + ("  (over 500 KB)" if size > 500 * 1024 else ""))
        except subprocess.CalledProcessError as err:
            print(f"failed {source.name}: {Path(err.cmd[0]).name} exited with {err.returncode}; left in import/")
            continue
        except (RuntimeError, OSError) as err:
            print(f"failed {source.name}: {err}; left in import/")
            continue
        shutil.move(str(source), free_path(ORIGINALS, source.name))
        data_entries.append(
            "    {\n"
            f"        slug: '{slug}',\n"
            f"        title: '',\n"
            f"        date: 'YYYY-MM-DD',\n"
            f"        description: '',\n"
            f"        tags: [],\n"
            f"        aspect: '{aspect}',\n"
            f"        items: [{', '.join(items)}],\n"
            f"        instagram: '',\n"
            f"        tools: 'TouchDesigner',\n"
            "    },"
        )

    print("\nreel-media.js imports:\n")
    print("\n".join(imports))
    print("\nreel-media.js entries:\n")
    print("\n".join(entries))
    print("\nreel-data.js entries (newest first):\n")
    print("\n".join(data_entries))
    print(f"\nFull clips are in {FULL}. Run npm run media:sync to upload them, then commit media/manifest.json.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
