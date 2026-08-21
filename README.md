# puppyconfig

[On npm @ https://www.npmjs.com/package/puppyconfig](https://www.npmjs.com/package/puppyconfig)

[And GitHub @ https://github.com/onlypuppy7/puppyconfig](https://github.com/onlypuppy7/puppyconfig)

Configs, ported to npm. Another useless file taken out of my projects!

## Install
`npm install puppyconfig`

## Usage
```js
import Config from 'puppyconfig';

const config = new Config({
    configPath: './config.json',
    logLoad: true,
    logSave: true,
    defaultConfig: {
        settingA: true,
        settingB: 'default value'
    }
});

config.settingA = false;
config.settingB = 'updated value';

config.save();

console.log('Current Config:', config.export());

const config2 = new Config({
    configPath: './config.json',
    logLoad: false,
    logSave: false
});

console.log('Reloaded Config:', config2.export());
```

If `configPath` ends in `.jsonc`, comments in the file are preserved across `save()`.