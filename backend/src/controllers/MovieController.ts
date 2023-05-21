import { Request, Response } from 'express';
import axios from 'axios';
const authCode = 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MTZkZmE4MjhhMzMwYWMwN2M1NzgxOTQzZGVkMjQxZSIsInN1YiI6IjY0NmE3NWMwMzNhMzc2MDE1OGRhNTE1YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.tK2udOlPyClGoNtn_RvZOFWJtg_6uLrXrBPgy0DB_tQ';

export default class MovieController {
    //GET /movies
    async getMovies(req: Request, res: Response): Promise<void> {
        try {
            const options = {
                method: 'GET',
                url: 'https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1',
                headers: {
                    accept: 'application/json',
                    Authorization: authCode,
                },
            };
            const response = await axios(options);
            res.status(200).json(response.data);
        } catch (err) {
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}
