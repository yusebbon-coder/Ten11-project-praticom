//navbar
 const menu = document.getElementById("menu");
        const mobilmenu = document.getElementById("mobilmenu");
        menu.addEventListener("click", () => {
            mobilmenu.classList.toggle("hidden");
        });
//product cart
const products=[
    {
        id : 1,
        name : "Regular Sweatshirt",
        price : 5.99 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2025-08/21225061347/ZANDO120820256287-cr-450x672.jpg"

    },
    {
        id : 2,
        name : "Graphic Sweater",
        price : 7.99 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-02/5142602047/PTAK2254-cr-450x672.jpg"
    },
    {
        id : 3,
        name : "Mini Karo Skirt",
        price : 4.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2025-08/22225041452/ZD__0746-cr-450x672.jpg"
    },
    {
        id : 4,
        name : "Denim Cargo Jeans",
        price : 7.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2025-09/12225081721/ZD__2848-cr-450x672.jpg"
    },
    {
        id : 5,
        name : "Regular Dennim Shorts",
        price : 10.07 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/13226041348/STU_1524-cr-450x672.jpg"
    },
    {
        id : 6,
        name : "Regular Sweatshirt",
        price : 10.27 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-05/13226021362/H7_08234-cr-450x672.jpg"
    },
    {
        id : 7,
        name : "Floral Quilt",
        price : 31.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/1532510104/image_2026-05-25_12-50-27-cr-450x672.jpg"
    },
     {
        id : 8,
        name : "Printed Fitted Sheet",
        price : 13.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/11512512173/1.-cr-450x672.png"
    },

]
let html ="";
for (let i=0; i< products.length; i++){
    html+=`
     <div class="w-80 bg-white shadow-xl overflow-hidden flex-shrink-0 hover:shadow-2xl">
       <img src="${products[i].image}" art="" class="w-full h-74 object-cover">
        <div>
          <h1 class="mx-3 text-black font-bold text-2xl py-2">${products[i].name}</h1>
          <h2 class="mx-3 text-green-800 font-bold text-xl py-2">${products[i].price}</h2>
          <button class=" mt-4 w-86 py-2 bg-black text-white rounded">Add To Card</button>
        </div>
     </div>
    `;
}
document.getElementById("productList").innerHTML=html;

//
const products1=[
    {
        id : 9,
        name : "Graphic Off-Shoulder T-shirt",
        price : 14.50 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/22226022092/PTAK0331-cr-450x672.jpg"

    },
    {
        id : 10,
        name : "Off-Shoulder Top",
        price : 13.99 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/12226042757/PTAK3440-cr-450x672.jpg"
    },
    {
        id : 11,
        name : "Long Sleeves Polo Shirt",
        price : 19.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/11226051990/PTAK0549-cr-450x672.jpg"
    },
    {
        id : 12,
        name : "Crewneck Sweatshirt",
        price :    12.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-05/21226021891/PTAK0201-cr-450x672.jpg"
    },
    {
        id : 13,
        name : "Wide-Leg Jorts With Relaxed Fit",
        price : 16.07 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/22226022376/STU_0162-cr-450x672.jpg"
    },
    {
        id : 14,
        name : "Waffle Knit Zip Polo",
        price : 19.99 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/11226041804/PTAK0227-cr-450x672.jpg"
    },
    {
        id : 15,
        name : "",
        price : 31.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/1532510104/image_2026-05-25_12-50-27-cr-450x672.jpg"
    },
     {
        id : 16,
        name : "Ruffle Blouse",
        price : 15.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/22226022227/image_2026-06-13_08-39-22-cr-450x672.jpg"
    },
    
]
let html1 ="";
for (let i=0; i< products1.length; i++){
    html1+=`
     <div class="w-80 bg-white shadow-xl overflow-hidden flex-shrink-0 hover:shadow-2xl">
       <img src="${products1[i].image}" art="" class="w-full h-74 object-cover">
        <div>
          <h1 class="mx-3 text-black font-bold text-2xl py-2">${products[i].name}</h1>
          <h2 class="mx-3 text-green-800 font-bold text-xl py-2">${products[i].price}</h2>
          <button class=" mt-4 w-86 py-2 bg-black text-white rounded">Add To Card</button>
        </div>
     </div>
    `;
}
document.getElementById("newproductList").innerHTML=html1;
//row2
const products2=[
    {
        id : 17,
        name : "Regular Karo Shirt",
        price : 21.50 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-17/21226021779/PTAK6997-cr-450x672.jpg"

    },
    {
        id : 18,
        name : "Regular Sweatshirt",
        price : 15.80 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-05/21226021706/PTAK0084-cr-450x672.jpg"
    },
    {
        id : 19,
        name : "Wide A-Line Trousers",
        price : 21.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-17/21226021727/PTAK6954-cr-450x672.jpg"
    },
    {
        id : 20,
        name : "Cropped Tank Top",
        price : 12.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-05/22226022181/STU_1343-cr-450x672.jpg"
    },
    {
        id : 21,
        name : "Crop Zip-Hoodie",
        price : 23.07 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-17/22226022150/STU_1296-cr-450x672.jpg"
    },
    {
        id : 22,
        name : "Regular Short Sleeves Shirt",
        price : 18.99 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-04/21226021776/DSC001182-cr-450x672.jpg"
    },
    {
        id : 23,
        name : "Regular Short Sleeves Shirt",
        price : 12.98 + "$",
        image :"https://zandokh.com/image/cache/catalog/products/2026-06/1532510104/image_2026-05-25_12-50-27-cr-450x672.jpg"
    },
     {
        id : 24,
        name : "Cropped Tank Top",
        price : 13.98 + "$",
        image :"https://zandokh.com/image/catalog/products/2025-06/11225041030/ZANDO120620254760.jpg"
    },
    
]
let html3 ="";
for (let i=0; i< products2.length; i++){
    html3+=`
     <div class="w-80 bg-white shadow-xl overflow-hidden flex-shrink-0 hover:shadow-2xl">
       <img src="${products2[i].image}" art="" class="w-full h-74 object-cover">
        <div>
          <h1 class="mx-3 text-black font-bold text-2xl py-2">${products[i].name}</h1>
          <h2 class="mx-3 text-green-800 font-bold text-xl py-2">${products[i].price}</h2>
          <button class=" mt-4 w-86 py-2 bg-black text-white rounded">Add To Card</button>
        </div>
     </div>
    `;
}
document.getElementById("newwproductList").innerHTML=html3;
 //search
  function searchh() {
                document.getElementById("mobilmenu").classList.toggle("hidden");
            }
            function toggleSearch() {
                document.getElementById("search").classList.toggle("hidden");
            } 