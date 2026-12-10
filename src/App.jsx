import { HashRouter } from "react-router";

import { loadFromLocalStorage } from './store/index';

import Router from "./Router"

function App() {
  loadFromLocalStorage();
  return (
    <HashRouter>
      <Router />
    </HashRouter>
  )
}

export default App