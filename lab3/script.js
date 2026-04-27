let cars = [
{name:"Audi A3", years:"2023", fuel:"petrol", price:23500, image:"images/audi-a3.jpg"},
{name:"Audi A4", years:"2021", fuel:"diesel", price:27900, image:"images/audi-a4.jpg"},
{name:"Audi A6", years:"2020", fuel:"petrol", price:34000, image:"images/audi-a6.jpg"},
{name:"Audi Q5", years:"2023", fuel:"hybrid", price:45000, image:"images/audi-q5.jpg"},
{name:"Audi Q7", years:"2019", fuel:"diesel", price:38500, image:"images/audi-q7.jpg"}
];

let visibleCount = 3;
let cart = [];

function displaydata(){
    let container = document.getElementById("cars");
    container.innerHTML = "";

    let search = document.getElementById("search").value.toLowerCase();
    let fuel = document.getElementById("filter-fuel").value;
    let sort = document.getElementById("sorting").value;

    let filtered = cars.filter(c =>
        c.name.toLowerCase().includes(search)
    );

    if(fuel !== "all"){
        filtered = filtered.filter(c => c.fuel === fuel);
    }

    if(sort === "asc") filtered.sort((a,b)=>a.price-b.price);
    if(sort === "desc") filtered.sort((a,b)=>b.price-a.price);

    filtered.slice(0, visibleCount).forEach(c => {
        let el = document.createElement("div");
        el.className = "car";

        el.innerHTML = `
            <h3>${c.name}</h3>
            <img src="${c.image}">
            <p>${c.price}$</p>
            <button onclick="addToCart('${c.name}',${c.price})">В кошик</button>
        `;

        container.appendChild(el);
    });
}

function addToCart(name, price){
    let found = cart.find(i=>i.name===name);
    if(found) found.qty++;
    else cart.push({name, price, qty:1});
    updateCart();
}

function updateCart(){
    let cartBox = document.getElementById("cartBox");
    cartBox.innerHTML = "<h4>Кошик:</h4>";

    let total = 0;

    cart.forEach((item, index) => {
        let div = document.createElement("div");

        total += item.price * item.qty;

        let name = document.createElement("p");
        name.innerText = item.name;

        let qty = document.createElement("p");
        qty.innerText = "К-сть: " + item.qty;

        let price = document.createElement("p");
        price.innerText = item.price + " $";

        let plus = document.createElement("button");
        plus.innerText = "+";
        plus.onclick = () => changeQty(index, 1);

        let minus = document.createElement("button");
        minus.innerText = "-";
        minus.onclick = () => changeQty(index, -1);

        let remove = document.createElement("button");
        remove.innerText = "❌";
        remove.onclick = () => removeItem(index);

        div.appendChild(name);
        div.appendChild(qty);
        div.appendChild(price);
        div.appendChild(plus);
        div.appendChild(minus);
        div.appendChild(remove);

        cartBox.appendChild(div);
    });

    let totalEl = document.createElement("h4");
    totalEl.innerText = "Сума: " + total + " $";
    cartBox.appendChild(totalEl);

    renderChart(document.getElementById("chartType").value);
}

document.getElementById("load-more").onclick = ()=>{
    visibleCount += 3;
    displaydata();
};

displaydata();

let news = [
{title:"Новина 1", text:"Текст 1", date:"2025-01-01"},
{title:"Новина 2", text:"Текст 2", date:"2025-01-02"},
{title:"Новина 3", text:"Текст 3", date:"2025-01-03"}
];

function displayNews(){
    let list = document.getElementById("newsList");
    list.innerHTML = "";

    news.forEach(n=>{
        let div = document.createElement("div");
        div.className = "news-item";

        div.innerHTML = `<b>${n.title}</b><br>${n.date}`;

        div.onclick = ()=>{
            document.getElementById("newsContent").innerHTML =
                `<h2>${n.title}</h2><p>${n.text}</p>`;
        };

        list.appendChild(div);
    });
}

displayNews();

let upBtn = document.getElementById("scrollTop");

window.onscroll = ()=>{
    upBtn.style.display = window.scrollY > 300 ? "block" : "none";
};

upBtn.onclick = ()=>{
    window.scrollTo({top:0,behavior:"smooth"});
};

let popup = document.getElementById("subscribe");
let acceptBtn = document.getElementById("accept");
let declineBtn = document.getElementById("decline");

setTimeout(() => {
    popup.style.display = "block";
}, 3000);

acceptBtn.onclick = () => {
    popup.innerHTML = "<p>Дякуємо за підписку!</p>";
    
    setTimeout(() => {
        popup.style.display = "none";
    }, 1500);
};

declineBtn.onclick = () => {
    popup.style.display = "none";
};

let chart;

function renderChart(type){
    let ctx = document.getElementById("chart");

    if(chart) chart.destroy();

    chart = new Chart(ctx,{
        type:type,
        data:{
            labels:cart.map(i=>i.name),
            datasets:[{data:cart.map(i=>i.qty)}]
        }
    });
}

document.getElementById("chartType").onchange = e=>{
    renderChart(e.target.value);
};

function changeQty(index, delta){
    cart[index].qty += delta;

    if(cart[index].qty <= 0){
        cart.splice(index, 1);
    }

    updateCart();
}

function renderChart(type){
    let ctx = document.getElementById("chart");

    if(chart) chart.destroy();

    chart = new Chart(ctx,{
        type:type,
        data:{
            labels:cart.map(i=>i.name),
            datasets:[{
                data:cart.map(i=>i.qty)
            }]
        }
    });
}

function removeItem(index){
    cart.splice(index, 1);
    updateCart();
}