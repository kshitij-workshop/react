import Product from "./product.jsx";

function ProductTab(){   
    let styles = {
        display : "flex",
        flexWrap : "wrap",
        justifyContent : "center",
        alignItems : "center"
    } 
    return (
        <div style = {styles}>
            <Product title = "Mouse" idx = {0}/>
            <Product title = "Keyboard" idx = {1}/>
            <Product title = "Laptop" idx = {2}/>
            <Product title = "Mobile" idx={3}/>
        </div>
    )
}

export default ProductTab