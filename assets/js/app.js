const cl = console.log;

const movieForm = document.getElementById('movieForm');
const rowContainer = document.getElementById('rowContainer');
const movieModelBtn = document.getElementById('movieModelBtn');
const backDrop =document.getElementById('backDrop');
const movieModel = document.getElementById('movieModel');
const movieName = document.getElementById('movieName');
const movieImg = document.getElementById('movieImg');
const movieDes = document.getElementById('movieDes');
const movieRating = document.getElementById('movieRating');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');
const closeBtn = [...document.querySelectorAll(".closeBtn")];
const loader = document.getElementById('loader');


const onMovieModelEvent = () => {
    backDrop.classList.toggle("active");
    movieModel.classList.toggle("active");
    movieForm.reset();
    addBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
}

function loder(flag){
    if(flag){
        loader.classList.remove('d-none');
    }else{
        loader.classList.add('d-none');
    }
}

function snackBar(title,icon){
    Swal.fire({
        title,
        icon,
        timer:2000,
        confirmButtonColor: "#212529"
    })
}



function blogObjToArr(obj){
    let arr = [];
    for(const key in obj){
        obj[key].id = key
        arr.push(obj[key])
    }
    return arr
}


const badgeRating = (rating) => {
    if(rating > 7) {
        return "badge-success"
    }else if(rating > 5 && rating <= 7){
        return "badge-warning"
    }else{
        return "badge-danger"
    }
}



// Creating cards using existing data
function createCards (arr) {
    let result = arr.map(movie => {
        return `
                <div class="col-lg-3 col-md-3 col-sm-6 mb-4" id="${movie.id}">
                <div class="card movie-card text-white">
                    <div class="card-header">
                        <div class="row">
                            <div class="col-10">
                                <h2>${movie.title}</h2>
                            </div>
                            <div class="col-2">
                                <h4><span class="badge ${badgeRating(movie.rating)}">${movie.rating}</span></h4>
                            </div>
                        </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img src="${movie.path}" alt="${movie.title}" title="${movie.title}">
                            <figcaption>
                                <h5>${movie.title}</h5>
                                <p>
                                ${movie.content}
                                    </p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm nfx-sec-btn" onclick = "onEdit(this)">Edit</button>
                         <button class="btn btn-sm nfx-pri-btn" onclick="onRemove(this)">Remove</button>
                    </div>
                </div>
            </div>
        `
    }).join('');
    rowContainer.innerHTML = result;
}


let BASE_URL = "https://movie-modal-2-757eb-default-rtdb.firebaseio.com";

let MOVIE_URL = `${BASE_URL}/movies.json`;

function fetchAllMovie(){
    loder(true)
    fetch(MOVIE_URL, {
        method : "GET",
        body : null,
        headerd :{
            "Auth" : "Token from LS",
            "content-type" : "application/json"
        }

    })
    .then(res => res.json())
    .then(data =>{
        cl(data)
       let MovieArr = blogObjToArr(data).reverse()
        createCards(MovieArr)
    })
    .catch(err => snackBar(err, "error"))
    .finally(()=>{
        loder()
    })
}

fetchAllMovie()


// Adding New movie (onSubmit)
function onSubmit (eve) {
    eve.preventDefault();

    let movieObj = {
        title : movieName.value,
        content : movieDes.value,
        path :movieImg.value,
        rating : movieRating.value
    }
     
    fetch(MOVIE_URL,{
        method : "POST",
        body : JSON.stringify(movieObj),
        headers : {
            "auth": "Token for Ls",
            "Content-type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {
        cl(data);

        movieForm.reset();

        let divs = document.createElement('div');
        divs.className = "col-lg-3 col-md-3 col-sm-6 mb-4";
        divs.id = data.name;
        divs.innerHTML = `
                     <div class="card movie-card text-white">
                    <div class="card-header">
                        <div class="row">
                            <div class="col-10">
                                <h2>${movieObj.title}</h2>
                            </div>
                            <div class="col-2">
                                <h4><span class="badge ${badgeRating(movieObj.rating)}">${movieObj.rating}</span></h4>
                            </div>
                        </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img src="${movieObj.path}" alt="${movieObj.title}" title="${movieObj.title}">
                            <figcaption>
                                <h5>${movieObj.title}</h5>
                                <p>
                                ${movieObj.content}
                                    </p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm nfx-sec-btn" onclick = "onEdit(this)">Edit</button>
                         <button class="btn btn-sm nfx-pri-btn" onclick="onRemove(this)">Remove</button>
                    </div>
                </div>
        `
        rowContainer.prepend(divs);
        snackBar("Movie Added Successfully", "success")
        onMovieModelEvent();
    })
    .catch(err => snackBar(err,'error'))
    .finally(() => loder(false));
}




// Removing Movies from BE and UI
function onRemove (ele) {
    loder (true);

  Swal.fire({
  title: "Are you sure want to REMOVE this?",
  showCancelButton: true,
  confirmButtonColor: "#212529",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, REMOVE it!"
}).then((result) => {
  if (result.isConfirmed) {
     let REMOVE_ID = ele.closest('.col-md-3').id;

    let REMOVE_URL = `${BASE_URL}/movies/${REMOVE_ID}.json`;

    fetch(REMOVE_URL,{
        method : "DELETE",
        body : null,
        headers : {
            "auth": "Token for Ls",
            "Content-type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {
        cl(data);
        ele.closest('.col-md-3').remove();
        snackBar(`Moviecard with id ${REMOVE_ID} is removed successfully !!!`,'success');
    })
    .catch(err => snackBar(err,'error'))
    .finally(() => {
        loder(false)
    })
  }
  loder(false);
});
}


// Edit functionality
function onEdit (ele) {
    loder(true);
    let EDIT_ID = ele.closest('.col-md-3').id;
    cl(EDIT_ID);
    localStorage.setItem('EDIT_ID',EDIT_ID);
    onMovieModelEvent();
    let EDIT_URL = `${BASE_URL}/movies/${EDIT_ID}.json`;
    cl(EDIT_URL);
    fetch(EDIT_URL,{
        method : "GET",
        body : null,
        headers : {
            "auth": "Token for Ls",
            "Content-type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {
        cl(data);

        movieName.value = data.title;
        movieDes.value = data.content;
        movieImg.value = data.path;
        movieRating.value = data.rating;

        addBtn.classList.add('d-none');
        updateBtn.classList.remove('d-none');
    })
    .catch(err => snackBar(err, 'error'))
    .finally(() => {
        loder(false)
    })
}


// Update functionality
function onUpdate () {
    let UPDATED_ID = localStorage.getItem('EDIT_ID');

    let UPDATED_URL = `${BASE_URL}/movies/${UPDATED_ID}.json`;

    let UPDATED_OBJ = {
        title : movieName.value,
        content : movieDes.value,
        path : movieImg.value,
        rating : movieRating.value,
        id : UPDATED_ID
    }

    fetch(UPDATED_URL,{
        method : "PATCH",
        body : JSON.stringify(UPDATED_OBJ),
        headers : {
            "auth": "Token for Ls",
            "Content-type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {
        cl(data);

        let getId = document.getElementById(UPDATED_ID);
        getId.innerHTML = `<div class="card movie-card text-white">
                    <div class="card-header">
                        <div class="row">
                            <div class="col-10">
                                <h2>${UPDATED_OBJ.title}</h2>
                            </div>
                            <div class="col-2">
                                <h4><span class="badge ${badgeRating(UPDATED_OBJ.rating)}">${UPDATED_OBJ.rating}</span></h4>
                            </div>
                        </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img src="${UPDATED_OBJ.path}" alt="${UPDATED_OBJ.title}" title="${UPDATED_OBJ.title}">
                            <figcaption>
                                <h5>${UPDATED_OBJ.title}</h5>
                                <p>
                                ${UPDATED_OBJ.content}
                                    </p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm nfx-sec-btn" onclick = "onEdit(this)">Edit</button>
                         <button class="btn btn-sm nfx-pri-btn" onclick="onRemove(this)">Remove</button>
                    </div>
                </div>`

                onMovieModelEvent();
                addBtn.classList.remove('d-none');
                updateBtn.classList.add('d-none');
    })
    .catch(err => snackBar(err,'error'))
    .finally(()=> {
        loder(false);
    })
}


closeBtn.forEach(btn => {
    
    btn.addEventListener("click", onMovieModelEvent)
});
movieModelBtn.addEventListener('click',onMovieModelEvent);
updateBtn.addEventListener('click',onUpdate);
movieForm.addEventListener('submit',onSubmit);
