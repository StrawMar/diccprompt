import { useState } from 'react';
import Folder from "../Folder";
import PromptCard from "./PromptCard";

import {
    getFolders,
    createFolder,
    updateFolder,
    deleteFolder,
    getPromptsFromFolder,
    updatePrompt,
    deletePrompt,
    savePromptQuieried,
    saveToLocalStorage
} from '../../store';

const PromptsFolder = ({ onChange })=>{

    const [folders, setFolders] = useState(getFolders());
    const [folderName, setFolderName] = useState("");
    const [selectedFolder, setSelectedFolder] = useState(null);

    const refreshFolders = ()=>{
    saveToLocalStorage();
    setFolders(getFolders());
    onChange?.();
}

    // Crear carpeta
    const handleCreate = ()=>{
        if(folderName.trim() === "") return;

        if(createFolder(folderName)){
            refreshFolders();
            setFolderName("");
        }else{
            alert("Ya existe una carpeta con ese nombre.");
        }
    }

    // Editar carpeta
    const handleEdit = (oldName)=>{
        const newName = window.prompt(
            "Ingrese el nuevo nombre de la carpeta:",
            oldName
        );

        if(newName === null) return;

        if(updateFolder(oldName, newName)){
            if(selectedFolder === oldName){
                setSelectedFolder(newName.trim());
            }

            refreshFolders();
        }else{
            alert("El nombre está vacío o ya existe.");
        }
    }

    // Eliminar carpeta
    const handleDelete = (name)=>{
        const confirmed = window.confirm(
            `¿Desea eliminar la carpeta "${name}" y todos sus prompts?`
        );

        if(confirmed && deleteFolder(name)){
            if(selectedFolder === name){
                setSelectedFolder(null);
            }

            refreshFolders();
        }
    }

    // Abrir o cerrar carpeta
    const handleOpen = (name)=>{
        setSelectedFolder(
            selectedFolder === name ? null : name
        );
    }

    // Copiar prompt
    const handleCopy = async (folder, item)=>{
        try{
            await navigator.clipboard.writeText(item.prompt);

            savePromptQuieried(folder, item.alias);
            refreshFolders();

            alert("Prompt copiado correctamente.");
        }catch{
            alert("No se pudo copiar el prompt.");
        }
    }

    // Editar prompt
    const handleEditPrompt = (folder, item)=>{
        const newAlias = window.prompt(
            "Ingrese el nuevo alias:",
            item.alias
        );

        if(newAlias === null) return;

        const newPrompt = window.prompt(
            "Edite el contenido del prompt:",
            item.prompt
        );

        if(newPrompt === null) return;

        if(updatePrompt(folder, item.alias, newAlias, newPrompt)){
            refreshFolders();
        }else{
            alert("Los campos están vacíos o el alias ya existe.");
        }
    }

    // Eliminar prompt
    const handleDeletePrompt = (folder, alias)=>{
        const confirmed = window.confirm(
            `¿Desea eliminar el prompt "${alias}"?`
        );

        if(confirmed && deletePrompt(folder, alias)){
            refreshFolders();
        }
    }

    const prompts = selectedFolder
        ? getPromptsFromFolder(selectedFolder)
        : [];

    return(
        <>
            <h2>Prompts Folder</h2>

            <section className="folder-create">
                <input
                    type="text"
                    name="folderName"
                    value={folderName}
                    placeholder="Folder name"
                    aria-label="Folder name"
                    onChange={(e)=>setFolderName(e.target.value)}
                />

                <button
                    type="button"
                    aria-label="Create folder"
                    onClick={handleCreate}
                >
                    +
                </button>
            </section>

            <section className="flex flex-wrap gap-4">
                {folders.map((folder)=>(
                    <Folder
                        key={folder.name}
                        folderName={folder.name}
                        amountOfPrompts={folder.prompts.length}
                        lastModified={folder.updated}
                        onEdit={()=>handleEdit(folder.name)}
                        onDelete={()=>handleDelete(folder.name)}
                        onOpen={()=>handleOpen(folder.name)}
                    />
                ))}
            </section>

            {selectedFolder && (
                <section className="mt-6 mb-6">

                    <div className="flex justify-between items-center mb-4">
                        <h2>{selectedFolder}</h2>

                        <button
                            type="button"
                            onClick={()=>setSelectedFolder(null)}
                            className="text-indigo-600"
                        >
                            Cerrar
                        </button>
                    </div>

                    <div className="flex flex-col gap-4">

                        {prompts.length === 0 && (
                            <p>This folder has no prompts.</p>
                        )}

                        {prompts.map((item)=>(
                            <PromptCard
                                key={item.alias}
                                alias={item.alias}
                                prompt={item.prompt}
                                onCopy={()=>handleCopy(selectedFolder, item)}
                                onEdit={()=>handleEditPrompt(selectedFolder, item)}
                                onDelete={()=>handleDeletePrompt(selectedFolder, item.alias)}
                            />
                        ))}

                    </div>
                </section>
            )}
        </>
    )
}

export default PromptsFolder;