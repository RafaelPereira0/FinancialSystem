type Props = {
    tdForm? : string
}

const FormHeader = ({tdForm} : Props) => {
    return(
        <div className="w-1/5 text-center">
            
            <div className="px-2 py-1 bg-gray-100 text-gray-700 font-semibold text-sm uppercase tracking-wider">
                {tdForm}
            </div>
            
        </div>
    )
}

export default FormHeader