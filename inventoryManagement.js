// Write your code here
const products = ["Laptop", "Phone", "Headphone", "Monitor"];

function logFirstProduct(){
  console.log(products[0]);
}

function updateProductName(index, newName){
  products[index] = newName;

}




// Export the necessary parts for testing
module.exports = {
  logFirstProduct: typeof logFirstProduct !== 'undefined' ? logFirstProduct : undefined,
  addProduct: typeof addProduct !== 'undefined' ? addProduct : undefined,
  updateProductName: typeof updateProductName !== 'undefined' ? updateProductName : undefined,
  removeLastProduct: typeof removeLastProduct !== 'undefined' ? removeLastProduct : undefined,
  products
};
