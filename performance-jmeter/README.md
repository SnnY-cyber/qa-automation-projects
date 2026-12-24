# JMeter: how many users can the API handle?

A load test of a small API in this folder. The same JMeter plan runs with 25 to 300 users, and each step has to stay within two limits:

- 95% of requests finish in 500 ms or less
- no more than 1% of requests fail

## Result

| Users | Requests/s | Median | p95 | Errors | Result |
|---:|---:|---:|---:|---:|---|
| 25 | 22.8 | 101 ms | 102 ms | 0.0% | pass |
| 50 | 45.4 | 100 ms | 102 ms | 0.0% | pass |
| 100 | 88.8 | 103 ms | 159 ms | 0.0% | pass |
| 150 | 100.3 | 512 ms | 581 ms | 0.0% | fail |
| 200 | 100.3 | 1000 ms | 1069 ms | 0.27% | fail |
| 250 | 142.5 | 1084 ms | 1102 ms | 30.05% | fail |
| 300 | 192.1 | 1074 ms | 1102 ms | 48.19% | fail |

The API meets both limits at 100 users and breaks the first one at 150. It never completes more than about 100 requests a second. Past that point requests wait in line, and from 200 users on some are turned away with a 503. Requests/s counts those too, which is why it keeps rising.

Numbers from [this GitHub Actions run](https://github.com/SnnY-cyber/qa-automation-projects/actions/runs/51582593287). They will differ a little on another machine.

## Why 100

[`api/server.js`](api/server.js) handles 10 requests at a time, like a pool of 10 database connections, and each takes about 100 ms. That allows 100 requests a second at most. Up to 100 more can wait. To see the limit move, run it with `POOL=20`.

This is a practice API with a limit built in, so the numbers say nothing about a production system.

## The plan

[`load-test.jmx`](load-test.jmx) opens in the JMeter GUI. Every user asks for the package list, checks for status 200 and the first package's id, then waits 0.5 to 1.5 seconds. The first 10 seconds of each step are left out because users are still starting.

## Run

Requires Java 17+, Node.js 20+, Python 3 and [JMeter 5.6](https://jmeter.apache.org/).

```bash
./performance-jmeter/run.sh
STEPS="50 100 200" DURATION=20 ./performance-jmeter/run.sh   # shorter
```

`run.sh` ends with an error if the API breaks a limit at 100 users or fewer. GitHub Actions uses that to catch a slowdown.
