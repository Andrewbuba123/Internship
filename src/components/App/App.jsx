import Layout from "../Layout/Layout";
import MedicationList from "../MedicationList/MedicationList";
import { medications } from "../../data/medications";
import { Route, Routes } from "react-router-dom";
import Header from "../Header/Header";

export default function App() {
  return (
    <Routes>
      <Route
        path="/process"
        element={
          <Layout>
            <MedicationList medications={medications} />
          </Layout>
        }
      ></Route>

      <Route path="/" element={<Header></Header>}></Route>
    </Routes>
  );
}
