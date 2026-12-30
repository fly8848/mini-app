# mini-app

日常笔记小工具。

## 安装

    npm install

## 用法

```js
const { dataDir } = require("./index");
console.log(dataDir());
```

`dataDir()` 返回数据目录的路径（字符串）。
默认使用用户主目录下的 `.mini-app-data`；设置环境变量 `MINI_APP_DATA_DIR` 可指定其他位置：

    MINI_APP_DATA_DIR=/path/to/notes node -e "console.log(require('./index').dataDir())"

## License

[LICENSE](LICENSE)
