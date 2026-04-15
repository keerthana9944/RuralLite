const originalEnv = process.env.NODE_ENV;

function loadLoggerModule(env) {
  process.env.NODE_ENV = env;
  jest.resetModules();
  return require('@/lib/utils/devLogger');
}

describe('devLogger', () => {
  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    jest.restoreAllMocks();
  });

  it('logs in development mode', () => {
    const consoleLog = jest.spyOn(console, 'log').mockImplementation(() => {});
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    const consoleWarn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const consoleInfo = jest.spyOn(console, 'info').mockImplementation(() => {});

    const logger = loadLoggerModule('development');

    logger.devLog('message');
    logger.devError('error');
    logger.devWarn('warn');
    logger.devInfo('info');
    logger.clientDevLog('client log');
    logger.clientDevError('client error');

    expect(consoleLog).toHaveBeenCalledWith('message');
    expect(consoleError).toHaveBeenCalledWith('error');
    expect(consoleWarn).toHaveBeenCalledWith('warn');
    expect(consoleInfo).toHaveBeenCalledWith('info');
  });

  it('stays silent in production mode', () => {
    const consoleLog = jest.spyOn(console, 'log').mockImplementation(() => {});
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    const consoleWarn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const consoleInfo = jest.spyOn(console, 'info').mockImplementation(() => {});

    const logger = loadLoggerModule('production');

    logger.devLog('message');
    logger.devError('error');
    logger.devWarn('warn');
    logger.devInfo('info');

    expect(consoleLog).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    expect(consoleWarn).not.toHaveBeenCalled();
    expect(consoleInfo).not.toHaveBeenCalled();
  });
});