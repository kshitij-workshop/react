import Price from "./price.jsx"
import "./product.css"

function Product({title, idx}){
    let oldPrice = [10000, 11454, 17778, 98097]
    let newPrice = [8978, 10989, 15678, 90078]
    let description = [
        ["8000 DPI", "Best Mouse"], 
        ["Mechanical Keyboard", "Backlit"],
        ["Latest Macbook", "Discount 20%"],
        ["Flagship Killer", "Best Price"]
    ]
    return (
        <div class="product"> 
            <h2>{title}</h2>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>

            <Price oldPrice={oldPrice[idx]} newPrice = {newPrice[idx]}/>
        </div>
    )
}

export default Product