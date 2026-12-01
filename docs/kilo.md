#links

-[Production app](https://stephen.barrycumbie.com)
-[Final Relase](https://github.com/stephenruelas155-coder/film-roulette-/releases/tag/v1.0-fiml-roulette)
-[Capabilities](https://github.com/stephenruelas155-coder/film-roulette-/blob/main/docs/capabilites)
-[Important decisions](https://github.com/stephenruelas155-coder/film-roulette-/blob/main/docs/importantDecisions)
-[Changes after JULIETT](https://github.com/stephenruelas155-coder/film-roulette-/blob/main/docs/changesAfterJuliett)
-[Known issues](https://github.com/stephenruelas155-coder/film-roulette-/blob/main/docs/knownIssues)
-[Next steps](https://github.com/stephenruelas155-coder/film-roulette-/blob/main/docs/nextSteps)
-[Individual report](https://github.com/stephenruelas155-coder/film-roulette-/blob/main/docs/individualReports)

#Kilo report
## Film-roulette overview

## What is film Roulette
- Film roulette is an application that has a film database that users can search through using the search feature or the filters. Users can then added some movies to the wheel and spin it to randomly select a movie. There is also an admin log in where admins can add in new movies.

### Users
- The users are movie buffs or casual movie enjoyers who are unsure what movie they should see next. People can go through and look at movies and see their genre, director, and ratting where they can add a selection of movies to the wheel and not have to spend time figuring out what movie they want to see.

### Architecture
- The first layer is the public websites such as the home, log in, and admin pages. This stage also holds the css and javaScript to so that the search filters and wheel can work. The default movie database also resides in this section. The backend contains the Mongodb connection that allows the wheel to persists even after the user closes the site. The Mongodb is also used to to keep the admin sign in protected.

### Major Dependencies
- Film roulette depends on a Mongodb server for the wheel data to persists. The site also depends on an imdb api known as TMDB to grab ratings for movies

### Required env Variables
- The required env variables are MONGO_URI and TMDB_ACCESS_TOKEN


### local setup 
- npm
- git
- MongoDB database
- TMDB API access token

### databse
-The films database contains id, film title, release year, genre, and director.

### deployment
-This application should be deployed on a google cloud serverice

### Integrations
-MONGODB
-TMDB API
-Google cloud
-PM2

### admin login
-username: admin
-password: eyeywhat43bo

### Known Limitations
- The Application does not contain many filter options excluding some years, genres, and directors.
- The more movies added the longer the webpage becomes.
- The wheel is the same wheel for all users meaning everyone currently uses the same wheel. 


### Next moves
-add in more filter options
-clean up the visuals of the overall site

## Ownership
- The items that I own are the repo, domain/subdomain, MongoDB, Render, API keys, and demo accounts
- The GCP is running on course temp credits so I will have to hose the website else where.

## Demo
![Film Roulette frontpage](../public/assets/front.png)
![wheel](../public/assets/wheel.png)
