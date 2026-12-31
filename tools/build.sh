#!/bin/bash
# tools/build.sh <slug> voice | stills 1.2 3.4 ... | full
set -e
R=$(cd "$(dirname "$0")/.." && pwd); D=$R/src/$1; B=/tmp/build/$1; mkdir -p $B; cp $D/* $B/; cp $R/tools/*.py $B/; cd $B
{ echo '<!DOCTYPE html><html><body style="margin:0;background:#000"><canvas id=c width=1080 height=1920></canvas><script>'; cat $R/tools/engine.js $D/scenes.js; echo '</script></body></html>'; } > page.html
case $2 in
 voice) python3 voice.py;;
 stills) shift 2; python3 render.py t "$@" 2>/dev/null; echo $B/sheet.jpg;;
 full) python3 audio.py; python3 render.py full
  ffmpeg -y -loglevel error -i silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4
  cp out.mp4 $R/videos/$1.mp4; ls -l $R/videos/$1.mp4; ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv out.mp4;;
esac
