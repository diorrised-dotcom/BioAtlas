@echo off
title BioAtlas
cd /d "%~dp0"
if not exist node_modules (
  echo Installing BioAtlas for the first time. This takes about a minute...
  call npm install
)
echo Starting BioAtlas at http://localhost:5173 ...
start "" http://localhost:5173
call npm run dev -- --port 5173
