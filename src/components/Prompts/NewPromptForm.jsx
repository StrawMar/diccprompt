import { useState } from "react";
import { useNavigate } from "react-router";
import {
    getFolders,
    getPromptsFromFolder,
    savePromptToFolder,
    saveToLocalStorage
} from "../../store";

const NewPromptForm = ()=>{

    const navigate = useNavigate();
    const folders = getFolders();

    const [folder, setFolder] = useState("");
    const [alias, setAlias] = useState("");
    const [prompt, setPrompt] = useState("");

    const handleSubmit = (e)=>{
        e.preventDefault();

        if(!folder || !alias.trim() || !prompt.trim()){
            alert("Complete todos los campos.");
            return;
        }

        const duplicate = getPromptsFromFolder(folder).find(
            prt => prt.alias === alias.trim()
        );

        if(duplicate){
            alert("Ya existe un prompt con ese alias.");
            return;
        }

        if(savePromptToFolder(folder, alias, prompt)){
            saveToLocalStorage();
            navigate("/");
        }else{
            alert("No se pudo guardar el prompt.");
        }
    }

    return(
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 max-w-2xl"
        >
            <div className="flex flex-col gap-2">
                <label htmlFor="folder">Folder</label>

                <select
                    id="folder"
                    value={folder}
                    onChange={(e)=>setFolder(e.target.value)}
                    className="border border-gray-300 rounded p-3"
                    required
                >
                    <option value="">Select a folder</option>

                    {folders.map((fld)=>(
                        <option
                            key={fld.name}
                            value={fld.name}
                        >
                            {fld.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="alias">Alias</label>

                <input
                    id="alias"
                    type="text"
                    value={alias}
                    placeholder="Prompt alias"
                    onChange={(e)=>setAlias(e.target.value)}
                    className="border border-gray-300 rounded p-3"
                    required
                />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="prompt">Prompt</label>

                <textarea
                    id="prompt"
                    value={prompt}
                    placeholder="Write your prompt here..."
                    onChange={(e)=>setPrompt(e.target.value)}
                    className="border border-gray-300 rounded p-3"
                    rows={6}
                    required
                />
            </div>

            <button
                type="submit"
                className="bg-indigo-600 text-white rounded p-3"
                disabled={folders.length === 0}
            >
                Save Prompt
            </button>

            {folders.length === 0 && (
                <p className="text-red-600">
                    Create a folder first.
                </p>
            )}
        </form>
    )
}

export default NewPromptForm;