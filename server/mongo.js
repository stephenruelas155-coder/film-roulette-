
import 'dotenv/config';
import { MongoClient, ServerApiVersion } from 'mongodb';
import express from 'express'
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { ObjectId } from 'mongodb';
import bcrypt from 'bcrypt';
import { readFile, writeFile } from 'fs/promises';
import session from 'express-session';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();
const uri = process.env.MONGO_URI;
const PORT = process.env.PORT || 3000;

async function loadAdminCredentials() {
    const paths = [
        join(__dirname, 'adminCredentials.json'),
        '/etc/secrets/adminCredentials.json'
    ];

    for (const path of paths) {
        try {
            const fileData = await readFile(path, 'utf8');
            return JSON.parse(fileData);
        } catch (error) {
            if (error.code !== 'ENOENT') {
                throw error;
            }
        }
    }

    throw new Error('Admin credentials file could not be found.');
}

const adminCredentials = await loadAdminCredentials();

app.use(express.json());

app.set('trust proxy', 1);

app.use(session({
    secret: adminCredentials.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: 'auto',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60
    }
}));

function requireAdmin(req, res, next) {
    if (req.session.isAdmin) {
        return next();
    }

    res.status(401).json({
        message: 'Administrator login required'
    });
}

app.post('/api/admin/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (
            username !== adminCredentials.username ||
            typeof password !== 'string'
        ) {
            return res.status(401).json({
                message: 'Invalid username or password'
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            adminCredentials.passwordHash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                message: 'Invalid username or password'
            });
        }

        req.session.regenerate((error) => {
            if (error) {
                return res.status(500).json({
                    message: 'Unable to create session'
                });
            }

            req.session.isAdmin = true;

            req.session.save((error) => {
                if (error) {
                    return res.status(500).json({
                        message: 'Unable to save session'
                    });
                }

                res.json({
                    message: 'Login successful'
                });
            });
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Login error'
        });
    }
});

app.get('/api/admin/check', (req, res) => {
    res.json({
        authenticated: !!req.session.isAdmin
    });
});

app.post('/api/admin/logout', (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                message: 'Logout failed'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            message: 'Logged out successfully'
        });
    });
});

// Add a movie to films.json (administrator only)
app.post('/api/admin/films', requireAdmin, async (req, res) => {
    try {
        const { title, year, genre, director } = req.body;

        if (
            typeof title !== 'string' || !title.trim() ||
            !Number.isInteger(Number(year)) ||
            typeof genre !== 'string' || !genre.trim() ||
            typeof director !== 'string' || !director.trim()
        ) {
            return res.status(400).json({
                message: 'Please provide a title, year, genre, and director.'
            });
        }

        const filePath = join(__dirname, '../public/database/films.json');
        const fileData = await readFile(filePath, 'utf8');
        const films = JSON.parse(fileData);

        const newId = films.length > 0
            ? Math.max(...films.map(film => Number(film.id) || 0)) + 1
            : 1;

        const newFilm = {
            id: newId,
            title: title.trim(),
            year: Number(year),
            genre: genre.trim(),
            director: director.trim()
        };

        films.push(newFilm);

        await writeFile(
            filePath,
            JSON.stringify(films, null, 4),
            'utf8'
        );

        res.status(201).json({
            message: 'Movie added successfully',
            film: newFilm
        });

    } catch (error) {
        console.error('Error adding movie:', error);

        res.status(500).json({
            message: 'Unable to add movie'
        });
    }
});

app.get('/admin.html', (req, res) => {
    if (!req.session.isAdmin) {
        return res.redirect('/login.html');
    }

    res.sendFile(join(__dirname, '../public/admin.html'));
});

app.use(express.static(join(__dirname, '../public')));

app.get('/', (req, res) => {
    res.sendFile(join(__dirname, '../public/home.html'));
});


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
const db = client.db('collection');
const collection = db.collection('films');

await client.connect();

console.log("Connected to MongoDB");

app.get('/api/films-with-ratings', async (req, res) => {
    try {
        const filePath = join(__dirname, '../public/database/films.json');
        const fileData = await readFile(filePath, 'utf8');
        const films = JSON.parse(fileData);

        const ratedFilms = await Promise.all(
            films.map(async (film) => {

                const params = new URLSearchParams({
                    query: film.title,
                    include_adult: 'false',
                    language: 'en-US'
                });

                if (film.year) {
                    params.set('year', String(film.year));
                }

                const response = await fetch(
                    `https://api.themoviedb.org/3/search/movie?${params}`,
                    {
                        headers: {
                            Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
                            accept: 'application/json'
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error(`TMDB error: ${response.status}`);
                }

                const data = await response.json();

                const match = data.results.find(movie =>
                    movie.title.toLowerCase() === film.title.toLowerCase()
                ) || data.results[0];

                return {
                    ...film,
                    tmdbId: match?.id ?? null,
                    tmdbRating: match?.vote_average ?? null,
                };
            })
        );

        res.json(ratedFilms);

    } catch (error) {
        console.error('TMDB error:', error);

        res.status(500).json({
            message: 'Unable to retrieve movie ratings',
            error: error.message
        });
    }
});

app.get('/api/wheel', async (req, res) => {
    try {
        const films = await collection.find().toArray();
        res.json(films);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Error getting movies",
            error: error.message
        });
    }
});

app.post('/api/wheel', async (req, res) => {
    try {
        await collection.insertOne(req.body);
        res.send("Movie added to wheel");
    } catch (error) {
        console.log(error);
        res.send("Error adding movie");
    }
});

app.delete('/api/wheel/:id', async (req, res) => {
    try {
        await collection.deleteOne({
            _id: new ObjectId(req.params.id)
        });

        res.send("Movie removed from wheel");
    } catch (error) {
        console.log(error);
        res.send("Error removing movie");
    }
});

app.delete('/api/wheel', async (req, res) => {
    try {
        await collection.deleteMany({});
        res.send("Wheel cleared");
    } catch (error) {
        console.log(error);
        res.send("Error clearing wheel");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});