import Router from "../Router/router";
import Navbar from "./navbar";
import { BrowserRouter } from "react-router-dom";

export default function Dashboard() {
    return (
        <BrowserRouter>
            <Navbar />
            <Router />
        </BrowserRouter>
    )
}