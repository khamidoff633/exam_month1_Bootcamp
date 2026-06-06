// Bu script fileda moviesni JS codelari yoziladi 
// console.log(films)
// cloneNode docFragment

// Bajarildi✅
const elMoviTemp = document.querySelector(".js-movies-temp");
const elMovilist = document.querySelector(".js-movi-list");
const elForm = document.querySelector(".js-form");
const elInp = document.querySelector(".js-inp");


const handleRenderFilms = function(arr){
    elMovilist.innerHTML = '';
    const docFragment = document.createDocumentFragment();
    arr.forEach(function(film){
        const cloneMoviTemp = elMoviTemp.content.cloneNode(true);
        cloneMoviTemp.querySelector(".js-movi-overview").textContent = film.overview  + film.release_date
        cloneMoviTemp.querySelector(".js-movi-title").textContent = film.title
        cloneMoviTemp.querySelector(".js-movi-release_date").textContent = film.release_date
        cloneMoviTemp.querySelector(".js-movi-img").src = film.poster
        cloneMoviTemp.querySelector(".js-movi-genres").textContent = film.genres
        docFragment.append(cloneMoviTemp)
    })
    elMovilist.append(docFragment)
}

const handleSub = function(evt){
    evt.preventDefault();

    const searchVal = elInp.value.trim();
    if(!searchVal) return handleRenderFilms(films);

    const regex = new RegExp(searchVal, "gi");

    const searchFilms = films.filter(function(film){
        return film.title.match(regex);
    });

    handleRenderFilms(searchFilms);
}

elForm.addEventListener("submit", handleSub);
elInp.addEventListener("input", handleSub);

handleRenderFilms(films);


