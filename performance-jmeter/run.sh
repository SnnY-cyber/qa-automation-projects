#!/usr/bin/env bash
# Runs the same JMeter plan with more users at each step.
set -euo pipefail
cd "$(dirname "$0")"

STEPS=${STEPS:-"25 50 100 150 200 250 300"}
RAMP=${RAMP:-10}
DURATION=${DURATION:-40}
PORT=${PORT:-8080}
JMETER=${JMETER:-jmeter}

rm -rf results/raw results/report && mkdir -p results/raw
PORT=$PORT node api/server.js & API=$!
trap 'kill $API 2>/dev/null || true' EXIT
for _ in $(seq 20); do curl -fs "http://localhost:$PORT/health" >/dev/null && break; sleep 0.5; done

for users in $STEPS; do
  echo "== $users users"
  "$JMETER" -n -t load-test.jmx -Jusers="$users" -Jramp="$RAMP" -Jduration="$DURATION" -Jport="$PORT" \
    -Jjmeter.save.saveservice.output_format=csv -l "results/raw/$users.jtl" -j results/raw/jmeter.log
  sleep 2
done

python3 summarize.py --ramp "$RAMP" --check 100
