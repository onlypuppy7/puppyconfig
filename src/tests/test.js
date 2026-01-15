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

//delete test config file
import fs from 'node:fs';
fs.unlinkSync('./config.json');