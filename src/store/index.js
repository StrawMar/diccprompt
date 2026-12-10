let diccPrompts = {
    folders: [],
    lastSync: null
}

const folderTemplate = {
    name: "",
    created: null,
    updated: null,
    prompts: []
}

const promptTemplate = {
    alias: "",
    prompt: "",
    created: null,
    updated: null,
    queried: []
}

const LOCALSTORAGEKEY = "diccpromptsdata";

function saveToLocalStorage() {
    diccPrompts.lastSync = (new Date()).toISOString();
    window.localStorage.setItem(
        LOCALSTORAGEKEY,
        JSON.stringify(diccPrompts)
    );
}

function loadFromLocalStorage() {
    const tmp = window.localStorage.getItem(LOCALSTORAGEKEY);
    if (tmp) {
        diccPrompts = JSON.parse(tmp);
    }
}

function getFolders() {
    return [...diccPrompts.folders];
}

function createFolder(folder) {
    folder = folder.trim();

    if (!folder) return false;

    const tmpFolder = diccPrompts.folders.find(
        fld => fld.name === folder
    );

    if (!tmpFolder) {
        diccPrompts.folders.push({
            ...folderTemplate,
            name: folder,
            created: new Date().toISOString(),
            updated: new Date().toISOString(),
            prompts: []
        });

        return true;
    }

    return false;
}

function updateFolder(oldName, newName) {
    newName = newName.trim();

    if (!newName) return false;

    const folder = diccPrompts.folders.find(
        fld => fld.name === oldName
    );

    const duplicate = diccPrompts.folders.find(
        fld => fld.name === newName && fld !== folder
    );

    if (!folder || duplicate) return false;

    folder.name = newName;
    folder.updated = new Date().toISOString();

    return true;
}

function deleteFolder(folderName) {
    const index = diccPrompts.folders.findIndex(
        fld => fld.name === folderName
    );

    if (index === -1) return false;

    diccPrompts.folders.splice(index, 1);

    return true;
}

function savePromptToFolder(folder, alias, prompt) {
    alias = alias.trim();
    prompt = prompt.trim();

    if (!alias || !prompt) return false;

    const tmpFolder = diccPrompts.folders.find(
        fld => fld.name === folder
    );

    if (!tmpFolder) return false;

    const tmpPrompt = tmpFolder.prompts.find(
        prt => prt.alias === alias
    );

    const now = new Date().toISOString();

    if (tmpPrompt) {
        tmpPrompt.prompt = prompt;
        tmpPrompt.updated = now;
    } else {
        tmpFolder.prompts.push({
            ...promptTemplate,
            alias,
            prompt,
            created: now,
            updated: now,
            queried: []
        });
    }

    tmpFolder.updated = now;

    return true;
}

function updatePrompt(folder, oldAlias, newAlias, prompt) {
    newAlias = newAlias.trim();
    prompt = prompt.trim();

    if (!newAlias || !prompt) return false;

    const tmpFolder = diccPrompts.folders.find(
        fld => fld.name === folder
    );

    if (!tmpFolder) return false;

    const tmpPrompt = tmpFolder.prompts.find(
        prt => prt.alias === oldAlias
    );

    const duplicate = tmpFolder.prompts.find(
        prt => prt.alias === newAlias && prt !== tmpPrompt
    );

    if (!tmpPrompt || duplicate) return false;

    const now = new Date().toISOString();

    tmpPrompt.alias = newAlias;
    tmpPrompt.prompt = prompt;
    tmpPrompt.updated = now;
    tmpFolder.updated = now;

    return true;
}

function deletePrompt(folder, alias) {
    const tmpFolder = diccPrompts.folders.find(
        fld => fld.name === folder
    );

    if (!tmpFolder) return false;

    const index = tmpFolder.prompts.findIndex(
        prt => prt.alias === alias
    );

    if (index === -1) return false;

    tmpFolder.prompts.splice(index, 1);
    tmpFolder.updated = new Date().toISOString();

    return true;
}

function savePromptQuieried(folder, alias) {
    const tmpFolder = diccPrompts.folders.find(fld => fld.name === folder);
    if (tmpFolder) {
        const tmpPrompt = tmpFolder.prompts.find(prt => prt.alias === alias);
        if (tmpPrompt) {
            tmpPrompt.queried.push((new Date()).toISOString());
        }
    }
}

function getPromptsFromFolder(folder) {
    const filterFolder = diccPrompts.folders.find((fld) => fld.name === folder)
    if (filterFolder) {
        return filterFolder.prompts;
    }
    return [];
}

export {
    saveToLocalStorage,
    loadFromLocalStorage,
    getFolders,
    createFolder,
    updateFolder,
    deleteFolder,
    savePromptToFolder,
    updatePrompt,
    deletePrompt,
    savePromptQuieried,
    getPromptsFromFolder
}