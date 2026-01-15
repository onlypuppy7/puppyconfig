export interface ConfigInfo {
    configPath?: string;
    defaultConfig?: Record<string, any>;
    logLoad?: boolean;
    logSave?: boolean;
}

export class Config {
    configPath: string;
    defaultConfig: Record<string, any>;

    constructor(info: ConfigInfo);

    load(): void;
    save(): void;

    export(): Record<string, any>;
}

export default Config;
