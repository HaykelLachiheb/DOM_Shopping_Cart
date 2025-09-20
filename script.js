// ===== Header =====
let MyHeader = document.createElement('h1');
MyHeader.className = "MyHeader";
MyHeader.textContent = 'Product List';
document.body.appendChild(MyHeader);

MyHeader.style.width = "50%";
MyHeader.style.margin = "auto";
MyHeader.style.border = "2px solid red";
MyHeader.style.marginTop = "100px";
MyHeader.style.textAlign = "center";
MyHeader.style.fontSize = "45px";
MyHeader.style.fontFamily = "lobster";
MyHeader.style.borderTopLeftRadius = "30px";
MyHeader.style.borderBottomRightRadius = "30px";

// ===== Basket Button =====
let MyBasket = document.createElement('div');
MyBasket.className = 'MyBasket';
MyBasket.style.width = "15%";
MyBasket.style.height = "100px";
MyBasket.style.margin = "auto";
MyBasket.style.marginTop = "100px";

let MyBasketButton = document.createElement('button');
MyBasketButton.className = "MyBasketButton";
MyBasketButton.textContent = 'Show My Basket';

MyBasketButton.style.width = "100%";
MyBasketButton.style.height = "50px";
MyBasketButton.style.border = "1px solid red";
MyBasketButton.style.fontSize = "25px";
MyBasketButton.style.borderRadius = "15px";

MyBasket.appendChild(MyBasketButton);
document.body.appendChild(MyBasket);

// ===== Container =====
let Container = document.createElement('div');
Container.className = "MyContainer";
Container.style.width = "70%";
Container.style.margin = "auto";
Container.style.marginTop = "150px";
Container.style.display = "flex";
Container.style.flexWrap = "wrap";
document.body.appendChild(Container);

// ===== Products =====
for (let i = 1; i <= 5; i++) {
    let Product = document.createElement('div');
    Product.className = "Product" + i;
    Product.style.width = "22%";
    Product.style.height = "320px";
    Product.style.border = "1px solid red";
    Product.style.borderRadius = "10px";
    Product.style.margin = "10px";
    Product.style.boxShadow = "5px 10px 15px pink";
    Product.style.textAlign = "center";
    Product.style.fontSize = "20px";
    Product.style.paddingTop = "10px";

    // Product Name
    let ProductHeader = document.createElement('div');
    ProductHeader.textContent = "Product " + i;
    Product.appendChild(ProductHeader);

    // Counter Section
    let DivAddDelete = document.createElement('div');
    DivAddDelete.style.width = "70%";
    DivAddDelete.style.height = "50px";
    DivAddDelete.style.margin = "auto";
    DivAddDelete.style.marginTop = "20px";
    DivAddDelete.style.display = "flex";
    Product.appendChild(DivAddDelete);

    let AddProduct = document.createElement('span');
    AddProduct.textContent = "+";
    AddProduct.style.fontSize = "50px";
    AddProduct.style.width = "40%";
    AddProduct.style.border = "1px solid red";
    AddProduct.style.borderRadius = "10px";
    AddProduct.style.cursor = "pointer";

    let ProductCounter = document.createElement('span');
    ProductCounter.className = "ProductCounter";
    ProductCounter.style.width = "50px";
    ProductCounter.style.height = "40px";
    ProductCounter.style.border = "1px solid red";
    ProductCounter.style.marginLeft = "10px";
    ProductCounter.style.fontSize = "35px";
    ProductCounter.style.textAlign = "center";
    ProductCounter.textContent = 0;

    let DeleteProduct = document.createElement('span');
    DeleteProduct.textContent = "-";
    DeleteProduct.style.fontSize = "50px";
    DeleteProduct.style.width = "40%";
    DeleteProduct.style.border = "1px solid red";
    DeleteProduct.style.marginLeft = "10px";
    DeleteProduct.style.borderRadius = "10px";
    DeleteProduct.style.cursor = "pointer";

    DivAddDelete.appendChild(AddProduct);
    DivAddDelete.appendChild(ProductCounter);
    DivAddDelete.appendChild(DeleteProduct);

    // Heart
    let HeartLikeDiv = document.createElement('button');
    HeartLikeDiv.textContent = "♡";
    HeartLikeDiv.style.width = "50px";
    HeartLikeDiv.style.height = "50px";
    HeartLikeDiv.style.margin = "20px auto";
    HeartLikeDiv.style.fontSize = "40px";
    Product.appendChild(HeartLikeDiv);

    HeartLikeDiv.onclick = function () {
        HeartLikeDiv.style.backgroundColor = 
            HeartLikeDiv.style.backgroundColor === "red" ? "white" : "red";
    };

    // Price
    let PriceDiv = document.createElement('div');
    PriceDiv.className = "PriceDiv";
    PriceDiv.style.width = "90%";
    PriceDiv.style.height = "30px";
    PriceDiv.style.border = "1px solid red";
    PriceDiv.style.margin = "10px auto";
    PriceDiv.style.display = "flex";
    PriceDiv.style.justifyContent = "center";
    PriceDiv.style.alignItems = "center";
    Product.appendChild(PriceDiv);

    let Price = Math.floor(Math.random() * 100) + 1;
    let PriceLabel = document.createElement('span');
    PriceLabel.textContent = Price + "$";
    PriceDiv.appendChild(PriceLabel);

    // Total Price
    let TotalPriceText = document.createElement('div');
    TotalPriceText.textContent = "Total Price: 0$";
    Product.appendChild(TotalPriceText);

    // Counter logic
    let ProductNumber = 0;
    function updateTotal() {
        TotalPriceText.textContent = "Total Price: " + (ProductNumber * Price) + "$";
    }

    AddProduct.onclick = function () {
        ProductNumber++;
        ProductCounter.textContent = ProductNumber;
        updateTotal();
    };

    DeleteProduct.onclick = function () {
        if (ProductNumber > 0) ProductNumber--;
        ProductCounter.textContent = ProductNumber;
        updateTotal();
    };

    Container.appendChild(Product);
}

// ===== Show Basket =====
MyBasketButton.onclick = function () {
    // Supprimer panier précédent
    let oldBasket = document.querySelector(".BasketDetails");
    if (oldBasket) oldBasket.remove();

    let BasketDetails = document.createElement('div');
    BasketDetails.className = "BasketDetails";
    BasketDetails.style.width = "50%";
    BasketDetails.style.border = "2px solid red";
    BasketDetails.style.borderRadius = "20px";
    BasketDetails.style.margin = "auto";
    BasketDetails.style.padding = "20px";

    // Bouton fermer
    let CloseBasket = document.createElement('button');
    CloseBasket.textContent = "❎";
    CloseBasket.style.width = "45px";
    CloseBasket.style.height = "45px";
    CloseBasket.style.fontSize = "32px";
    CloseBasket.style.float = "right";
    BasketDetails.appendChild(CloseBasket);

    CloseBasket.onclick = function () {
        BasketDetails.remove();
        Container.style.display = "flex";
    };

    Container.style.display = "none";

    let grandTotal = 0;
    let basketProducts = [];

    for (let i = 1; i <= 5; i++) {
        let productDiv = document.querySelector(".Product" + i);
        let productName = productDiv.querySelector("div").textContent;
        let productPrice = parseInt(productDiv.querySelector(".PriceDiv span").textContent);
        let productCounter = productDiv.querySelector(".ProductCounter");
        let productCount = parseInt(productCounter.textContent);

        if (productCount > 0) {
            let productTotal = productPrice * productCount;
            grandTotal += productTotal;

            let BasketProduct = document.createElement('div');
            BasketProduct.style.border = "1px solid red";
            BasketProduct.style.marginTop = "10px";
            BasketProduct.style.padding = "10px";
            BasketProduct.style.position = "relative";

            BasketProduct.innerHTML = `
                <strong>${productName}</strong><br>
                Unit Price: ${productPrice}$<br>
                Quantity: ${productCount}<br>
                Total: ${productTotal}$
            `;

            // Bouton delete pour chaque produit
            let DeleteBtn = document.createElement('button');
            DeleteBtn.textContent = "Delete";
            DeleteBtn.style.position = "absolute";
            DeleteBtn.style.top = "10px";
            DeleteBtn.style.right = "10px";
            DeleteBtn.style.backgroundColor = "red";
            DeleteBtn.style.color = "white";
            DeleteBtn.style.border = "none";
            DeleteBtn.style.cursor = "pointer";
            DeleteBtn.style.padding = "5px 10px";
            DeleteBtn.style.borderRadius = "5px";

            DeleteBtn.onclick = function () {
                // Réinitialiser le compteur du produit principal
                productCounter.textContent = 0;
                productDiv.querySelector('div:last-child').textContent = "Total Price: 0$";
                // Supprimer du panier
                BasketProduct.remove();
                // Recalculer grand total
                let newGrandTotal = 0;
                basketProducts.forEach(p => {
                    if (p !== BasketProduct) {
                        let t = p.textContent.match(/Total: (\d+)\$/);
                        if (t) newGrandTotal += parseInt(t[1]);
                    }
                });
                GrandTotalDiv.textContent = "Grand Total: " + newGrandTotal + "$";
            };

            BasketProduct.appendChild(DeleteBtn);
            basketProducts.push(BasketProduct);
            BasketDetails.appendChild(BasketProduct);
        }
    }

    // Total général
    let GrandTotalDiv = document.createElement('div');
    GrandTotalDiv.style.marginTop = "20px";
    GrandTotalDiv.style.fontSize = "20px";
    GrandTotalDiv.style.fontWeight = "bold";
    GrandTotalDiv.textContent = "Grand Total: " + grandTotal + "$";
    BasketDetails.appendChild(GrandTotalDiv);

    document.body.appendChild(BasketDetails);
};
