# Capabilites

## Movie database

### Problem
- A movie databse that was easy and simple to work with

### Options
- I did consider maybe using an exting movie databse API to fill in most of database with movies and their info.

### Decsions
-I decided to make my own database which allowed it to be eaiser to deal with. I gave up a massive databse that updated on ite own regualry

### Thread
-The database evolved as more complex functions were introduced to the project

### Evaluation
- The database endup being simple to work with and use. I learned that simpler helps with testing out ideas quickly but severly lacks advance features 


## Roulette Wheel
### Problem
- People can scroll for hours trying to figure out what movie they wanted to watch.

### Options
- People can just scroll through subscription services and try to find a movie to watch. People will have to go through a separate website to create a wheel and add in the movies they want to see.

### Decsions
-I wanted a wheel that lets people easily selected and deselected movies that could be added to the wheel. I wanted the wheel to be persistent so that users can come back later even after closing the site which led to the wheel being connected to a MongoDB server.

### Thread
-At first the wheel was just a list of selected movies that displayed one of those movies. Now its an actual wheel with the movie titles on it that spins and shows the movie that was selected.  

### Evaluation
- The wheel works great. I learned out to connect animations to funcions on a website.


## Admin
### Problem
- I want a way for trusted users to add in movies so the site can be up to date with movie relases.

### Options
- I could have let a movie API give more data which would populate my database for me.

### Decsions
-I decided to make an admin page to make it easier to add in movies instead of editing the code directly. I also don't have enough filters for users to be able to search through a massive movie database. 

### Thread
-The need for an admin page was noticed early on which is when I tried to think how I would implement it. I thought about hosting all of the admin on the front end but realized that people could easily find that information. I then decided to hash the password and keep it in the MongoDB to make it harder for malicious actors to access it. 

### Evaluation
- The admin system works pretty well although I wish there was a way to let users sign up to gain admin access. I would like for a way to add in a movie database which automatically fills out a filter list. 
