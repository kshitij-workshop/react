function handleFormSubmit(event){
    event.preventDefault()
    console.log('Form was submitted')
}

export default function Form(){
    return (
        <div>
            <form onSubmit={handleFormSubmit}>
                <input/>
                <button>submit</button>
            </form>
        </div>
    )
}