function printHello(){
    console.log("Hello World!")
}

function printBye(){
    console.log("Bye!")
}

function buttonDblClick(){
    console.log("Button Double Clicked")
}

function mouseOver(){
    console.log("Mouse Hovered!")
}

export default function Button(){
    return (<div>
        <button  onClick={printHello}>Click me!</button>
        <p onClick={printBye}>This is a simple paragraph printing bye! to the console</p>
       <button onDoubleClick={buttonDblClick}>Double Click me!</button>
       <p onMouseOver={mouseOver}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestias quibusdam quod quia porro ex ab possimus accusantium, pariatur veritatis laborum architecto a saepe optio corrupti iste ipsam minima cumque impedit modi? Quasi repudiandae ex asperiores inventore, quisquam dicta delectus ducimus sint ad iure voluptates quibusdam et facere, temporibus repellat voluptas?</p>
        </div>)
}

