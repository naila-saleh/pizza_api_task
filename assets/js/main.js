const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://forkify-api.herokuapp.com/api/search?q=pizza');
xhr.send();
xhr.onreadystatechange = function(){
    if(xhr.readyState === 4){
        const data = JSON.parse(xhr.response).recipes;
        const result = data.map((recipe) => {
            return `
                <div class="col-md-4 my-2">
                    <div class="card p-3">
                        <h3>${recipe.title}</h3>
                        <img src="${recipe.image_url}" height="500"/>
                    </div>
                </div>
            `;
        }).join('');
        document.querySelector('.posts .row').innerHTML = result;
    }
}
