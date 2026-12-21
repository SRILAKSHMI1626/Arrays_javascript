const movies = ["Darling", "Billa", "pushpa2","jersey"];
movies.push("devara");
movies.unshift("rangasthalam");
console.log("Using for loop");
for(let i=0;i<movies.length;i++){
    console.log(movies[i]);
}
console.log("Using for in loop");
for(let index in movies){
    console.log(movies[index]);
}
console.log("Using for of loop");
for(let movie of movies){
    console.log(movie);
}