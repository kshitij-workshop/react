function Product({name, price}){
        let styles = {backgroundColor : price > 500 ?"yellow" : null}

    return (
        <div style = {styles}> 
            <h1>{name}</h1>
            <h2>{price}</h2>
            <h3>{price > 200 && <li>Discount 5%</li>}</h3>
        </div>
    )
}

export default Product