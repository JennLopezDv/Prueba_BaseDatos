import app from './app.js';
import { env } from './config/env.js';
import { pool } from './config/db/pgconfig.js';


async function startServer() {
    try {
        // Verify connection to the database
        await pool.query('SELECT 1');
        console.log('Database connected'); 

        // Start server only if database responds
        app.listen(env.APP_PORT, () => {
            console.log(`Server running on port ${env.APP_PORT}`);
        });

    } catch (error) {
        console.error('Failed to connect to database:', error.message);
        process.exit(1); // Stop the app if there is no database.
    }
}

startServer();