const PRODUCTS_URL = "https://fakestoreapi.com/products";

async function getElectronicProducts(url){
    try{
        let response = await fetch(url)
        let data = await response.json();
        localStorage.setItem("data", JSON.stringify(data))
        console.log(data)
    }catch(error){
        console.log(error);
    }
}
const mainContainer = document.querySelector(".mainContainer");
getElectronicProducts(PRODUCTS_URL);

function displayProducts(){
        const savedData = JSON.parse(localStorage.getItem("data"));
        console.log(savedData)
        savedData.forEach((product) => {
        const {description, price, title, category, image, rating} = product;
        mainContainer.innerHTML += `
            <div class="product">
                <img src = "${image}" alt = "">
                <h3>${category}</h3>
                <h4>${title}</h4>
                <p> ${description}</p>
                <p> Rating: ${rating.rate}</p>
                <h4>Price: &dollar; ${price}</h4>
                <h4>Price: &#8358; ${price * 1350}</h4>
            </div>
        `
    }) 
    mainContainer.classList.add(".mainContainer")
}

displayProducts();