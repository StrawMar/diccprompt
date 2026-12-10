import { getFolders } from "../../store";

const FrequentlyFetchPrompts = ()=>{

    const prompts = getFolders()
        .flatMap(folder =>
            folder.prompts.map(item => ({
                ...item,
                folderName: folder.name,
                uses: item.queried.length
            }))
        )
        .filter(item => item.uses > 0)
        .sort((a, b) => b.uses - a.uses)
        .slice(0, 5);

    return(
        <section className="mt-6">

            <h2>Frequently Used Prompts</h2>

            {prompts.length === 0 && (
                <p className="text-gray-500 mt-3">
                    No frequently used prompts yet.
                </p>
            )}

            <div className="flex flex-col gap-3 mt-4">

                {prompts.map(item => (
                    <div
                        key={JSON.stringify([
                            item.folderName,
                            item.alias
                        ])}
                        className="border border-gray-300 rounded-lg p-4"
                    >
                        <h3 className="font-bold">
                            {item.alias}
                        </h3>

                        <p className="text-sm text-gray-500">
                            Folder: {item.folderName}
                        </p>

                        <p className="mt-2 whitespace-pre-wrap break-words">
                            {item.prompt}
                        </p>

                        <p className="text-sm text-indigo-600 mt-3">
                            Used {item.uses} times
                        </p>
                    </div>
                ))}

            </div>

        </section>
    )
}

export default FrequentlyFetchPrompts;