import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import CreateInvoice from './pages/CreateInvoice';

function App() {
  return (
    <Router>
     <Routes>
        <Route path="/" element={<CreateInvoice />} />
      </Routes>
    </Router>
  )
}

export default App
