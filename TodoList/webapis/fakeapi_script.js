const PRODUCTS_URL = "https://fakestoreapi.com/products";

async function getElectronicProducts(url){
    try{
        let response = await fetch(url)
        let data = await response.json();
        localStorage.setItem("data", JSON.stringify(data))
        const savedData = JSON.parse(localStorage.getItem("data"));
        displayProducts(savedData );
        console.log(data)
    }catch(error){
        console.log(error);
    }
}
const mainContainer = document.querySelector(".mainContainer");
getElectronicProducts(PRODUCTS_URL);

function displayProducts(products){
     products.forEach((product) => {
        const {description, price, title, category, image, rating} = product;
        mainContainer.innerHTML += `
            <div class="product">
                <img src = "${image}" alt = "">
                <h3>${category}</h3>
                <h4>${title}</h4>
                <p> ${description}</p>
                <p> Rating: ${rating.rate}</p>
                <h4>Price: &dollar; ${price}</h4>
            </div>
        `
    }) 
    mainContainer.classList.add(".mainContainer")
}