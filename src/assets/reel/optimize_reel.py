import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent
IMPORT = ROOT / "import"
PREVIEWS = ROOT / "previews"
POSTERS = ROOT / "posters"
FULL = ROOT / "full"
ORIGINALS = ROOT / "originals"
VIDEO_EXT = {".mp4", ".mov", ".m4v", ".webm", ".mkv"}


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
SDR_TAGS = ("-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709")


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


def process(src, slug):
    with tempfile.TemporaryDirectory() as tmp:
        source = sdr_source(src, tmp)
        width, height = probe_size(source)
        aspect = aspect_of(width, height)
        preview = PREVIEWS / f"{slug}.mp4"
        poster = POSTERS / f"{slug}.webp"
        full = FULL / f"{slug}.mp4"

        run("-i", str(source), "-t", "5", "-an", "-vf", f"{preview_scale(aspect)},fps=24",
            "-c:v", "libx264", "-preset", "slow", "-crf", "30", "-pix_fmt", "yuv420p", *SDR_TAGS, "-movflags", "+faststart", str(preview))

        frame = Path(tmp) / "frame.png"
        run("-ss", "0.5", "-i", str(preview), "-frames:v", "1", str(frame))
        Image.open(frame).convert("RGB").save(poster, quality=80)

        run("-i", str(source), "-vf", FULL_SCALE, "-c:v", "libx264", "-preset", "slow", "-crf", "23",
            "-pix_fmt", "yuv420p", *SDR_TAGS, "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(full))

    shutil.move(str(src), free_path(ORIGINALS, src.name))
    return aspect, preview.stat().st_size


def main():
    for folder in (IMPORT, PREVIEWS, POSTERS, FULL, ORIGINALS):
        folder.mkdir(exist_ok=True)
    sources = sorted(p for p in IMPORT.iterdir() if p.suffix.lower() in VIDEO_EXT)
    if not sources:
        print(f"No videos in {IMPORT}")
        return 0

    media_lines, data_entries = [], []
    seen, used = set(), set()
    for src in sources:
        slug = slugify(src.stem)
        if not slug:
            print(f"skipped {src.name}: no usable characters for a slug; rename it")
            continue
        if slug in seen or (PREVIEWS / f"{slug}.mp4").exists():
            print(f"skipped {src.name}: slug '{slug}' is already used; rename it")
            continue
        seen.add(slug)
        try:
            aspect, size = process(src, slug)
        except subprocess.CalledProcessError as err:
            print(f"failed {src.name}: {Path(err.cmd[0]).name} exited with {err.returncode}; left in import/")
            continue
        except RuntimeError as err:
            print(f"failed {src.name}: {err}; left in import/")
            continue
        name = identifier(slug, used)
        print(f"{slug}: {aspect}, preview {size // 1024} KB" + ("  (over 500 KB)" if size > 500 * 1024 else ""))
        media_lines.append(f"import {name}Preview from 'url:../../assets/reel/previews/{slug}.mp4';")
        media_lines.append(f"import {name}Poster from 'url:../../assets/reel/posters/{slug}.webp';")
        media_lines.append(f"    '{slug}': {{ preview: {name}Preview, poster: {name}Poster }},")
        data_entries.append(
            "    {\n"
            f"        slug: '{slug}',\n"
            f"        title: '',\n"
            f"        date: 'YYYY-MM-DD',\n"
            f"        description: '',\n"
            f"        tags: [],\n"
            f"        aspect: '{aspect}',\n"
            f"        preview: '{slug}',\n"
            f"        poster: '{slug}',\n"
            f"        full: '{slug}.mp4',\n"
            f"        instagram: '',\n"
            f"        tools: 'TouchDesigner',\n"
            "    },"
        )

    print("\nreel-media.js imports:\n")
    print("\n".join(l for l in media_lines if l.startswith("import")))
    print("\nreel-media.js entries:\n")
    print("\n".join(l for l in media_lines if not l.startswith("import")))
    print("\nreel-data.js entries (newest first):\n")
    print("\n".join(data_entries))
    print(f"\nUpload the files in {FULL} to the media host.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
