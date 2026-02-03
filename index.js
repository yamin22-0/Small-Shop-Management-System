const form = document.getElementById('product-form')
const nameInput = document.getElementById('name')
const quantityInput = document.getElementById('quantity')
const priceInput = document.getElementById('price')
const productList = document.getElementById('product-list')

const API = 'http://localhost:3000/products'
let editId = null

async function loadProducts() {
  const res = await fetch(API)
  const products = await res.json()
  productList.innerHTML = ''

  if (products.length === 0) {
    productList.innerHTML = '<p class="text-gray-500 col-span-full">No products yet</p>'
    return
  }

  products.forEach(p => {
    const card = document.createElement('div')
    card.className = 'bg-white rounded-xl shadow p-4 flex flex-col gap-2'

    card.innerHTML = `
      <h3 class="font-bold truncate">${p.name}</h3>
      <p class="text-sm text-gray-600">Quantity: ${p.quantity}</p>
      <p class="text-sm text-gray-600">Price: $${p.price}</p>
      <div class="flex gap-2 mt-2">
        <button data-id="${p.id}" class="edit bg-primary text-white px-3 py-1 rounded text-sm w-full">Edit</button>
        <button data-id="${p.id}" class="delete bg-red-500 text-white px-3 py-1 rounded text-sm w-full">Delete</button>
      </div>
    `
    productList.appendChild(card)
  })
}

form.addEventListener('submit', async e => {
  e.preventDefault()
  const product = {
    name: nameInput.value,
    quantity: Number(quantityInput.value),
    price: Number(priceInput.value)
  }

  if (editId) {
    await fetch(`${API}/${editId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    })
    editId = null
  } else {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    })
  }

  form.reset()
  loadProducts()
})

productList.addEventListener('click', async e => {
  const id = e.target.dataset.id

  if (e.target.classList.contains('delete')) {
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    loadProducts()
  }

  if (e.target.classList.contains('edit')) {
    const res = await fetch(`${API}/${id}`)
    const p = await res.json()
    nameInput.value = p.name
    quantityInput.value = p.quantity
    priceInput.value = p.price
    editId = id
  }
})

loadProducts()
