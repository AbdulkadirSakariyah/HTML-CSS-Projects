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
        console.log(data);
    }catch(error){
        console.log(error);
    }
}
getProducts(PRODUCTS_URL);
