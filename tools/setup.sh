#!/bin/bash
# Installs the narration voice (about 1 minute). Safe to run again.
set -e
pip install --break-system-packages -q "sherpa-onnx==1.12.26" soundfile numpy pillow playwright 2>&1 | grep -v WARN || true
mkdir -p /tmp/tts; cd /tmp/tts
[ -f kokoro-int8-en-v0_19/voices.bin ] || curl -sSL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-int8-en-v0_19.tar.bz2 | tar xj
fc-list | grep -qi poppins || { mkdir -p ~/.fonts; curl -sSL -o ~/.fonts/Poppins-ExtraBold.ttf https://github.com/google/fonts/raw/main/ofl/poppins/Poppins-ExtraBold.ttf; fc-cache -f; }
echo ready
