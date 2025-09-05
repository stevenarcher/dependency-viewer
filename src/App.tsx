import { type FunctionComponent, useState} from 'react'
import './App.css'
import {FileDrop} from "./components/FileDrop";
import {DependencyView} from "./components/DependencyView";
import {parseNpmLock} from "./utils/parseNpmLock.ts";

const App: FunctionComponent = ()=>  {

  const [rawFile, setRawFile] = useState<string>()

  const handleDrop = (file:string) => {
      setRawFile(file)
  }

  return (
    <>
      <h1>Dependency Viewer</h1>
      <div className="card">
        {rawFile ? <DependencyView graph={parseNpmLock(rawFile)}/> : <FileDrop onDrop={handleDrop} />}
      </div>
    </>
  )
}


export default App
