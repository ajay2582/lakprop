import { useState } from 'react'
import './App.css'
 
import Landing from "./components/Landing";
import Proposal from "./components/Proposal";

function App() {

  const [showProposal, setShowProposal] = useState(false);

  return (
    <>
      {
        showProposal
          ? <Proposal />
          : <Landing onContinue={() => setShowProposal(true)} />
      }
    </>
  );
}

export default App;