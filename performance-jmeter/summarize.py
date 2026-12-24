"""Turns the JMeter .jtl files into one table and checks the agreed limits."""
import argparse
import csv
import json
import math
import sys
from pathlib import Path

RESULTS = Path(__file__).parent / 'results'
MAX_P95_MS = 500
MAX_ERROR_PERCENT = 1


def percentile(sorted_values, percent):
    return sorted_values[max(0, math.ceil(len(sorted_values) * percent / 100) - 1)]


def read_step(path, ramp):
    with path.open(newline='') as file:
        rows = list(csv.DictReader(file))
    # Leave out the ramp-up, when not every user has started yet.
    start = min(int(row['timeStamp']) for row in rows) + ramp * 1000
    rows = [row for row in rows if int(row['timeStamp']) >= start]
    times = sorted(int(row['elapsed']) for row in rows)
    seconds = (max(int(row['timeStamp']) for row in rows) - start) / 1000
    errors = sum(row['success'] != 'true' for row in rows)
    step = {
        'users': int(path.stem),
        'requests': len(rows),
        'perSecond': round(len(rows) / seconds, 1),
        'medianMs': percentile(times, 50),
        'p95Ms': percentile(times, 95),
        'errorPercent': round(errors * 100 / len(rows), 2),
    }
    step['passed'] = step['p95Ms'] <= MAX_P95_MS and step['errorPercent'] <= MAX_ERROR_PERCENT
    return step


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--ramp', type=int, default=10)
    parser.add_argument('--check', type=int, help='exit with an error if any step up to this many users breaks a limit')
    args = parser.parse_args()

    steps = sorted((read_step(path, args.ramp) for path in (RESULTS / 'raw').glob('*.jtl')), key=lambda step: step['users'])
    limits = {'p95Ms': MAX_P95_MS, 'errorPercent': MAX_ERROR_PERCENT}
    (RESULTS / 'summary.json').write_text(json.dumps({'limits': limits, 'steps': steps}, indent=2) + '\n')

    lines = ['| Users | Requests/s | Median | p95 | Errors | Result |', '|---:|---:|---:|---:|---:|---|']
    lines += [f"| {s['users']} | {s['perSecond']} | {s['medianMs']} ms | {s['p95Ms']} ms | {s['errorPercent']}% | {'pass' if s['passed'] else 'fail'} |" for s in steps]
    (RESULTS / 'summary.md').write_text('\n'.join(lines) + '\n')
    print('\n'.join(lines))

    broken = [s['users'] for s in steps if args.check and s['users'] <= args.check and not s['passed']]
    if broken:
        sys.exit(f'Limits broken at {broken} users')


if __name__ == '__main__':
    main()
