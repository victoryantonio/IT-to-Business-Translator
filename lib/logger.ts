import fs from 'fs';
import path from 'path';

const LOG_DIR = path.join(process.cwd(), 'logs');

/**
 * Server-side logger that writes to the filesystem.
 */
export const logger = {
  log: (level: 'info' | 'error' | 'warn', message: string, data?: any) => {
    // Only run on server-side
    if (typeof window !== 'undefined') return;

    try {
      if (!fs.existsSync(LOG_DIR)) {
        fs.mkdirSync(LOG_DIR, { recursive: true });
      }

      const timestamp = new Date().toISOString();
      const logEntry = {
        timestamp,
        level,
        message,
        data: data || null,
      };

      const fileName = `app-${new Date().toISOString().split('T')[0]}.log`;
      const filePath = path.join(LOG_DIR, fileName);

      fs.appendFileSync(filePath, JSON.stringify(logEntry) + '\n');
      
      // Also log to console for platform logging
      if (level === 'error') {
        console.error(`[${level.toUpperCase()}] ${message}`, data);
      } else {
        console.log(`[${level.toUpperCase()}] ${message}`, data);
      }
    } catch (err) {
      console.error('Failed to write to log file:', err);
    }
  },

  info: (message: string, data?: any) => logger.log('info', message, data),
  error: (message: string, data?: any) => logger.log('error', message, data),
  warn: (message: string, data?: any) => logger.log('warn', message, data),
};
