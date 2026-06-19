import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css';
import HomeView from "./views/HomeView";
import SubPage_1 from "./views/Subpage1";
import SubPage_2 from "./views/Subpage2";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element = {<HomeView />} />
        <Route path="/subpage1" element = {<SubPage_1 />} />
        <Route path="/subpage2" element = {<SubPage_2 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
