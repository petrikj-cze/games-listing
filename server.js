import express from 'express'; //knihovna pro express (app.get+app.listen)
import cors from 'cors'; //knihovna povolující komunikaci frontendu s backendem - 
import pg from 'pg'; //knihona pro postgresql - sql dotazy, klient a conneciton pool

const { Client } = pg;

const app = express();

app.use(cors());

const client = new Client({
    host: 'localhost',
    port: 5432,
    database: 'gamecatalog',
    user: 'postgres',
    password: 'ahoj'
});

client.connect()
    .then(() => {
        console.log('PostgreSQL connected');
    })
    .catch(err => {
        console.error('Connection error:', err);
    });

app.get('/status', async (req, res) => {
    try {
        await client.query('SELECT NOW()');

        res.json({
            connected: true
        });
    } catch (err) {
        res.json({
            connected: false,
            error: err.message
        });
    }
});

app.listen(3000, "0.0.0.0", () => {
    console.log('Server running on port 3000');
});

app.get('/games', async (req, res) => {
    try {
        const result = await client.query(
            'SELECT * FROM games WHERE platform=$1 ORDER BY title', [req.query.platform]
        );

        res.json(result.rows);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

app.get('/hardware', async (req, res) => {
    try {
        const result = await client.query(
            'SELECT * FROM hardware ORDER BY id DESC'
        );

        res.json(result.rows);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

app.get('/counter', async (req, res) => {
    try {
        const result = await client.query(
             'SELECT COUNT(*) FROM games WHERE platform=$1', [req.query.platform]
        );

        res.json(result.rows);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

app.get('/sum', async (req, res) => {
    try {
        const result = await client.query(
             'SELECT SUM(buy_price) AS total FROM games WHERE platform=$1', [req.query.platform]
        );

        res.json(result.rows);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

app.get('/sumtotal', async (req, res) => {
    try {
        const result = await client.query(
             'SELECT SUM(buy_price) AS total FROM games'
        );

        res.json(result.rows);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

app.get('/hwsumtotal', async (req, res) => {
    try {
        const result = await client.query(
             'SELECT SUM(buy_price) AS total FROM hardware'
        );

        res.json(result.rows);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});