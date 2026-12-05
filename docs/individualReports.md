#Individual Report

## Contributions
- I worked on both the frontend and backend. I created the webpages and the css page. Implemented the TMDB api. I set up the connection to the MongoDB server and the Google cloud server. I set up the wheel functionality along with the animations. I worked on the admin and login in functionality.
- https://github.com/stephenruelas155-coder/film-roulette-/tree/main/server
- https://github.com/stephenruelas155-coder/film-roulette-/tree/main/public

## Independent Learning 
- I learned how to connect animation to funciton to make the roulette wheel seem intresing giving it a professonal feel.
-https://github.com/stephenruelas155-coder/film-roulette-/blob/main/public/scripts/filmDisplay.js#L223C1-L406C75
- I also had to learn how connect an API for the first time through this project.
-https://github.com/stephenruelas155-coder/film-roulette-/blob/main/server/mongo.js#L226C1-L283C4

## Challenges
- Trying to figure out how to make my wheel follow along with the wheel functions was quite challenging. The wheel landed on one movie while the text above would out put another. I hade to change the starting postion to be the first movie option so the wheel would not desync with the actual movie choice.
- I had to figure how to protect the admin password since I could not store password on the frontend. I asked AI about what would be the best approach for keeping my password safe where it recommended storing the admin password check in mongo.js keeping the checks outside of the actual code. I went along with this idea but I also hashed the password to better keep the password safer.
-https://github.com/stephenruelas155-coder/film-roulette-/blob/main/server/mongo.js#L226C1-L283C4

## Decisions
- I wanted an easier way to add movies into the databased without having to edit the code itself. I created the admin system to let trusted users add in movies.
  -https://github.com/stephenruelas155-coder/film-roulette-/blob/main/public/scripts/admin.js
- Using TMDB api to give show movie ratings was to give more info on movies without having to manually add in more movies. When more movies are added ratings will automatically be added in.

## Reflection
- I learned how to connect multiple databases together which I believe will be helpful to know in the future when I may need to use to databases together for the first time.
- I learned that I need to be flexible when it comes developing code since there could be features that need to be added that were unforseen.
- Trying to plan out how functions work together can be unpredictable and I need to be able to handle large parts of my code to accommodate those needs. 


## Resume
- This project is a great demonstration of connecting multiple systems together and having them work together. There are two databases that communicate with one another allowing both of them to complete both their functions. The TMDB API which automatically adds ratings to movies even if they are added into the database later. Then there is the Admin page that lets trusted users add in movies to the database.
- admin login
- -username: admin
- password: eyeywhat43bo
