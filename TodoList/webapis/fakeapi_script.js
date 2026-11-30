const PRODUCTS_URL = "https://fakestoreapi.com/products/category/electronics";

async function getElectronicProducts(url){
    try{
        let response = await fetch(url)
        let data = await response.json();
        displayProducts(data);
        console.log(data)
    }catch(error){
        console.log(error);
    }
}
const mainContainer = document.querySelector(".mainContainer");
getElectronicProducts(PRODUCTS_URL);

function displayProducts(products){
     products.forEach((product) => {
        const {description, price, title, category} = product;
        mainContainer.innerHTML += `
            <div class="product">
                <h4>${category}</h4>
                <h4>${title}</h4>
                <p> ${description}</p>
                <h4>Price: &dollar; ${price}</h4>
            </div>
        `
    }) 
    mainContainer.classList.add(".mainContainer")
}