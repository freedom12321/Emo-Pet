export declare const getSubredditScope: () => string;
export declare const scopedKey: (suffix: string, scope?: string) => string;
export declare const globalKey: (suffix: string) => string;
export declare const readJson: <T>(key: string) => Promise<T | null>;
export declare const writeJson: <T>(key: string, value: T) => Promise<void>;
export declare const loadOrCreate: <T>(key: string, factory: () => T) => Promise<T>;
