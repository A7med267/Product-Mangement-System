// 1- get total
// 2- create product
// 3- save localstorage
// 4- clear inputs
// 5- read
// 6- count
// 7- delete
// 8- update
// 9- search
// 10- clean data


let title = document.getElementById('title'),
    price = document.getElementById('price'),
    taxes = document.getElementById('taxes'),
    ads = document.getElementById('ads'),
    discount = document.getElementById('discount'),
    total = document.getElementById('total'),
    count = document.getElementById('count'),
    category = document.getElementById('category'),
    create = document.querySelector('.btn.btn-primary.btn-large'),
    lableCount = document.querySelector(".lableCount")

    let mood = 'create' ;
    let tmp ;
     
// 1- get total
function getTotal() {
    if(price.value !== '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;        // بتحط علامة +  قيل variable عشان تحول القيمه لرقم لانها بتكون string 
        total.innerHTML = result + " ج.م  ";        
    }else{
        total.innerHTML='0 ج.م';

    }
}

// 2- create product
let dataPro ;
if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product)
}else{
 dataPro = [] ;
}

create.onclick = () => {
    let newPro = {
        title : title.value,
        price : price.value,
        discount : discount.value,
        taxes : taxes.value,
        ads : ads.value,
        total : total.innerHTML,
        count : count.value,
        category : category.value,
    }

// count
if (title.value.trim() != "" && price.value != "" && category.value != "" && dataPro.count <100) {
  if (mood === "create") {
    if (newPro.count > 1) {
      for (let i = 0; i < newPro.count; i++) {
        dataPro.push(newPro);
      }
    } else {
      dataPro.push(newPro);
    }
  } else {
    dataPro[tmp] = newPro;
    mood = "create";
    create.innerHTML = "create";
    count.style.display = "block";
  }

}else{
      alert("enter value ( title,price,category) \n must count < 100 element   ")

}


    localStorage.setItem('product', JSON.stringify(dataPro)  )
    ClearData()
    showData();
}


// clear inputs
function ClearData(){
  title.value = " ";
  price.value = " ";
  discount.value = "";
  taxes.value = " ";
  ads.value = " ";
  total.innerHTML = " ";
  count.value = " ";
  category.value = " ";

}

// Read || Show Data
function showData(){
    getTotal()    
    let table = '';

    for(let i = 0 ; i < dataPro.length; i++){
        table +=`
        <tr>
            <td>${i+1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td class="total-cell">${dataPro[i].total}</td>
            <td><span class="category-badge">${dataPro[i].category}</span></td>
            <td>
                <button onclick="updateData(${i})" class="btn btn-update">Update</button>
            </td>
            <td>
                <button onclick ="deleteData(${i})" class="btn btn-delete">Delete</button>
            </td>
        </tr>
        `;
    }

    document.getElementById('tbody').innerHTML = table;
    document.getElementById("deletAll").innerHTML = `حذف الكل (${dataPro.length})`;

}
showData();


// Delete
function deleteData(i){

    dataPro.splice(i,1);
    localStorage.product = JSON.stringify(dataPro) ;
    showData();

}


// DeleteAll
function deleteAll(){
    localStorage.clear()
    dataPro.splice(0)
    showData()
}


// Update
function updateData(i){
    title.value =dataPro[i].title;
    price.value =dataPro[i].price;
    discount.value =dataPro[i].discount;
    taxes.value =dataPro[i].taxes;
    ads.value =dataPro[i].ads;
    category.value =dataPro[i].category;
    getTotal()
    count.style.display="none";
    lableCount.style.display="none";
    create.innerHTML="Update"
    mood = 'update';
    tmp = i ;   
    window.scroll({
        top : 0 ,
        behavior: 'smooth',
})    
}


//Search

let searchMood= 'title';
function getSearchMood (id){

    let search = document.getElementById('search');
    if (id == "Search_title"){
        searchMood = 'بالعنوان ....';
    }else{
      searchMood = 'بالنوع ...';
    }
            search.placeholder ='بجث '+ searchMood;
    search.focus()
    search.value = '';
    showData()
}


function searchData(value)
{
    let table ='';
     for(i = 0 ; i < dataPro.length; i++ ){
    if(searchMood == 'title')
    {
        if (dataPro[i].title.toLowerCase().includes(value.toLowerCase())){
            table +=`
            <tr>
                <td>${i}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td class="total-cell">${dataPro[i].total}</td>
                <td><span class="category-badge">${dataPro[i].category}</span></td>
                <td>
                    <button onclick="updateData(${i})" class="btn btn-update">Update</button>
                </td>
                <td>
                    <button onclick ="deleteData(${i})" class="btn btn-delete">Delete</button>
                </td>
            </tr>
            `;  
        }

    }else{
            if(dataPro[i].category.includes(value)){
            table +=`
            <tr>
                <td>${i}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td class="total-cell">${dataPro[i].total}</td>
                <td><span class="category-badge">${dataPro[i].category}</span></td>
                <td>
                    <button onclick="updateData(${i})" class="btn btn-update">Update</button>
                </td>
                <td>
                    <button onclick ="deleteData(${i})" class="btn btn-delete">Delete</button>
                </td>
            </tr>
            `;
                
            }
    }

    document.getElementById('tbody').innerHTML = table;

}
}




//Clean Data