const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.static(__dirname));

const movies = [
    {
        id: 1,
        title: "Dune: Part Two",
        year: "2023",
        quality: "4K HDR",
        rating: 8.5,
        duration: "2h 30m",
        image: "https://picsum.photos/300/450?random=10",
        genres: ["Sci-Fi", "Adventure"]
    },
    {
        id: 2,
        title: "The Batman",
        year: "2023",
        quality: "4K HDR",
        rating: 8.2,
        duration: "2h 56m",
        image: "https://picsum.photos/300/450?random=11",
        genres: ["Action", "Crime"]
    },
    {
        id: 3,
        title: "Top Gun: Maverick",
        year: "2023",
        quality: "4K HDR",
        rating: 8.3,
        duration: "2h 11m",
        image: "https://picsum.photos/300/450?random=12",
        genres: ["Action", "Drama"]
    },
    {
        id: 4,
        title: "Everything Everywhere All at Once",
        year: "2023",
        quality: "4K HDR",
        rating: 8.7,
        duration: "2h 19m",
        image: "https://picsum.photos/300/450?random=13",
        genres: ["Sci-Fi", "Comedy"]
    },
    {
        id: 5,
        title: "Spider-Man: Across the Spider-Verse",
        year: "2023",
        quality: "4K HDR",
        rating: 9.0,
        duration: "2h 20m",
        image: "https://picsum.photos/300/450?random=14",
        genres: ["Animation", "Action"]
    },
    {
        id: 6,
        title: "Oppenheimer",
        year: "2023",
        quality: "4K HDR",
        rating: 8.8,
        duration: "3h",
        image: "https://picsum.photos/300/450?random=15",
        genres: ["Biography", "Drama"]
    }
];

app.get('/api/movies', (req, res) => {
    res.json(movies);
});

app.listen(port, () => {
    console.log(`FilmVault server listening at http://localhost:${port}`);
});
