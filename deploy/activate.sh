#!/usr/bin/env bash
# Runs on the VPS (sent there by .github/workflows/deploy.yml): starts the uploaded version of the website.
# Everything lives in <project>/frontend/; other files in the project folder are never touched.
# When the new version does not answer, the one before it is started again.
set -euo pipefail

project=$1 archive=$2 release=$3 port=$4 api=${5:-}
name=gogocamping-frontend
base="$project/frontend"
keep=3

[ -d "$project" ] || { echo "PROJECT_PATH does not exist on the VPS: $project"; exit 1; }

# Node.js and pm2 are often installed for the site's user only
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then set +eu; . "$NVM_DIR/nvm.sh"; set -eu; fi
command -v node >/dev/null || { echo "Node.js is not installed for this user on the VPS (version 20.9 or newer is needed)."; exit 1; }
node -e 'const [a, b] = process.versions.node.split("."); process.exit(a > 20 || (a == 20 && b >= 9) ? 0 : 1)' || { echo "Node.js $(node -v) is too old: 20.9 or newer is needed."; exit 1; }
if ! command -v pm2 >/dev/null; then
  npm install --global --prefix "$HOME/.local" pm2
  export PATH="$HOME/.local/bin:$PATH"
fi

answers() { curl -fsS -o /dev/null --max-time 10 "http://127.0.0.1:$port/"; }
start() {
  pm2 delete "$name" >/dev/null 2>&1 || true
  (cd "$1" && PORT=$port HOSTNAME=127.0.0.1 NODE_ENV=production GOGO_API_URL=$api pm2 start server.js --name "$name" --time)
  for _ in $(seq 1 15); do sleep 2; if answers; then return 0; fi; done
  return 1
}

# The port must be free, or used by our own website
if ! pm2 describe "$name" >/dev/null 2>&1 && (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null; then
  echo "Port $port is already used by another program on the VPS. Set the repository variable APP_PORT to the port of this site."
  exit 1
fi

old=$(readlink "$base/current" 2>/dev/null || true)
new="$base/releases/$release"
mkdir -p "$new"
tar -xzf "$archive" -C "$new"

if start "$new"; then
  ln -sfn "$new" "$base/current"
  pm2 save >/dev/null
  echo "The website runs on port $port (version $release)."
else
  echo "The new version does not answer. Its last messages:"
  pm2 logs "$name" --lines 30 --nostream || true
  if [ -n "$old" ] && [ -d "$old" ]; then
    echo "Starting the version before it again."
    start "$old" && pm2 save >/dev/null
  else
    pm2 delete "$name" >/dev/null 2>&1 || true
  fi
  exit 1
fi

# Keep the newest versions only
ls -1dt "$base"/releases/*/ | tail -n +$((keep + 1)) | xargs -r rm -rf --
