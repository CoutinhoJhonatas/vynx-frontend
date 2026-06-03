import { BrowserRouter, Route, Routes } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Contas from "./pages/Contas"
import Cartoes from "./pages/Cartoes"
import Faturas from "./pages/Faturas"
import Transacoes from "./pages/Transacoes"
import Layout from "./components/Layout"
import "./index.css"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/contas" element={<Contas />} />
            <Route path="/cartoes" element={<Cartoes />} />
            <Route path="/faturas" element={<Faturas />} />
            <Route path="/transacoes" element={<Transacoes />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
