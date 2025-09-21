import Product from "./product";

function ProductTab(){
    // let options = [<li>"Cello"</li>, <li>"pentonic"</li>, <li>"link"</li>]
    let options = ["cello", "classmate", "pentonic"]
    return (
        <div>
            <Product name = "Copy" price = {70} brand = {options}/>
            <Product name = "pen" price = {20}/>
            <Product name = "Book" price = {898}/>
        </div>
    )
}

export default ProductTab