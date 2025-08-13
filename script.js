import { moviesData } from "./data.js"
//  console.log(moviesData);
 const moodRadios = document.getElementById("mood-radios");
  const classicsonlyoption = document.getElementById("classics-only-option");
  
  const classicsOnlyOption=document.getElementById("classics-only-option")
  const getMovieBtn= document.getElementById("get-movie-btn")
  const movieModal=document.getElementById("movie-modal")

  const movieModalInner= document.getElementById("movie-modal-inner")
const movieModalCloseBtn = document.getElementById("movie-modal-close-btn")

movieModalCloseBtn.addEventListener("click",function(){
movieModal.style.display="none"  
})

console.log(movieModalInner)
  let moviesArray =[];
  function moviePicker(){
    for(let movie of moviesData){
        for(let mood of movie.moodTags){
            // console.log(mood);
            if(!moviesArray.includes(mood)){
                moviesArray.push(mood);
                
                
            }
            
        }
    }
    return moviesArray;
  }
console.log(moviePicker());


function renderMoodRadio(){
   let moodItems = "";
    for(let moodtag of moviesArray){
        moodItems += `<div class="radio">
      <input type="radio" id="${moodtag}" value="${moodtag}" name="Emotions"/>
      <label for="${moodtag}">${moodtag}</label>
      </div>`;  
    }
    moodRadios.innerHTML = moodItems;
}
renderMoodRadio()

moodRadios.addEventListener("change",HighlightCheckedOption)


 function HighlightCheckedOption(e){
const radios=document.getElementsByClassName("radio")
for(let radio of radios){
  radio.classList.remove("highlight")
}

  document.getElementById(e .target.id).parentElement.classList.add("highlight")


}





getMovieBtn.addEventListener("click",renderMovie);

 function renderMovie(){
  const imgObject=getSingleMovie()
  console.log(imgObject);
  movieModalInner.innerHTML=`<p>${imgObject.title}</p>`
  console.log()
  movieModalInner.innerHTML=`<img class="movie-poster" src="${imgObject.poster} "/>
  <h3 class="movie-title">${imgObject.title}</h3>
  <div class="movie-details"> 
  <p>Year : ${imgObject.year}</p>
  <p>Rating : ${imgObject.rating}</p>
  </div>
  <p class="movie-genre">${imgObject.genre}</p>`
 
  
  movieModal.style.display="flex"
   console.log(movieModalInner);
  
 }
 function getSingleMovie(){
  const movArray=getMatchingMoviesArray()
  if(movArray.length===1){
    return movArray[0]
  }else{
    const randomNumber=Math.floor(Math.random()*movArray.length)
    return movArray[randomNumber]
  }
  

 }






let selectedMovies=[]
function getMatchingMoviesArray(){
  if(document.querySelector(`input[type="radio"]:checked`)){
    const isclassic=classicsOnlyOption.checked
    console.log(isclassic)
    // console.log(document.querySelector(`input[type="radio"]:checked`).value)
    
    const selectedMovies=document.querySelector(`input[type="radio"]:checked`).value
    console.log(selectedMovies)
    const matchingMoviesArray=moviesData.filter(function(movie){
      if(isclassic){
        return movie.moodTags.includes(selectedMovies)&& movie.isClassic=== true;
      }
      else{
        return movie.moodTags.includes(selectedMovies)
      }
      
    })
    // console.log( MatchingCatsArray)
    return matchingMoviesArray
  }
}