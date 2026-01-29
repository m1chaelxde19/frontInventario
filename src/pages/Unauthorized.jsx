function Unauthorized (){
    return (
        <div className="w-full md:w-5/6 h-auto md:h-80 mx-auto flex items-center justify-center mt-4 px-4">
            <div className="bg-gray-50 w-full sm:w-3/4 h-64 md:h-80 shadow-lg flex items-center justify-center flex-col">
                <h1 className={"text-center text-red-500 font-semibold text-xl md:text-3xl"}>403</h1>
                <h2 className={"text-center text-blue-950 font-semibold text-xl md:text-2xl"}>No tienes autorización</h2>
            </div>
        </div>
    )
}

export default Unauthorized;