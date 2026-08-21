import Config from 'puppyconfig';
import fs from 'node:fs';

const configPath = './config.jsonc';
fs.writeFileSync(configPath, `{
    // settingA comment
    "settingA": true,
    "settingB": "default value" // inline comment
}`);

const config = new Config({
    configPath,
    logLoad: true,
    logSave: true
});

config.settingB = 'updated value';
config.save();

console.log('Saved with comments:\n' + fs.readFileSync(configPath, 'utf8'));

const config2 = new Config({
    configPath,
    logLoad: false,
    logSave: false
});

console.log('Reloaded Config:', config2.export());

//delete test config file
fs.unlinkSync(configPath);
