const { createLogger, format, transports } = require('winston');

const logger = createLogger({
  level: 'info',          // minimum log level
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.printf(({ timestamp, level, message }) => {
      return `${timestamp} [${level.toUpperCase()}]: ${message}`;
    })
  ),
  transports: [
    new transports.Console(),                    // console logs
    new transports.File({ filename: 'logs/test.log' }) // file logs
  ],
});

module.exports = logger;
