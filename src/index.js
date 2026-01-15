import fs from 'node:fs';
import path from 'node:path';
import log from 'puppylog';

/**
 * Simple JSON backed config manager with auto create and persistence.
 */
export class Config {
    /**
     * @param {Object} info
     * @param {string} [info.configPath] Path to the config file
     * @param {Object} [info.defaultConfig] Default config written if file does not exist
     * @param {boolean} [info.logLoad=true] Whether to log when loading config
     * @param {boolean} [info.logSave=true] Whether to log when saving config
     */
    constructor(info) {
        this.configPath = info.configPath || path.join('store', 'config', 'config.json');
        this.defaultConfig = info.defaultConfig || {};

        this.__logLoad = (info.logLoad !== undefined) ? info.logLoad : true;
        this.__logSave = (info.logSave !== undefined) ? info.logSave : true;

        this.load();
    };


    /**
     * Loads config from disk, creating directories and default file if needed.
     * Merges loaded values directly onto the instance.
     */
    load() {
        //create dir if no exist
        const configDir = path.dirname(this.configPath);
        if (!fs.existsSync(configDir)) {
            fs.mkdirSync(configDir, { recursive: true });
        };

        if (!fs.existsSync(this.configPath)) {
            let defaultConfig = this.defaultConfig;
            fs.writeFileSync(this.configPath, JSON.stringify(defaultConfig, null, 2), 'utf8');
            this.__logSave && log.info("Copied default config file: "+this.configPath);
        };

        this.__logLoad && log.info("Loaded config file: "+this.configPath);
        const fileContent = fs.readFileSync(this.configPath, 'utf8');
        Object.assign(this, JSON.parse(fileContent));
    };


    /**
     * Saves the current config state to disk.
     */
    save() {
        const fileContent = JSON.stringify(this.export(), null, 1);
        fs.writeFileSync(this.configPath, fileContent, 'utf8');
        this.__logSave && log.info("Saved config file: "+this.configPath);
    };


    /**
     * Returns a plain object representation of the config,
     * excluding internal fields and methods.
     *
     * @returns {Object}
     */
    export() {
        const serializableConfig = Object.fromEntries(
            Object.entries(this).filter(([key, value]) =>
                typeof value !== 'function' && !['configPath', 'defaultConfig', '__logLoad', '__logSave'].includes(key)
            )
        );

        return serializableConfig;
    };
};

export default Config;