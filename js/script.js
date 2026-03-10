const form = document.getElementById('add-form');
const allInput = document.querySelectorAll('.form-control');
const table = document.querySelector('#table tbody');
let object = {};
let list = JSON.parse(localStorage.getItem('productliste')) || [];
let editusere = JSON.parse(localStorage.getItem('editusere')) || {};

form?.addEventListener('submit', (e) => {
    e.preventDefault();
  
    if (editusere.id) {

        list = list.map(item => {
            if (item.id == editusere.id) {
                return { ...object, id: editusere.id };
            }
            return item;
        });

    } else {
        list.push({ ...object, id: Date.now() });
    }
    localStorage.setItem('productliste', JSON.stringify(list))
    location.href = './view-product.html';   
    console.log(list);
    form.reset();
    displayTableData();
    object = {};
})

allInput?.forEach((input) => {
    input.addEventListener('input', (e) => {
        const { name, value } = e.target
        object = { ...object, [name]: value }
    })
})

const displayTableData = () => {
    table.innerHTML = "";
    list?.forEach((object, index) => {
        let row = document.createElement('tr');
        row.innerHTML = `
        <td>${index + 1}</td>
        <td>${object.title}</td>
        <td>${object.price}</td>
        <td>
        <img src="${object.image}" alt="${object.title}">
        </td>
        <td>${object.category}</td>
        <td>
        <button class="btn btn-warning" onClick = "editProduct(${object.id})">Edit</button>
        <button class="btn btn-danger" onClick = "deleteProduct(${object.id})">Delete</button>
        </td>
        `

        table.appendChild(row)
    })
}

if (table) {
    displayTableData();
}
const deleteProduct = (id) => {
    list = list?.filter(object => object.id != id);
    localStorage.setItem('productliste', JSON.stringify(list));
    displayTableData();
}

const editProduct = (id) => {
    let data = list?.find(object => object.id == id);
    localStorage.setItem('editusere', JSON.stringify(data));
      location.href = './add-product.html';
}

allInput?.forEach((input) => {
    const { name } = input;
    input.value = editusere[name];
})