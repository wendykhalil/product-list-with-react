import React, { useState } from 'react'
import './card.css'
function Card() {
    const [products, setProducts] = useState([
        {
            id: 1,
            image: '/images/images.jpg',
            name: 'nike',
            price: 120,
            category: "sport",
            isHidden: false
        },
        {
            id: 2,
            image: '/images/nike-air-max-270.jpg',
            name: 'adidas',
            price: 340,
            category: "sport",
            isHidden: false
        },
        {
            id: 3,
            image: '/images/WMNS+AIR+JORDAN+1+LOW.avif',
            name: 'mcqueen',
            price: 89,
            category: "luxury",
            isHidden: false
        }
    ])
    // with set
   const categories = ["all", ...new Set(products.map(el => el.category))]
const [selected,setSelected]=useState("all")
const filterproducts= selected==="all" ? products : products.filter(el=>el.category===selected)

    return (
        <>
            <select name="" id="" value={selected}  onChange={(e)=>setSelected(e.target.value)} >
        {categories.map((el,index)=>(
            <option value={el} key={index} > {el} </option>
        ))}

            </select>
            <div className="products-grid">
{filterproducts.map((el) => (
                <div className="card" key={el.id}>
                    <div className="head">
                        <img src={el.image} alt={el.name} />
                    </div>
                    <div className="card-content">
                        <p className="card-name">{el.name}</p>
                        <p className="card-price">${el.price}</p>
                        <p className="card-category">{el.category}</p>
                    </div>
                </div>
            ))}
            </div>
        </>
    )
}

export default Card