const totalPrice = document.getElementById("total-price");
const productList = document.querySelectorAll(".card");

function UpdateTotalPrice(){
    let total = 0;
    productList.forEach((product) => {
        const quantityElem = product.querySelector(".quantity");
        const priceElem = product.querySelector(".item-price")
        total += parseInt(quantityElem.textContent) * parseInt(priceElem.textContent);
    })
    totalPrice.textContent = total;
}

function UpdateProductQuantity(product, change){
    const quantityElem = product.querySelector(".quantity");
    let newQuantity = parseInt(quantityElem.textContent) + change;
    if(newQuantity >= 0) quantityElem.textContent = newQuantity;
    UpdateTotalPrice();

}

function ResetProductQuantity(product){
    const quantityElem = product.querySelector(".quantity");
    quantityElem.textContent = 0;
    UpdateTotalPrice();

}

function handleLikeBtn(heart){
    if(heart.classList.contains("liked")){
        heart.classList.remove('liked');
    } else{
        heart.classList.add('liked');
    }
}

productList.forEach((product) => {
  const addProductBtn = product.querySelector(".fa-plus-circle");
  const minusProductBtn = product.querySelector(".fa-minus-circle");
  const removeProductBtn = product.querySelector(".fa-trash-alt");
  const likeProductBtn = product.querySelector(".fa-heart");

  addProductBtn.addEventListener("click", () => {
    console.log("Button clicked!");
    UpdateProductQuantity(product, 1);
  });

  minusProductBtn.addEventListener("click", () => {
    UpdateProductQuantity(product, -1);
  });

  removeProductBtn.addEventListener("click", () => {
    ResetProductQuantity(product);
  });

  likeProductBtn.addEventListener("click", () => {
    handleLikeBtn(likeProductBtn);
  });
});
