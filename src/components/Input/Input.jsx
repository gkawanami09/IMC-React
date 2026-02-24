function Input({
    titulo,
    placeholder,
    value,
    onChange,

}){
    return(
        <div>
            <p>{titulo}</p>
            <input 
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
        </div>
    )
}

export default Input