
function saveToLocalStorage() {
    
    localStorage.setItem('wishlistItems', wishcontain.innerHTML);
    localStorage.setItem('wishlistCount', wishcount);

    
    localStorage.setItem('cartItems', cartcontain.innerHTML);
    localStorage.setItem('cartCount', cartcount);

    
    const orderDetails = {
        mrp: mrp2,
        discount: dis,
        totalAmount: totalAmountValue
    };
    localStorage.setItem('orderDetails', JSON.stringify(orderDetails));
}


function attachDeleteListeners() {
    
    wishcontain.querySelectorAll('.box').forEach(box => {
        let del = box.querySelector('.delete');
        if (del) {
            del.addEventListener('click', () => {
                wishcontain.removeChild(box);
                wishcount--;
                if (wishcount === 0) {
                    wishcontain.classList.add('hide');
                    wishempty.classList.remove('hide');
                }
                saveToLocalStorage();
            });
        }
    });

    
    cartcontain.querySelectorAll('.box').forEach(box => {
        let del = box.querySelector('.delete');
        if (del) {
            del.addEventListener('click', () => {
                
                let cost = box.querySelector('.rate h5');
                let mrp1 = box.querySelector('.rate p');

                if (cost && mrp1) {
                    let cost1 = parseInt(cost.innerText.replace("Rs.", "").trim());
                    let price = parseInt(mrp1.innerText.replace("Rs.", "").trim());

                    
                    dis -= (price - cost1);
                    mrp2 -= price;
                    totalAmountValue -= (cost1 + 20 - Math.ceil(price * 0.1));

                    
                    const orderprice = document.querySelector(".placeorder");
                    if (orderprice) {
                        const mrp = orderprice.querySelector('#mrp p');
                        const discount = orderprice.querySelector("#discount p");
                        const coupon = orderprice.querySelector('#coupon p');
                        const totalAmount = orderprice.querySelector('#totalamount p');

                        if (mrp) mrp.innerText = mrp2;
                        if (discount) discount.innerText = dis;
                        if (coupon) coupon.innerText = Math.ceil(mrp2 * 0.1);
                        if (totalAmount) totalAmount.innerText = totalAmountValue;
                    }
                }

                cartcontain.removeChild(box);
                cartcount--;
                if (cartcount === 0) {
                    cartcontain.classList.add('hide');
                    empty.classList.remove('hide');
                    orders.classList.add('hide');
                }
                saveToLocalStorage();
            });
        }

        box.addEventListener("click", () => {
            let innerbox = box.querySelector("#innerbox");
            if (fullimage) {
                if (past) {
                    past.classList.add("hide"); 
                }
                let detailes = fullimage.querySelector(".detailes");
                let cost = detailes.querySelector(".cost");
                let cost1 = box.querySelector(".rate");
                imagediv.style.backgroundImage = window.getComputedStyle(innerbox).backgroundImage;
                detailes.querySelector("h2").innerText = box.querySelector("h5").innerText;
                detailes.querySelector("p").innerText = box.querySelector("p").innerText; 
                cost.innerHTML = cost1.innerHTML;
                fullimage.classList.remove("hide");
                past = fullimage;
            }
        });
    });
}


window.addEventListener('load', () => {
    const savedWishlist = localStorage.getItem('wishlistItems');
    const savedWishCount = localStorage.getItem('wishlistCount');
    if (savedWishlist && savedWishCount) {
        wishcontain.innerHTML = savedWishlist;
        wishcount = parseInt(savedWishCount);
        if (wishcount > 0) {
            wishempty.classList.add('hide');
            wishcontain.classList.remove('hide');
        }
    }

    const savedCart = localStorage.getItem('cartItems');
    const savedCartCount = localStorage.getItem('cartCount');
    const savedOrderDetails = localStorage.getItem('orderDetails');
    
    if (savedCart && savedCartCount) {
        cartcontain.innerHTML = savedCart;
        cartcount = parseInt(savedCartCount);
        if (cartcount > 0) {
            empty.classList.add('hide');
            cartcontain.classList.remove('hide');
            orders.classList.remove('hide');
        }
    }

    if (savedOrderDetails) {
        const orderDetails = JSON.parse(savedOrderDetails);
        mrp2 = orderDetails.mrp;
        dis = orderDetails.discount;
        totalAmountValue = orderDetails.totalAmount;

        
        const orderprice = document.querySelector(".placeorder");
        if (orderprice) {
            const mrp = orderprice.querySelector('#mrp p');
            const discount = orderprice.querySelector("#discount p");
            const coupon = orderprice.querySelector('#coupon p');
            const totalAmount = orderprice.querySelector('#totalamount p');

            if (mrp) mrp.innerText = mrp2;
            if (discount) discount.innerText = dis;
            if (coupon) coupon.innerText = Math.ceil(mrp2 * 0.1);
            if (totalAmount) totalAmount.innerText = totalAmountValue;
        }
    }

    attachDeleteListeners();
});

const all = document.querySelector("#ALL");
const All = document.querySelector(".All");

const men = document.querySelector("#MEN");
const Men = document.querySelector(".Men");

const women = document.querySelector("#WOMEN");
const Women = document.querySelector(".Women");


const electrical = document.querySelector("#ELECTRICAL");
const Electrical = document.querySelector(".Electrical");

const medican = document.querySelector("#MEDICAN");
const Medican = document.querySelector(".Medican");

const footware = document.querySelector("#FOOTWARE");
const Footware = document.querySelector(".Footware");

const user =document.querySelector("#user");
const User =document.querySelector(".sign");
const warnnig1 = document.querySelector(".user-warnnig");
const warnnig2 = document.querySelector(".password-warnnig");


const wishlist =document.querySelector("#wishlist");
const Login =document.querySelector(".loginn");
const Wishlist =document.querySelector(".wishlistitems");
const wishcontain =document.querySelector('.wishcontain');
const wishempty = document.querySelector('.wishempty');

const btn =document.querySelector(".btnn");

const button =document.querySelector("#button");
const wishbutton =document.querySelector("#wishbtn");

const cart = document.querySelector("#cart");
const Cart = document.querySelector(".Cart");
const empty =  document.querySelector(".empty");
const cartcontain =  document.querySelector(".cartcontain");
const orders = document.querySelector(".orders");

const cartbtn = document.querySelector("#cartbtn");

const boxs = document.querySelectorAll(".box");
const fullimage = document.querySelector(".fullimage");
const imagediv = document.querySelector(".imagediv");

const add = document.querySelector("#add");
const wish = document.querySelector("#wish");

const footer = document.querySelector(".footer");

const lnameInput = document.querySelector("#lname input");
const password = document.querySelector("#password input");



All.classList.remove('hide');
footer.classList.remove('hide');

let login = true;

let past = All;
let store =null;

let wishcount=0;
let cartcount=0 ;

let wishcart = null;

let addbox = null;


boxs.forEach((box) => {
    box.addEventListener("click", () => {
        let innerbox = box.querySelector("#innerbox");

        if (fullimage) {
            if (past) {
                past.classList.add("hide"); 
            }

            let detailes = fullimage.querySelector(".detailes");
            let cost = detailes.querySelector(".cost");
            let cost1 = box.querySelector(".rate");

            imagediv.style.backgroundImage = window.getComputedStyle(innerbox).backgroundImage;

            detailes.querySelector("h2").innerText = box.querySelector("h5").innerText;
            detailes.querySelector("p").innerText = box.querySelector("p").innerText; 
            
            cost.innerHTML = cost1.innerHTML;

           

            fullimage.classList.remove("hide");

          
            past = fullimage;
            addbox = box;

        }
    });
});


let delet = document.createElement("div"); 
delet.className = "delete";
delet.innerText="delete";

let wisharr = [];
let cartarr =[];

if (wish) {
    wish.addEventListener("click", () => { 
        let box1 = document.createElement("div"); 
        box1.className = "box d-flex justify-content-center align-content-center pl-2"; 
        box1.innerHTML = addbox.innerHTML;
        box1.appendChild(delet.cloneNode(true)); 
        wishcontain.appendChild(box1);
        wisharr.push(box1); 
        wishcount++;
        saveToLocalStorage();

        let del = box1.querySelector(".delete");
    if(del){
         del.addEventListener("click" , () => {
            wishcontain.removeChild(box1);
            box1=null;
            wishcount--;
            if(wishcount === 0){
                wishcontain.classList.add('hide');
                wishempty.classList.remove('hide');
            }
            saveToLocalStorage();
         });

    }
    if(box1!=null){
        box1.addEventListener("click" , () => {

            let innerbox = box1.querySelector("#innerbox");

            if (fullimage) {
                if (past) {
                    past.classList.add("hide"); 
                }
    
                let detailes = fullimage.querySelector(".detailes");
                let cost = detailes.querySelector(".cost");
                let cost1 = box1.querySelector(".rate");
    
                imagediv.style.backgroundImage = window.getComputedStyle(innerbox).backgroundImage;
    
                detailes.querySelector("h2").innerText = box1.querySelector("h5").innerText;
                detailes.querySelector("p").innerText = box1.querySelector("p").innerText; 
                
                cost.innerHTML = cost1.innerHTML;
                fullimage.classList.remove("hide");
                past=fullimage;
            }

        });
    }

    });
}

let totalAmountValue = 0;
let mrp2 = 0; 
let dis = 0;

if (add) {
    add.addEventListener("click", () => {
        let box1 = document.createElement("div"); 
        box1.className = "box d-flex justify-content-center align-text-center pl-2"; 
        box1.innerHTML = addbox.innerHTML; 
        box1.appendChild(delet.cloneNode(true));
        cartcontain.appendChild(box1);

        // Select cost and MRP elements inside addbox
        let cost = addbox.querySelector('.rate h5');
        let mrp1 = addbox.querySelector('.rate p');

        if (!cost || !mrp1) {
            console.error("Cost or MRP element not found in addbox.");
            return;
        }

        let cost1 = parseInt(cost.innerText.replace("Rs.", "").trim());
        let price = parseInt(mrp1.innerText.replace("Rs.", "").trim());

        console.log("Added Price:", price);
        console.log("Added Cost:", cost1);

        let orderprice = document.querySelector(".placeorder");
        let mrp = orderprice.querySelector('#mrp p');
        let discount  = orderprice.querySelector("#discount p");
        let coupon = orderprice.querySelector('#coupon p');
        let totalAmount = orderprice.querySelector('#totalamount p');

        // Updating prices
        dis += (price - cost1);
        mrp2 += price;
        totalAmountValue += (cost1 + 20 - Math.ceil(price * 0.1));

        // Updating UI
        mrp.innerText = mrp2;
        discount.innerText = dis;
        coupon.innerText = Math.ceil(mrp2 * 0.1);
        totalAmount.innerText = totalAmountValue;

        cartarr.push(box1);
        cartcount++;
        saveToLocalStorage();

        let del = box1.querySelector(".delete");
        if (del) {
            del.addEventListener("click", () => {
                cartcontain.removeChild(box1);
                
                if (cartcount > 0) {
                    cartcount--;
                }

                if (cartcount === 0) {
                    empty.classList.remove('hide');
                    cartcontain.classList.remove('hide');
                    orders.classList.add('hide');
                }

                // Get cost and price from box1 (not addbox)
                let cost = box1.querySelector('.rate h5');
                let mrp1 = box1.querySelector('.rate p');

                if (!cost || !mrp1) {
                    console.error("Cost or MRP element not found in box1.");
                    return;
                }

                let cost1 = parseInt(cost.innerText.replace("Rs.", "").trim());
                let price = parseInt(mrp1.innerText.replace("Rs.", "").trim());

                console.log("Removed Price:", price);
                console.log("Removed Cost:", cost1);

                // Update prices
                dis -= (price - cost1);
                mrp2 -= price;
                totalAmountValue -= (cost1 + 20 - Math.ceil(price * 0.1));

                // Update UI
                mrp.innerText = mrp2;
                discount.innerText = dis;
                coupon.innerText = Math.ceil(mrp2 * 0.1);
                totalAmount.innerText = totalAmountValue;

                // Remove reference
                box1 = null;
                saveToLocalStorage();
            });
        }

        if (box1 !== null) {
            box1.addEventListener("click", () => {
                let innerbox = box1.querySelector("#innerbox");

                if (fullimage) {
                    if (past) {
                        past.classList.add("hide"); 
                    }

                    let detailes = fullimage.querySelector(".detailes");
                    let cost = detailes.querySelector(".cost");
                    let cost1 = box1.querySelector(".rate");

                    imagediv.style.backgroundImage = window.getComputedStyle(innerbox).backgroundImage;

                    detailes.querySelector("h2").innerText = box1.querySelector("h5").innerText;
                    detailes.querySelector("p").innerText = box1.querySelector("p").innerText; 

                    cost.innerHTML = cost1.innerHTML;
                    fullimage.classList.remove("hide");
                    past = fullimage;
                }
            });
        }
    });
}





if(cart){
    cart.addEventListener("click"  , () => {
        
        switchCategory(Cart);

        if(cartcount === 0){
            empty.classList.remove('hide');
            cartcontain.classList.remove('hide');
            orders.classList.add('hide');
        }else{
            orders.classList.remove('hide');
            empty.classList.add('hide');
            cartcontain.classList.remove('hide');
        }


    });
}
if(wishbtn){
    wishbutton.addEventListener("click"  , () => {
        switchCategory(store);;
    });
}

if(cartbtn){
    cartbtn.addEventListener("click" , () => {
    if(login){
        switchCategory(store);
    } 
    else{
        switchCategory(User);
    }

});
}

if(button){
    button.addEventListener("click" , ()=>{

    if (!lnameInput.value.trim() && !password.value.trim()) {
        warnnig1.classList.remove('hide');
        warnnig2.classList.remove('hide');
    }else if (!password.value.trim()){
        warnnig2.classList.remove('hide');
    }else if(!lnameInput.value.trim()){
        warnnig1.classList.remove('hide');
    }
        
    else{
        warnnig1.classList.add('hide');
        warnnig2.classList.add('hide');
        lnameInput.value = '';
        password.value= '';
        login=true;
        switchCategory(store);
        console.log(login);
        }
    });
}
function switchCategory(newCategory) {

    if(past==null){
        newCategory.classList.remove("hide");
        store =  past ; 
        past = newCategory;
        }

    else{
        if(past===User || past === Login || past === Wishlist || past === Cart){
            footer.classList.add("hide");
            wishcart=past;
            past.classList.add("hide");
            past = newCategory; 
            past.classList.remove("hide");


        }
        else{

            footer.classList.remove("hide");
            store=past;
            past.classList.add("hide");
            newCategory.classList.remove("hide"); 
            past = newCategory;

            if(past==User || past == Login || past==Wishlist || past==Cart){
                footer.classList.add('hide');
                console.log('hai');
            }

        }
    }
}


if(btn){
    btn.addEventListener("click" , () => {
        
        switchCategory(User);

    });
}

if (all) {
    all.addEventListener('click', () => switchCategory(All));
}
if (men) {
    men.addEventListener('click', () => switchCategory(Men));
}
if (women) {
    women.addEventListener('click', () => switchCategory(Women));
}
if (electrical) {
    electrical.addEventListener('click', () => switchCategory(Electrical));
}
if (medican) {
    medican.addEventListener('click', () => switchCategory(Medican));
}
if (footware) {
    footware.addEventListener('click', () => switchCategory(Footware));
}
if(user){
    user.addEventListener('click',()=>{
        switchCategory(User);
    });
}
if (wishlist) {
    wishlist.addEventListener("click", () => {
        if (!login) {
            switchCategory(Login); 
        } else {
            if(wishcount === 0){
                wishcontain.classList.add('hide');
                wishempty.classList.remove('hide');
            }else{
                wishempty.classList.add('hide');
                wishcontain.classList.remove('hide');

            }
            switchCategory(Wishlist);
        }
    });
}