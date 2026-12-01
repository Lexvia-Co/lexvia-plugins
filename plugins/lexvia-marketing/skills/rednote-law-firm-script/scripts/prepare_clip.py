#!/usr/bin/env python3
"""Sample a local clip with FFmpeg and keep source times beside the images."""

import argparse
import json
import math
import shutil
import subprocess
import tempfile
from pathlib import Path


def run(command):
    result = subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if result.returncode:
        raise ValueError(result.stderr.strip() or f"{command[0]} failed.")
    return result.stdout


def probe(clip, *options):
    return json.loads(run(["ffprobe", "-v", "error", "-protocol_whitelist", "file",
                           *options, "-of", "json", str(clip)]))


def timestamp(value):
    try:
        seconds = float(value)
    except (TypeError, ValueError):
        return None
    return seconds if math.isfinite(seconds) else None


def prepare(clip, folder, count):
    metadata = probe(clip, "-show_entries", "format=start_time,duration:stream=codec_type,start_time")
    picture = probe(clip, "-select_streams", "V:0", "-show_frames",
                    "-show_entries", "frame=best_effort_timestamp_time")
    frames = []
    for index, frame in enumerate(picture.get("frames", [])):
        seconds = timestamp(frame.get("best_effort_timestamp_time"))
        if seconds is not None:
            frames.append((index, seconds))
    if not frames:
        raise ValueError("No timestamped video frames could be decoded. Supply a playable clip.")

    first = frames[0][1]
    last = frames[-1][1]
    targets = [first + (last - first) * i / (count - 1) for i in range(count)]
    selected = sorted({min(frames, key=lambda frame: abs(frame[1] - t)) for t in targets})
    selection = "+".join(f"eq(n\\,{index})" for index, _ in selected)
    scale = "scale='min(960,iw)':'min(960,ih)':force_original_aspect_ratio=decrease"
    ffmpeg = ["ffmpeg", "-nostdin", "-v", "error", "-protocol_whitelist", "file", "-i", str(clip)]
    run([*ffmpeg, "-map", "0:V:0", "-vf", f"select={selection},{scale}", "-vsync", "0",
         "-q:v", "3", str(folder / "frame-%03d.jpg")])
    files = sorted(folder.glob("frame-*.jpg"))
    if len(files) != len(selected):
        raise ValueError("Decoded samples did not match their timestamps. Inspect the clip directly.")

    container = metadata.get("format", {})
    origin = timestamp(container.get("start_time"))
    if origin is None:
        origin = first
    pictures = [{"file": file.name, "time_seconds": round(seconds - origin, 6)}
                for file, (_, seconds) in zip(files, selected)]
    audio = None
    stream = next((s for s in metadata.get("streams", []) if s["codec_type"] == "audio"), None)
    if stream:
        start = timestamp(stream.get("start_time"))
        try:
            run([*ffmpeg, "-map", "0:a:0", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le",
                 str(folder / "audio.wav")])
            audio = {"file": "audio.wav", "start_seconds": None if start is None else round(start - origin, 6)}
        except ValueError as error:
            (folder / "audio.wav").unlink(missing_ok=True)
            audio = {"error": str(error)}
    manifest = {"source": clip.name, "duration_seconds": timestamp(container.get("duration")),
                "frames": pictures, "audio": audio}
    (folder / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
                                          encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("clip", type=Path, help="local video file")
    parser.add_argument("output", type=Path, help="new directory for this clip")
    parser.add_argument("--frames", type=int, default=12, help="number of sample positions (2–64)")
    args = parser.parse_args()
    if not 2 <= args.frames <= 64:
        parser.error("--frames must be between 2 and 64")
    if not args.clip.is_file():
        parser.error("clip must be a local file")
    if args.output.exists():
        parser.error("output already exists; choose a new directory")
    if not all(shutil.which(tool) for tool in ("ffmpeg", "ffprobe")):
        parser.error("place ffmpeg and ffprobe on PATH, or review the video in a local player")

    try:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(dir=args.output.parent) as temp:
            staging = Path(temp)
            prepare(args.clip.resolve(), staging, args.frames)
            args.output.mkdir()
            published = []
            try:
                for file in sorted(staging.iterdir(), key=lambda item: item.name == "manifest.json"):
                    destination = args.output / file.name
                    file.rename(destination)
                    published.append(destination)
            except OSError:
                for file in published:
                    file.unlink(missing_ok=True)
                args.output.rmdir()
                raise
    except (OSError, ValueError) as error:
        parser.exit(1, f"Could not prepare clip: {error}\n")
    print(args.output / "manifest.json")


if __name__ == "__main__":
    main()
