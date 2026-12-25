# avatar-load

node -r ts-node/register/transpile-only load.ts --help

Usage: load [options]

Options:

    -h, --help            output usage information
    -c, --concurrent <n>  Number of concurrent avatar uploads (default: 2)
    -n, --count <n>       Total number of uploads (default: 1000)
    -b, --bearer <token>  OAuth Bearer token (required)
    -H, --host <server>   Hostname of profile server (default: profile.stage.mozaws.net)
    -v, --verbose         show detailed logs for every upload/download
