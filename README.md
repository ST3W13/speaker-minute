# Speaker Minute

An uncluttered browser countdown with space for your outline. Use it for one-minute introductions, short talks, rehearsals or standups. No account, dependencies or network service.

## Use it

Choose **1 min**, **2 min** or **10 min**. For a different interval, expand **Set a custom duration** (1 second to 99 min 59 sec). Use **Start**, **Pause** and **Resume**; **Reset** keeps the selected duration. Amber text and a status cue tell you to wrap up; the timer shows when time is up. It does not play audio.

The countdown compares a monotonic deadline rather than counting interval callbacks, so delayed callbacks in an open tab do not add time. Browser/device sleep behavior varies: keep the display awake and the page visible for live timing. Outlines stay in memory and are not saved across reloads.

## Run locally

Serve these static files with any web server:

```sh
python3 -m http.server 8080
```

Visit `http://localhost:8080`. Run model tests using Node 22+:

```sh
npm test
```

Good contributions include accessibility tests with screen readers, small translations and reproducible timer behavior reports for different browsers. MIT licensed.
