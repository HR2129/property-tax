import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Suspense, lazy } from "react";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Layout from "./layout/layout";
import Login from "./pages/Login";
import FrmSearchReceiptlist from "./pages/Transaction/FrmSearchReceiptlist";
import NotFound from "./pages/NotFound";
import AssessmentForm from "./pages/Assessment/AssessmentForm";

// Lazy-loaded pages
const About = lazy(() => import("./pages/About"));
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <About />
          </Suspense>

        ),
      },
      {
        path: "HomePage/Dashboard",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <Dashboard />
          </Suspense>

        ),
      },
      {
        path: "Transaction/FrmSearchReceiptlist",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <FrmSearchReceiptlist />
          </Suspense>

        ),
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "/login",
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <Login />
      </Suspense>
    ),
  },
  {
    path: "/not-found",
    element: <NotFound />,
  },
  {
    path: "/assessment-form",
    element: <AssessmentForm />,
  }
]);


function App() {

  return <RouterProvider router={router} />;
}

export default App;
