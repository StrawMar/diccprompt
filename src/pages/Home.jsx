import { useState } from "react";
import ContentHeader from "../components/ContentHeader";
import PromptsFolder from "../components/Prompts/PormptsFolder";
import FrequentlyFetchPrompts from "../components/Prompts/FrequentlyFetchPrompts";

const Home = ()=>{

    const [version, setVersion] = useState(0);

    const refresh = ()=>{
        setVersion(prev => prev + 1);
    }

    return(
        <>
            <ContentHeader title="Home Page" />

            <PromptsFolder onChange={refresh} />

            <FrequentlyFetchPrompts key={version} />
        </>
    )
}

export default Home;