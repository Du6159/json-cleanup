# JSON Cleanup

Reads a JSON array of objects from stdin, keeps the first record for each
`id`, sorts surviving records by ascending numeric `id`, preserves every
field, and writes the resulting JSON array to stdout.

Run with Node.js 22 or later:

```sh
node main.js < input.json
```
