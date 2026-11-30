const PRODUCTS_URL = "https://dummyjson.com/products";

// setTimeout(() => {
//     console.log("Two seconds...");
// }, 2000)

// function getProducts(url){
//     fetch(url)
//     .then((response) => {
//         console.log(response);
//         response.json()
//     })
//     .then((data) => { 
//         console.log(data)
//         localStorage.setItem("data", data);
//     })
//     .catch((error) => {console.log(error)})
// }
// getProducts(PRODUCTS_URL);

// console.log("print.....");

// function getName() {
//     console.log("Abdulkadir");
// }
// getName();

async function getProducts(url){
    try{
        let response = await fetch(url)
        let data = await response.json();
        displayProducts(data.products);
        console.log(data);
    }catch(error){
        console.log(error);
    }
}
const mainContainer = document.querySelector(".mainContainer");
getProducts(PRODUCTS_URL);

function displayProducts(products){
    products.forEach((product) => {
        const {description, price, images} = product;

        mainContainer.innerHTML += `
            <div class="product">
                <img src = "${images[0]}" alt = "">
                <p> ${description}</p>
                <h4>Dollar: &dollar; ${price}</h4>
                <h4>Naira: &#8358;${price * 1350}</h4>
            </div>
        `
    }) 
    mainContainer.classList.add(".mainContainer")
}