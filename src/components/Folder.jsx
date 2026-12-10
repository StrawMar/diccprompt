const Folder = (
    {
        folderName,
        amountOfPrompts,
        lastModified,
        onEdit,
        onDelete,
        onOpen
    }
)=>{
    return (
        <div className="folder">
            <button
                type="button"
                onClick={onOpen}
                className="font-bold cursor-pointer"
            >
                {folderName}
            </button>

            <div>{amountOfPrompts}</div>
            <div>{lastModified}</div>

            <div className="flex gap-2 mt-3">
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
    );
}

export default Folder;