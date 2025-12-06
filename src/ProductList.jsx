import React from 'react'

const ProductList = () => {
    let product=[
        {id:1,name:"santhoor",price:20,category:"soap",brand:"santhoor"},
        {id:1,name:"tecnotip",price:10,category:"pen",brand:"techno"},
        {id:1,name:"medimix",price:30,category:"soap",brand:"medimix"},
        {id:1,name:"choco-chips",price:50,category:"chocalte",brand:"choco-chips"}
    ]
  return (
    <div>
      <ul>
        {product.map((pro)=>
        <li key={pro.id}>Name: {pro.name} <br></br>Price: {pro.price} <br></br>
       Category: {pro.category}<br></br>Brand: {pro.brand}
        </li>
        )}
      </ul>
    </div>
  )
}

export default ProductList
