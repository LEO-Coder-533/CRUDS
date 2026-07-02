let NameInput = document.getElementById("PName");
let PriceInput = document.getElementById("PPrice");
let TaxInput = document.getElementById("PTAX");
let AdsInput = document.getElementById("PAds");
let DiscountInput = document.getElementById("PDiscount");
let TotalShower = document.getElementById("total");
let CountInput = document.getElementById("count");
let CategoryInput = document.getElementById("category");
let Cbtn = document.getElementById("Cbtn");
let CbtnM = "Create";

function getTotal() {
  let TaxV = +TaxInput.value / 100;
  let AdsV = +AdsInput.value / 100;
  let DiscV = +DiscountInput.value / 100;
  let PT = TaxV * +PriceInput.value;
  let PA = AdsV * +PriceInput.value;
  let PD = DiscV * (+PriceInput.value + PA + PT);
  let Total = PT + PA - PD + +PriceInput.value;
  if (PriceInput.value !== "") {
    TotalShower.innerHTML = `Total : ${Total}`;
    TotalShower.style.backgroundColor = "#00ff00c2";
  } else {
    TotalShower.innerHTML = `Total : 000`;
    TotalShower.style.backgroundColor = "#ff0000c2";
  }
  if(Total <= 0){
    TotalShower.innerHTML = `Total : 000`;
    TotalShower.style.backgroundColor = "#ff0000c2";
  }
}

let ProD;
if (localStorage.Product != null) {
  ProD = JSON.parse(localStorage.Product);
} else {
  ProD = [];
}
Cbtn.onclick = function () {
  if (cleareddata() === false) {
    // 1. بنغير نص الزرار الأول عشان يلحق المستخدم يشوفه
    Cbtn.innerHTML = `هذا خطأ , يرجى ادخال بيانات مطابقه للمواصفات`;

    // 2. بنعمل المؤقت بطريقة صحيحة عشان يرجع اسم الزرار بعد 3 ثواني
    setTimeout(() => {
      Cbtn.innerHTML = "Create";
    }, 3000);

    // 3. أخر حاجة بنشد فرامل اليد ونخرج
    return;
  }

  let TaxV = +TaxInput.value / 100;
  let AdsV = +AdsInput.value / 100;
  let DiscV = +DiscountInput.value / 100;
  let PT = TaxV * +PriceInput.value;
  let PA = AdsV * +PriceInput.value;
  let PD = DiscV * (+PriceInput.value + PA + PT);
  let Total = PT + PA - PD + +PriceInput.value;

  let newPro = {
    Name: NameInput.value,
    Price: PriceInput.value,
    Tax: PT,
    Ads: PA,
    Discount: PD,
    Total: Total,
    count: CountInput.value,
    category: CategoryInput.value,
  };
  if (CbtnM === "Create") {
    if (newPro.count > 1) {
      for (let i = 0; i < newPro.count; i++) {
        ProD.push(newPro);
      }
    } else {
      ProD.push(newPro);
    }
  } else {
    ProD[ie] = newPro;
    CbtnM = "create";
    CountInput.style.display = "block";
  }

  localStorage.setItem("Product", JSON.stringify(ProD));
  cleardata();
  showData();
  checkcleareddata();
};

function cleardata() {
  NameInput.value = "";
  PriceInput.value = "";
  TaxInput.value = "";
  AdsInput.value = "";
  DiscountInput.value = "";
  TotalShower.innerHTML = "Total : 000";
  CountInput.value = "";
  CategoryInput.value = "";
  TotalShower.style.backgroundColor = "#ff0000c2";
}

function showData() {
  getTotal();
  let table = "";
  for (let i = 0; i < ProD.length; i++) {
    table += `
    <tr>
        <td>${i + 1}</td>
        <td>${ProD[i].Name}</td>
        <td>${ProD[i].Price}</td>
        <td>${ProD[i].Tax}</td>
        <td>${ProD[i].Ads}</td>
        <td>${ProD[i].Discount}</td>
        <td>${ProD[i].Total}</td>
        <td>${ProD[i].category}</td>
        <td><button onclick = "updatedata(${i})" id="update">update</button></td>
        <td><button onclick = "deletedata(${i})" id="delete">delete</button></td>
    </tr>`;
  }
  document.getElementById("tbody").innerHTML = table;
}
showData();

function deletedata(i) {
  ProD.splice(i, 1);
  localStorage.Product = JSON.stringify(ProD);
  showData();
  checkcleareddata();
}

function cleareddata() {
  if (
    NameInput.value == "" ||
    PriceInput.value == "" ||
    category.value == "" ||
    TaxInput.value > 100 ||
    TaxInput.value < 0 ||
    AdsInput.value > 100 ||
    AdsInput.value < 0 ||
    DiscountInput.value > 100 ||
    DiscountInput.value < 0 ||
    CountInput.value > 100
  ) {
    return false;
  }
  return true;
}

let DelBtn = document.getElementById("DelBtn");
function checkcleareddata() {
  if (ProD.length > 0) {
    DelBtn.classList.remove("hide");
    DelBtn.innerHTML = `Delete all products (${ProD.length})`;
  } else {
    DelBtn.classList.add("hide");
  }
}
checkcleareddata();
DelBtn.onclick = function () {
  ProD = [];
  localStorage.Product = JSON.stringify(ProD);
  showData();
  DelBtn.classList.add("hide");
};
function updatedata(i) {
  NameInput.value = ProD[i].Name;
  PriceInput.value = ProD[i].Price;
  TaxInput.value = (ProD[i].Tax / ProD[i].Price) * 100;
  AdsInput.value = (ProD[i].Ads / ProD[i].Price) * 100;
  let AP = +ProD[i].Price + +ProD[i].Tax + +ProD[i].Ads;
  DiscountInput.value = (ProD[i].Discount * 100) / AP;
  getTotal();
  CategoryInput.value = ProD[i].category;
  CountInput.style.display = "none";
  Cbtn.innerHTML = "Update";
  CbtnM = "Update";
  ie = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}

let searchM = "Title";
let searchInp = document.getElementById("searchInp");
function getsearchM(id) {
  if (id === "SearchTitle") {
    searchM = "Name";
  } else {
    searchM = "Category";
  }
  searchInp.placeholder = `Search By ${searchM}`;
  searchInp.focus();
  searchInp.value = "";
  showData();
}
function SearchData(value) {
  let table = "";
  if (searchM === "Name") {
    for(let i = 0 ; i < ProD.length ; i++){
    if (ProD[i].Name.toLowerCase().includes(value.toLowerCase()))
      table += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${ProD[i].Name}</td>
                    <td>${ProD[i].Price}</td>
                    <td>${ProD[i].Tax}</td>
                    <td>${ProD[i].Ads}</td>
                    <td>${ProD[i].Discount}</td>
                    <td>${ProD[i].Total}</td>
                    <td>${ProD[i].category}</td>
                    <td><button onclick = "updatedata(${i})" id="update">update</button></td>
                    <td><button onclick = "deletedata(${i})" id="delete">delete</button></td>
                </tr>`;
  }} else {
    for (let i = 0; i < ProD.length; i++) {
      if (ProD[i].category.toLowerCase().includes(value.toLowerCase()))
        table += `
    <tr>
        <td>${i + 1}</td>
        <td>${ProD[i].Name}</td>
        <td>${ProD[i].Price}</td>
        <td>${ProD[i].Tax}</td>
        <td>${ProD[i].Ads}</td>
        <td>${ProD[i].Discount}</td>
        <td>${ProD[i].Total}</td>
        <td>${ProD[i].category}</td>
        <td><button onclick = "updatedata(${i})" id="update">update</button></td>
        <td><button onclick = "deletedata(${i})" id="delete">delete</button></td>
    </tr>`;
    }
  }
  document.getElementById("tbody").innerHTML = table;
}



//Total F ^^
//save localstorage
//create product F
//clear Inputs data F
//read
//count
//delete
//search
//clear all
