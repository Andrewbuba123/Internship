import Layout from "../Layout/Layout";
import MedicationList from "../MedicationList/MedicationList";
import { medications } from "../../data/medications";
import { Route, Routes } from "react-router-dom";
import Header from "../Header/Header";
import HomePage from "../HomePage/HomePage";
import DocumentationPage from "../DocumentationPage/DocumentationPage";
import MedicationPage from "../DocumentationPage/MedicationPage";
import TablesPage from "../TablesPage/TablesPage";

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

      <Route
        path="/"
        element={
          <Layout>
            <HomePage />
          </Layout>
        }
      ></Route>

      <Route
        path="/documentation"
        element={
          <Layout>
            <DocumentationPage />
          </Layout>
        }
      ></Route>

      <Route
        path="/documentation/:id"
        element={
          <Layout>
            <MedicationPage />
          </Layout>
        }
      />

      <Route
        path="/tables"
        element={
          <Layout>
            <TablesPage />
          </Layout>
        }
      />
    </Routes>
  );
}
