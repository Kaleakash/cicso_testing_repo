// fetch("https://dummyjson.com/products")
//   .then(response => response.json())
//   .then(data => console.log(data))
//   .catch(error => console.error(error));

//   console.log("Fetching products...")
//   console.log("End of script")

async function loadData(){
    try{
        const response = await fetch(
          "https://dummyjson.com/products"
        );
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}
loadData();