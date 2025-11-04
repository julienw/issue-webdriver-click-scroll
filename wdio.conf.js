const browser = process.env.BROWSER || 'firefox';

const firefoxCapabilities = {
    browserName: 'firefox',
    'moz:firefoxOptions': {
        args: process.env.HEADLESS === 'true' ? ['-headless'] : []
    }
};

const chromeCapabilities = {
    browserName: 'chrome',
    'goog:chromeOptions': {
        args: process.env.HEADLESS === 'true' ?
            ['--headless=new', '--disable-gpu'] :
            []
    }
};

export const config = {
    runner: 'local',
    specs: [
        './test/specs/**/*.js'
    ],
    maxInstances: 1,
    capabilities: [browser === 'chrome' ? chromeCapabilities : firefoxCapabilities],
    logLevel: 'info',
    bail: 0,
    baseUrl: 'http://localhost',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: [],
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
};
