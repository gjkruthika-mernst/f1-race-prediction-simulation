/**
 * F1 Drivers Data 2025
 * Complete driver information and statistics
 */

const f1Drivers = [
    {
        id: 'norris',
        name: 'Lando Norris',
        number: 4,
        teamId: 'mclaren',
        teamName: 'McLaren',
        nationality: 'British',
        flag: '🇬🇧',
        image: './assets1/lando.jpg',
        stats: {
            races: 107,
            wins: 4,
            podiums: 24,
            championships: 0,
            poles: 6,
            fastestLaps: 7,
            points: 764,
            firstSeason: 2019
        },
        wetWeatherRating: 88,
        careerHistory: [
            { season: 2019, team: 'McLaren', position: '11th', points: 49, wins: 0 },
            { season: 2020, team: 'McLaren', position: '9th', points: 97, wins: 0 },
            { season: 2021, team: 'McLaren', position: '6th', points: 160, wins: 0 },
            { season: 2022, team: 'McLaren', position: '7th', points: 122, wins: 0 },
            { season: 2023, team: 'McLaren', position: '6th', points: 205, wins: 0 },
            { season: 2024, team: 'McLaren', position: '2nd', points: 374, wins: 4 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 1, points: 25 },
            { round: 2, name: 'Chinese GP', position: 2, points: 18 },
            { round: 3, name: 'Japanese GP', position: 1, points: 25 },
            { round: 4, name: 'Bahrain GP', position: 3, points: 15 },
            { round: 5, name: 'Saudi Arabian GP', position: 2, points: 18 }
        ]
    },
    {
        id: 'piastri',
        name: 'Oscar Piastri',
        number: 81,
        teamId: 'mclaren',
        teamName: 'McLaren',
        nationality: 'Australian',
        flag: '🇦🇺',
        image: './assets1/oscar.jpg',
        stats: {
            races: 47,
            wins: 2,
            podiums: 12,
            championships: 0,
            poles: 2,
            fastestLaps: 3,
            points: 320,
            firstSeason: 2023
        },
        wetWeatherRating: 82,
        careerHistory: [
            { season: 2023, team: 'McLaren', position: '9th', points: 97, wins: 0 },
            { season: 2024, team: 'McLaren', position: '4th', points: 292, wins: 2 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 3, points: 15 },
            { round: 2, name: 'Chinese GP', position: 1, points: 25 },
            { round: 3, name: 'Japanese GP', position: 3, points: 15 },
            { round: 4, name: 'Bahrain GP', position: 2, points: 18 },
            { round: 5, name: 'Saudi Arabian GP', position: 1, points: 25 }
        ]
    },
    {
        id: 'verstappen',
        name: 'Max Verstappen',
        number: 1,
        teamId: 'redbull',
        teamName: 'Red Bull Racing',
        nationality: 'Dutch',
        flag: '🇳🇱',
        image: './assets1/Max.jpg',
        stats: {
            races: 185,
            wins: 61,
            podiums: 106,
            championships: 4,
            poles: 40,
            fastestLaps: 33,
            points: 2586,
            firstSeason: 2015
        },
        wetWeatherRating: 95,
        careerHistory: [
            { season: 2015, team: 'Toro Rosso', position: '12th', points: 49, wins: 0 },
            { season: 2016, team: 'Toro Rosso/Red Bull', position: '5th', points: 204, wins: 1 },
            { season: 2017, team: 'Red Bull', position: '6th', points: 168, wins: 2 },
            { season: 2018, team: 'Red Bull', position: '4th', points: 249, wins: 2 },
            { season: 2019, team: 'Red Bull', position: '3rd', points: 278, wins: 3 },
            { season: 2020, team: 'Red Bull', position: '3rd', points: 214, wins: 2 },
            { season: 2021, team: 'Red Bull', position: '1st', points: 395, wins: 10 },
            { season: 2022, team: 'Red Bull', position: '1st', points: 454, wins: 15 },
            { season: 2023, team: 'Red Bull', position: '1st', points: 575, wins: 19 },
            { season: 2024, team: 'Red Bull', position: '1st', points: 437, wins: 9 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 2, points: 18 },
            { round: 2, name: 'Chinese GP', position: 3, points: 15 },
            { round: 3, name: 'Japanese GP', position: 2, points: 18 },
            { round: 4, name: 'Bahrain GP', position: 1, points: 25 },
            { round: 5, name: 'Saudi Arabian GP', position: 3, points: 15 }
        ]
    },
    {
        id: 'lawson',
        name: 'Liam Lawson',
        number: 30,
        teamId: 'redbull',
        teamName: 'Red Bull Racing',
        nationality: 'New Zealander',
        flag: '🇳🇿',
        image: './assets1/Liam.jpg',
        stats: {
            races: 11,
            wins: 0,
            podiums: 0,
            championships: 0,
            poles: 0,
            fastestLaps: 0,
            points: 12,
            firstSeason: 2023
        },
        wetWeatherRating: 75,
        careerHistory: [
            { season: 2023, team: 'AlphaTauri', position: '20th', points: 2, wins: 0 },
            { season: 2024, team: 'RB', position: '21st', points: 4, wins: 0 },
            { season: 2025, team: 'Red Bull', position: 'Ongoing', points: 0, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 7, points: 6 },
            { round: 2, name: 'Chinese GP', position: 8, points: 4 },
            { round: 3, name: 'Japanese GP', position: 6, points: 8 },
            { round: 4, name: 'Bahrain GP', position: 5, points: 10 },
            { round: 5, name: 'Saudi Arabian GP', position: 7, points: 6 }
        ]
    },
    {
        id: 'leclerc',
        name: 'Charles Leclerc',
        number: 16,
        teamId: 'ferrari',
        teamName: 'Ferrari',
        nationality: 'Monegasque',
        flag: '🇲🇨',
        image: './assets1/charles.jpg',
        stats: {
            races: 131,
            wins: 8,
            podiums: 35,
            championships: 0,
            poles: 26,
            fastestLaps: 10,
            points: 1272,
            firstSeason: 2018
        },
        wetWeatherRating: 85,
        careerHistory: [
            { season: 2018, team: 'Sauber', position: '13th', points: 39, wins: 0 },
            { season: 2019, team: 'Ferrari', position: '4th', points: 264, wins: 2 },
            { season: 2020, team: 'Ferrari', position: '8th', points: 98, wins: 0 },
            { season: 2021, team: 'Ferrari', position: '7th', points: 159, wins: 0 },
            { season: 2022, team: 'Ferrari', position: '2nd', points: 308, wins: 3 },
            { season: 2023, team: 'Ferrari', position: '5th', points: 206, wins: 0 },
            { season: 2024, team: 'Ferrari', position: '3rd', points: 356, wins: 3 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 4, points: 12 },
            { round: 2, name: 'Chinese GP', position: 4, points: 12 },
            { round: 3, name: 'Japanese GP', position: 4, points: 12 },
            { round: 4, name: 'Bahrain GP', position: 4, points: 12 },
            { round: 5, name: 'Saudi Arabian GP', position: 4, points: 12 }
        ]
    },
    {
        id: 'hamilton',
        name: 'Lewis Hamilton',
        number: 44,
        teamId: 'ferrari',
        teamName: 'Ferrari',
        nationality: 'British',
        flag: '🇬🇧',
        image: './assets1/Lewis.jpg',
        stats: {
            races: 340,
            wins: 105,
            podiums: 202,
            championships: 7,
            poles: 104,
            fastestLaps: 67,
            points: 4813,
            firstSeason: 2007
        },
        wetWeatherRating: 92,
        careerHistory: [
            { season: 2007, team: 'McLaren', position: '2nd', points: 109, wins: 4 },
            { season: 2008, team: 'McLaren', position: '1st', points: 98, wins: 5 },
            { season: 2009, team: 'McLaren', position: '5th', points: 49, wins: 2 },
            { season: 2010, team: 'McLaren', position: '4th', points: 240, wins: 3 },
            { season: 2011, team: 'McLaren', position: '2nd', points: 227, wins: 3 },
            { season: 2012, team: 'McLaren', position: '4th', points: 190, wins: 4 },
            { season: 2013, team: 'Mercedes', position: '4th', points: 189, wins: 1 },
            { season: 2014, team: 'Mercedes', position: '1st', points: 384, wins: 11 },
            { season: 2015, team: 'Mercedes', position: '1st', points: 381, wins: 10 },
            { season: 2016, team: 'Mercedes', position: '2nd', points: 380, wins: 10 },
            { season: 2017, team: 'Mercedes', position: '1st', points: 363, wins: 9 },
            { season: 2018, team: 'Mercedes', position: '1st', points: 408, wins: 11 },
            { season: 2019, team: 'Mercedes', position: '1st', points: 413, wins: 11 },
            { season: 2020, team: 'Mercedes', position: '1st', points: 347, wins: 11 },
            { season: 2021, team: 'Mercedes', position: '2nd', points: 387, wins: 8 },
            { season: 2022, team: 'Mercedes', position: '6th', points: 240, wins: 0 },
            { season: 2023, team: 'Mercedes', position: '3rd', points: 234, wins: 0 },
            { season: 2024, team: 'Mercedes', position: '7th', points: 223, wins: 2 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 5, points: 10 },
            { round: 2, name: 'Chinese GP', position: 6, points: 8 },
            { round: 3, name: 'Japanese GP', position: 5, points: 10 },
            { round: 4, name: 'Bahrain GP', position: 6, points: 8 },
            { round: 5, name: 'Saudi Arabian GP', position: 5, points: 10 }
        ]
    },
    {
        id: 'russell',
        name: 'George Russell',
        number: 63,
        teamId: 'mercedes',
        teamName: 'Mercedes',
        nationality: 'British',
        flag: '🇬🇧',
        image: './assets1/george.jpg',
        stats: {
            races: 110,
            wins: 3,
            podiums: 15,
            championships: 0,
            poles: 3,
            fastestLaps: 7,
            points: 652,
            firstSeason: 2019
        },
        wetWeatherRating: 87,
        careerHistory: [
            { season: 2019, team: 'Williams', position: '20th', points: 0, wins: 0 },
            { season: 2020, team: 'Williams', position: '18th', points: 3, wins: 0 },
            { season: 2021, team: 'Williams', position: '15th', points: 16, wins: 0 },
            { season: 2022, team: 'Mercedes', position: '4th', points: 275, wins: 1 },
            { season: 2023, team: 'Mercedes', position: '8th', points: 175, wins: 0 },
            { season: 2024, team: 'Mercedes', position: '6th', points: 245, wins: 2 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 6, points: 8 },
            { round: 2, name: 'Chinese GP', position: 5, points: 10 },
            { round: 3, name: 'Japanese GP', position: 7, points: 6 },
            { round: 4, name: 'Bahrain GP', position: 7, points: 6 },
            { round: 5, name: 'Saudi Arabian GP', position: 6, points: 8 }
        ]
    },
    {
        id: 'antonelli',
        name: 'Kimi Antonelli',
        number: 12,
        teamId: 'mercedes',
        teamName: 'Mercedes',
        nationality: 'Italian',
        flag: '🇮🇹',
        image: './assets1/kimi.jpg',
        stats: {
            races: 5,
            wins: 0,
            podiums: 0,
            championships: 0,
            poles: 0,
            fastestLaps: 0,
            points: 8,
            firstSeason: 2025
        },
        wetWeatherRating: 70,
        careerHistory: [
            { season: 2025, team: 'Mercedes', position: 'Ongoing', points: 8, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 8, points: 4 },
            { round: 2, name: 'Chinese GP', position: 9, points: 2 },
            { round: 3, name: 'Japanese GP', position: 8, points: 4 },
            { round: 4, name: 'Bahrain GP', position: 9, points: 2 },
            { round: 5, name: 'Saudi Arabian GP', position: 8, points: 4 }
        ]
    },
    {
        id: 'alonso',
        name: 'Fernando Alonso',
        number: 14,
        teamId: 'astonmartin',
        teamName: 'Aston Martin',
        nationality: 'Spanish',
        flag: '🇪🇸',
        image: './assets1/alonso.jpg',
        stats: {
            races: 392,
            wins: 32,
            podiums: 106,
            championships: 2,
            poles: 22,
            fastestLaps: 25,
            points: 2267,
            firstSeason: 2001
        },
        wetWeatherRating: 94,
        careerHistory: [
            { season: 2001, team: 'Minardi', position: '23rd', points: 0, wins: 0 },
            { season: 2003, team: 'Renault', position: '6th', points: 55, wins: 1 },
            { season: 2004, team: 'Renault', position: '4th', points: 59, wins: 0 },
            { season: 2005, team: 'Renault', position: '3rd', points: 133, wins: 7 },
            { season: 2006, team: 'Renault', position: '1st', points: 134, wins: 7 },
            { season: 2007, team: 'McLaren', position: '3rd', points: 109, wins: 4 },
            { season: 2008, team: 'Renault', position: '5th', points: 61, wins: 2 },
            { season: 2009, team: 'Renault', position: '9th', points: 26, wins: 0 },
            { season: 2010, team: 'Ferrari', position: '2nd', points: 252, wins: 5 },
            { season: 2011, team: 'Ferrari', position: '4th', points: 257, wins: 1 },
            { season: 2012, team: 'Ferrari', position: '2nd', points: 278, wins: 3 },
            { season: 2013, team: 'Ferrari', position: '2nd', points: 242, wins: 2 },
            { season: 2014, team: 'Ferrari', position: '6th', points: 161, wins: 0 },
            { season: 2015, team: 'McLaren', position: '17th', points: 11, wins: 0 },
            { season: 2016, team: 'McLaren', position: '10th', points: 54, wins: 0 },
            { season: 2017, team: 'McLaren', position: '15th', points: 17, wins: 0 },
            { season: 2018, team: 'McLaren', position: '11th', points: 50, wins: 0 },
            { season: 2021, team: 'Alpine', position: '10th', points: 81, wins: 1 },
            { season: 2022, team: 'Alpine', position: '9th', points: 81, wins: 0 },
            { season: 2023, team: 'Aston Martin', position: '4th', points: 206, wins: 0 },
            { season: 2024, team: 'Aston Martin', position: '9th', points: 70, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 9, points: 2 },
            { round: 2, name: 'Chinese GP', position: 7, points: 6 },
            { round: 3, name: 'Japanese GP', position: 9, points: 2 },
            { round: 4, name: 'Bahrain GP', position: 8, points: 4 },
            { round: 5, name: 'Saudi Arabian GP', position: 9, points: 2 }
        ]
    },
    {
        id: 'stroll',
        name: 'Lance Stroll',
        number: 18,
        teamId: 'astonmartin',
        teamName: 'Aston Martin',
        nationality: 'Canadian',
        flag: '🇨🇦',
        image: './assets1/stroll.jpg',
        stats: {
            races: 166,
            wins: 0,
            podiums: 3,
            championships: 0,
            poles: 1,
            fastestLaps: 0,
            points: 292,
            firstSeason: 2017
        },
        wetWeatherRating: 78,
        careerHistory: [
            { season: 2017, team: 'Williams', position: '12th', points: 40, wins: 0 },
            { season: 2018, team: 'Williams', position: '18th', points: 6, wins: 0 },
            { season: 2019, team: 'Racing Point', position: '15th', points: 21, wins: 0 },
            { season: 2020, team: 'Racing Point', position: '11th', points: 75, wins: 0 },
            { season: 2021, team: 'Aston Martin', position: '13th', points: 34, wins: 0 },
            { season: 2022, team: 'Aston Martin', position: '15th', points: 18, wins: 0 },
            { season: 2023, team: 'Aston Martin', position: '10th', points: 74, wins: 0 },
            { season: 2024, team: 'Aston Martin', position: '10th', points: 24, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 10, points: 1 },
            { round: 2, name: 'Chinese GP', position: 10, points: 1 },
            { round: 3, name: 'Japanese GP', position: 10, points: 1 },
            { round: 4, name: 'Bahrain GP', position: 10, points: 1 },
            { round: 5, name: 'Saudi Arabian GP', position: 10, points: 1 }
        ]
    },
    {
        id: 'gasly',
        name: 'Pierre Gasly',
        number: 10,
        teamId: 'alpine',
        teamName: 'Alpine',
        nationality: 'French',
        flag: '🇫🇷',
        image: './assets1/gasly.jpg',
        stats: {
            races: 147,
            wins: 1,
            podiums: 4,
            championships: 0,
            poles: 0,
            fastestLaps: 3,
            points: 394,
            firstSeason: 2017
        },
        wetWeatherRating: 83,
        careerHistory: [
            { season: 2017, team: 'Toro Rosso', position: '21st', points: 0, wins: 0 },
            { season: 2018, team: 'Toro Rosso/Red Bull', position: '15th', points: 29, wins: 0 },
            { season: 2019, team: 'Red Bull/Toro Rosso', position: '7th', points: 95, wins: 0 },
            { season: 2020, team: 'AlphaTauri', position: '10th', points: 75, wins: 1 },
            { season: 2021, team: 'AlphaTauri', position: '9th', points: 110, wins: 0 },
            { season: 2022, team: 'AlphaTauri', position: '14th', points: 23, wins: 0 },
            { season: 2023, team: 'Alpine', position: '11th', points: 62, wins: 0 },
            { season: 2024, team: 'Alpine', position: '10th', points: 42, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 11, points: 0 },
            { round: 2, name: 'Chinese GP', position: 11, points: 0 },
            { round: 3, name: 'Japanese GP', position: 11, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 11, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 11, points: 0 }
        ]
    },
    {
        id: 'doohan',
        name: 'Jack Doohan',
        number: 7,
        teamId: 'alpine',
        teamName: 'Alpine',
        nationality: 'Australian',
        flag: '🇦🇺',
        image: './assets1/jack.jpg',
        stats: {
            races: 5,
            wins: 0,
            podiums: 0,
            championships: 0,
            poles: 0,
            fastestLaps: 0,
            points: 0,
            firstSeason: 2025
        },
        wetWeatherRating: 68,
        careerHistory: [
            { season: 2025, team: 'Alpine', position: 'Ongoing', points: 0, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 12, points: 0 },
            { round: 2, name: 'Chinese GP', position: 12, points: 0 },
            { round: 3, name: 'Japanese GP', position: 12, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 12, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 12, points: 0 }
        ]
    },
    {
        id: 'ocon',
        name: 'Esteban Ocon',
        number: 31,
        teamId: 'haas',
        teamName: 'Haas',
        nationality: 'French',
        flag: '🇫🇷',
        image: './assets1/ocon.jpg',
        stats: {
            races: 142,
            wins: 1,
            podiums: 3,
            championships: 0,
            poles: 0,
            fastestLaps: 0,
            points: 427,
            firstSeason: 2016
        },
        wetWeatherRating: 80,
        careerHistory: [
            { season: 2016, team: 'Manor', position: '23rd', points: 0, wins: 0 },
            { season: 2017, team: 'Force India', position: '8th', points: 87, wins: 0 },
            { season: 2018, team: 'Force India/Racing Point', position: '12th', points: 49, wins: 0 },
            { season: 2019, team: 'Renault', position: '9th', points: 61, wins: 0 },
            { season: 2020, team: 'Renault', position: '12th', points: 62, wins: 0 },
            { season: 2021, team: 'Alpine', position: '11th', points: 74, wins: 1 },
            { season: 2022, team: 'Alpine', position: '8th', points: 92, wins: 0 },
            { season: 2023, team: 'Alpine', position: '12th', points: 58, wins: 0 },
            { season: 2024, team: 'Alpine', position: '11th', points: 5, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 13, points: 0 },
            { round: 2, name: 'Chinese GP', position: 13, points: 0 },
            { round: 3, name: 'Japanese GP', position: 13, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 13, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 13, points: 0 }
        ]
    },
    {
        id: 'bearman',
        name: 'Oliver Bearman',
        number: 87,
        teamId: 'haas',
        teamName: 'Haas',
        nationality: 'British',
        flag: '🇬🇧',
        image: './assets1/bearman.jpg',
        stats: {
            races: 6,
            wins: 0,
            podiums: 0,
            championships: 0,
            poles: 0,
            fastestLaps: 0,
            points: 7,
            firstSeason: 2024
        },
        wetWeatherRating: 72,
        careerHistory: [
            { season: 2024, team: 'Ferrari/Haas', position: '18th', points: 7, wins: 0 },
            { season: 2025, team: 'Haas', position: 'Ongoing', points: 0, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 14, points: 0 },
            { round: 2, name: 'Chinese GP', position: 14, points: 0 },
            { round: 3, name: 'Japanese GP', position: 14, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 14, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 14, points: 0 }
        ]
    },
    {
        id: 'tsunoda',
        name: 'Yuki Tsunoda',
        number: 22,
        teamId: 'racingbulls',
        teamName: 'Racing Bulls',
        nationality: 'Japanese',
        flag: '🇯🇵',
        image: './assets1/yuki.jpg',
        stats: {
            races: 88,
            wins: 0,
            podiums: 0,
            championships: 0,
            poles: 0,
            fastestLaps: 1,
            points: 102,
            firstSeason: 2021
        },
        wetWeatherRating: 79,
        careerHistory: [
            { season: 2021, team: 'AlphaTauri', position: '14th', points: 32, wins: 0 },
            { season: 2022, team: 'AlphaTauri', position: '17th', points: 12, wins: 0 },
            { season: 2023, team: 'AlphaTauri', position: '14th', points: 17, wins: 0 },
            { season: 2024, team: 'RB', position: '14th', points: 30, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 15, points: 0 },
            { round: 2, name: 'Chinese GP', position: 15, points: 0 },
            { round: 3, name: 'Japanese GP', position: 15, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 15, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 15, points: 0 }
        ]
    },
    {
        id: 'hadjar',
        name: 'Isack Hadjar',
        number: 6,
        teamId: 'racingbulls',
        teamName: 'Racing Bulls',
        nationality: 'French',
        flag: '🇫🇷',
        image: './assets1/Isack.jpg',
        stats: {
            races: 5,
            wins: 0,
            podiums: 0,
            championships: 0,
            poles: 0,
            fastestLaps: 0,
            points: 0,
            firstSeason: 2025
        },
        wetWeatherRating: 65,
        careerHistory: [
            { season: 2025, team: 'Racing Bulls', position: 'Ongoing', points: 0, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 16, points: 0 },
            { round: 2, name: 'Chinese GP', position: 16, points: 0 },
            { round: 3, name: 'Japanese GP', position: 16, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 16, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 16, points: 0 }
        ]
    },
    {
        id: 'albon',
        name: 'Alexander Albon',
        number: 23,
        teamId: 'williams',
        teamName: 'Williams',
        nationality: 'Thai',
        flag: '🇹🇭',
        image: './assets1/alex albon.jpg',
        stats: {
            races: 104,
            wins: 0,
            podiums: 2,
            championships: 0,
            poles: 0,
            fastestLaps: 0,
            points: 228,
            firstSeason: 2019
        },
        wetWeatherRating: 81,
        careerHistory: [
            { season: 2019, team: 'Toro Rosso/Red Bull', position: '8th', points: 92, wins: 0 },
            { season: 2020, team: 'Red Bull', position: '7th', points: 105, wins: 0 },
            { season: 2021, team: 'Red Bull', position: 'Reserve', points: 0, wins: 0 },
            { season: 2022, team: 'Williams', position: '19th', points: 4, wins: 0 },
            { season: 2023, team: 'Williams', position: '13th', points: 27, wins: 0 },
            { season: 2024, team: 'Williams', position: '16th', points: 12, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 17, points: 0 },
            { round: 2, name: 'Chinese GP', position: 17, points: 0 },
            { round: 3, name: 'Japanese GP', position: 17, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 17, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 17, points: 0 }
        ]
    },
    {
        id: 'sainz',
        name: 'Carlos Sainz',
        number: 55,
        teamId: 'williams',
        teamName: 'Williams',
        nationality: 'Spanish',
        flag: '🇪🇸',
        image: './assets1/carlosw.jpeg',
        stats: {
            races: 202,
            wins: 4,
            podiums: 20,
            championships: 0,
            poles: 5,
            fastestLaps: 4,
            points: 1172,
            firstSeason: 2015
        },
        wetWeatherRating: 86,
        careerHistory: [
            { season: 2015, team: 'Toro Rosso', position: '15th', points: 18, wins: 0 },
            { season: 2016, team: 'Toro Rosso', position: '12th', points: 46, wins: 0 },
            { season: 2017, team: 'Toro Rosso/Renault', position: '9th', points: 54, wins: 0 },
            { season: 2018, team: 'Renault', position: '10th', points: 53, wins: 0 },
            { season: 2019, team: 'McLaren', position: '6th', points: 96, wins: 0 },
            { season: 2020, team: 'McLaren', position: '6th', points: 105, wins: 0 },
            { season: 2021, team: 'Ferrari', position: '5th', points: 164, wins: 0 },
            { season: 2022, team: 'Ferrari', position: '5th', points: 246, wins: 1 },
            { season: 2023, team: 'Ferrari', position: '7th', points: 200, wins: 1 },
            { season: 2024, team: 'Ferrari', position: '5th', points: 290, wins: 2 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 18, points: 0 },
            { round: 2, name: 'Chinese GP', position: 18, points: 0 },
            { round: 3, name: 'Japanese GP', position: 18, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 18, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 18, points: 0 }
        ]
    },
    {
        id: 'hulkenberg',
        name: 'Nico Hülkenberg',
        number: 27,
        teamId: 'sauber',
        teamName: 'Kick Sauber',
        nationality: 'German',
        flag: '🇩🇪',
        image: './assets1/hulk (1).jpg',
        stats: {
            races: 228,
            wins: 0,
            podiums: 0,
            championships: 0,
            poles: 1,
            fastestLaps: 2,
            points: 577,
            firstSeason: 2010
        },
        wetWeatherRating: 84,
        careerHistory: [
            { season: 2010, team: 'Williams', position: '14th', points: 22, wins: 0 },
            { season: 2011, team: 'Force India', position: '11th', points: 37, wins: 0 },
            { season: 2012, team: 'Force India', position: '12th', points: 63, wins: 0 },
            { season: 2013, team: 'Sauber', position: '10th', points: 51, wins: 0 },
            { season: 2014, team: 'Force India', position: '9th', points: 96, wins: 0 },
            { season: 2015, team: 'Force India', position: '10th', points: 58, wins: 0 },
            { season: 2016, team: 'Force India', position: '9th', points: 72, wins: 0 },
            { season: 2017, team: 'Renault', position: '10th', points: 43, wins: 0 },
            { season: 2018, team: 'Renault', position: '7th', points: 69, wins: 0 },
            { season: 2019, team: 'Renault', position: '14th', points: 37, wins: 0 },
            { season: 2020, team: 'Racing Point', position: '15th', points: 10, wins: 0 },
            { season: 2022, team: 'Aston Martin', position: '12th', points: 12, wins: 0 },
            { season: 2023, team: 'Haas', position: '16th', points: 9, wins: 0 },
            { season: 2024, team: 'Haas', position: '11th', points: 41, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 19, points: 0 },
            { round: 2, name: 'Chinese GP', position: 19, points: 0 },
            { round: 3, name: 'Japanese GP', position: 19, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 19, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 19, points: 0 }
        ]
    },
    {
        id: 'bortoleto',
        name: 'Gabriel Bortoleto',
        number: 5,
        teamId: 'sauber',
        teamName: 'Kick Sauber',
        nationality: 'Brazilian',
        flag: '🇧🇷',
        image: './assets1/hulk (2).jpg',
        stats: {
            races: 5,
            wins: 0,
            podiums: 0,
            championships: 0,
            poles: 0,
            fastestLaps: 0,
            points: 0,
            firstSeason: 2025
        },
        wetWeatherRating: 66,
        careerHistory: [
            { season: 2025, team: 'Kick Sauber', position: 'Ongoing', points: 0, wins: 0 }
        ],
        season2025: [
            { round: 1, name: 'Australian GP', position: 20, points: 0 },
            { round: 2, name: 'Chinese GP', position: 20, points: 0 },
            { round: 3, name: 'Japanese GP', position: 20, points: 0 },
            { round: 4, name: 'Bahrain GP', position: 20, points: 0 },
            { round: 5, name: 'Saudi Arabian GP', position: 20, points: 0 }
        ]
    }
];

// Make available globally
if (typeof window !== 'undefined') {
    window.f1Drivers = f1Drivers;
}