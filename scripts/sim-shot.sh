#!/usr/bin/env bash
# Screenshot the booted iOS Simulator into ~/Desktop/captain-sim/<timestamp>.png
set -euo pipefail

udid="${SIM_UDID:-booted}"
out_dir="${CAPTAIN_SIM_SHOT_DIR:-$HOME/Desktop/captain-sim}"
mkdir -p "$out_dir"
out="$out_dir/$(date +%Y%m%d-%H%M%S).png"

xcrun simctl io "$udid" screenshot "$out" >/dev/null
echo "$out"
