# CS348 Project

## Description
Our project uses the movie catalogue from https://developer.themoviedb.org/docs.

Some of the functionalities we would like our app to support is: search for movies, shows or actors by one or more of name, title, director, genre, language, region etc.; to sort movies, shows or actors by rating, year, name, etc.; searches will display all relevant information about a movie or actor; users can sign up and make an account, we will have an additional database to store user information like username, password, age, movies watched, etc.; accounts will use the user’s age and inappropriate movies will not be searchable; users can add movies they have watched and their personal rating; accounts can find most watched or highest rated genre, movie “attributes”, actors, directors, etc. based on movies watched or the ratings given by the user. We hope to come up with more features as we progress with the project. 

### Directions
1. Install `node-fetch` and `pg` with:
  `npm i node-fetch@2 --save`
  `npm i pg`

2. Fetch the movies from themoviedb with axios using:
  ```
  const options = {
    method: 'GET',
    url: 'https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1',
    headers: {
        accept: 'application/json',
        Authorization: authCode,
    },
  };
  ```

3. Configure PostgreSQL database:
  ```
  module.exports = {
    HOST: "localhost",
    USER: "postgres",
    PASSWORD: "123",
    DB: "testdb",
    dialect: "postgres",
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  };

  ```

4. Create a function that updates the database with the JSON we received from themoviedb.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames includ`e the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
