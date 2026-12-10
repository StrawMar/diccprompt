const PromptCard = (
    {
        alias,
        prompt,
        onCopy,
        onEdit,
        onDelete
    }
)=>{
    return(
        <div className="border border-gray-300 rounded-lg p-4 w-full">

            <h3 className="font-bold text-lg">
                {alias}
            </h3>

            <p className="mt-2 whitespace-pre-wrap break-words">
                {prompt}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">

                <button
                    type="button"
                    onClick={onCopy}
                    className="px-3 py-1 rounded bg-indigo-600 text-white"
                >
                    Copiar
                </button>

                <button
                    type="button"
                    onClick={onEdit}
                    className="px-3 py-1 rounded bg-indigo-100 text-indigo-700"
                >
                    Editar
                </button>

                <button
                    type="button"
                    onClick={onDelete}
                    className="px-3 py-1 rounded bg-red-100 text-red-700"
                >
                    Eliminar
                </button>

            </div>
        </div>
    )
}

export default PromptCard;