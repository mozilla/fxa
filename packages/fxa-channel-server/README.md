# fxa-channel-server

WebSocket message relay server for device pairing. It carries the encrypted
channel between the two Firefox instances that pair, and never sees its
contents.

Ported from the Rust [channelserver](https://github.com/mozilla-services/channelserver).
For the client code that builds an encrypted and authenticated channel on top
of it, see [fxa-pairing-channel](https://github.com/mozilla/fxa-pairing-channel).

## Running

`yarn start` at the repo root starts it from source with the rest of the stack,
as the `channel-server` pm2 app on `ws://localhost:8040`. Deployed environments
run the compiled build instead: `yarn build`, then
`node dist/packages/fxa-channel-server/src/index.js`. The local content server
advertises that address as its pairing server (`PAIRING_SERVER_BASE_URI`).

```sh
yarn workspace fxa-channel-server start     # just this service
yarn workspace fxa-channel-server test-unit
```

## Config options

Options are set as ENV vars prefixed with `PAIR_`, e.g. `PAIR_PORT="8000"`.
See `src/settings.ts` for the full list and defaults.

## GeoIP lookup

The sender's location is looked up in a
[MaxMind GeoIP](https://dev.maxmind.com/geoip/geoip2/geolite2/) city database
at `PAIR_MMDB_LOC`. Local development and CI use the small test database in
`libs/shared/geodb/db/cities-db.mmdb`.

## API

When connecting to the server as a new session, the first response message contains a JSON response containing the URI path to send to the counterpart client, this is known as the "channel", and the discrete channelID.

e.g. for a connection to `wss://example.com/v1/ws/`

```json
{
  "channelid": "IZ5B8Wj2qR1NlsNbSXQ2Fg",
  "link": "/v1/ws/IZ5B8Wj2qR1NlsNbSXQ2Fg"
}
```

Additional connections can be made to the URI specified in `link`.

Messages sent are expected to be URL Safe base64 encoded blocks and are delivered wrapped in a JSON envelope containing the message and sender meta data.

e.g.

```json
{
  "message": "aBc12e....",
  "sender": {
    "city": "Mountain View",
    "country": "USA",
    "region": "California",
    "remote": "10.0.0.1"
  }
}
```

This will attempt to localize the geolocation data based on the preferred `Accept-Languages:` HTTP header. If no header is provided, or it names no language the database has, results are in `default_lang` (env: **PAIR_DEFAULT_LANG**, default: en). If an aspect of the location cannot be determined, it is not included in the output.

There are several limitations put in place and controlled by the following options:

`max_exchanges` (env: **PAIR_MAX_EXCHANGES**) - Limit the max number of messages that can be exchanged across a channel. (default: 10)

`conn_lifespan` (env: **PAIR_CONN_LIFESPAN**) - Limit the max lifespan of a give channel to this many seconds. The clock starts when the channel is first created. (default: 300)

`client_timeout` (env: **PAIR_CLIENT_TIMEOUT**) - How often to check to see if a client connection has been closed. This can happen due to any number of reasons, but mostly because the internet hates long lived things. A client must respond before this timeout. (default: 60)

`max_channel_connections` (env: **PAIR_MAX_CHANNEL_CONNECTIONS**) - Max number of connections to a given channel. _NOTE_ after the second connection, subsequent connections must be from one of the previously connected IP addresses. (default: 3)

`resume_window` (env: **PAIR_RESUME_WINDOW**) - Seconds a participant that connected with `?resume=1` and dropped without a close frame is held, so it can reconnect with the `resume.<token>` subprotocol and receive the messages it missed. `0` disables resume. (default: 60)

`resume_buffer` (env: **PAIR_RESUME_BUFFER**) - Max number of messages held for a dropped participant. (default: 10)

Additional settings are described in `src/settings.ts`

This version of the server will echo data sent to a channel all other
sessions on a channel. This will change in later versions.

## Stats Collected

- **conn.create** - New connection created
- **conn.expired** - Connection terminated, channel lifespan expired
- **conn.max.data** - Connection terminated due to too much data in channel
- **conn.max.msg** - Connection terminated due to many messages exchanged through channel
- **conn.timeout** - Connection terminated because of heartbeat timeout
- **conn.upgrade** - WebSocket upgrade request, tagged `accepted` or `rejected`
- **conn.pong** - Pong received from a client
- **conn.close** - Socket closed, tagged `clean` or `dropped` (no close frame)
- **conn.disconnect** - Participant removed or held, tagged `closed`, `timeout` or `none`
- **msg.received** - Message received from a client
- **msg.binary** - Binary message received and ignored
- **msg.send** - Message relayed, tagged `ok` or `channel_closed` (a limit closed the channel)
- **server.start** - Server started listening
- **server.shutdown** - Server shut down on SIGINT or SIGTERM
