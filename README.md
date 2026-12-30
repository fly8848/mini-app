# mini-app

Small helper for daily notes.

## Install

    npm install

## Usage

```js
const { dataDir } = require("./index");
console.log(dataDir());
```

`dataDir()` returns a string with the path to the data directory.
By default it is `.mini-app-data` inside your home directory. Set `MINI_APP_DATA_DIR` to use another location:

    MINI_APP_DATA_DIR=/path/to/notes node -e "console.log(require('./index').dataDir())"

## License

[LICENSE](LICENSE)
