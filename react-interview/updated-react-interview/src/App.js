import {
    BrowserRouter as Router, Switch, Route, Redirect, Routes
} from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./components/Menu";
import Charaters from "./pages/Charaters";
import Locations from "./pages/Locations";

function App() {
    return (
        <div>
            <Router>
                <Menu/>
                <Switch>
                    <Route exact path="/">
                        <Home/>
                    </Route>
                    <Route exact path="/characters">
                        <Charaters/>
                    </Route>
                    <Route exact path="/">
                        <Locations/>
                    </Route>
                    {/* <Redirect to="/"/> */}
                    
                </Switch>
            </Router>
            {/* <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/character" element={<Charaters/>}/>
                    <Route path="/character/:id>" element={<CharatersDetails/>}/>
                </Routes>
            </BrowserRouter> */}
        </div>
    );
}

export default App;
