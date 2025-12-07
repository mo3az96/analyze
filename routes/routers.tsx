import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { paths } from "@/routes/paths";
import { SuspenseWrapper } from "@/components";

// Lazy load components
const AuthLayout = lazy(() => import("../layouts/AuthLayout"));
const DashboardLayout = lazy(() => import("../layouts/DashboardLayout"));
const SignIn = lazy(() => import("../pages/auth/SignIn/SignIn"));
const ResetPassword = lazy(
  () => import("../pages/auth/ResetPassword/ResetPassword")
);
const CreateNewPassword = lazy(
  () => import("../pages/auth/CreateNewPassword/CreateNewPassword")
);
const Dashboard = lazy(() => import("../pages/dashboard/Dashboard"));

const ProductsListPage = lazy(() => import("../pages/dashboard/Products/List"));
const ProductsDetailsPage = lazy(() => import("../pages/dashboard/Products/Details"));
const ProductsCreatePage = lazy(() => import("../pages/dashboard/Products/Create"));
const CategoriesListPage = lazy(() => import("../pages/dashboard/Categories/List"));
const CategoriesDetailsPage = lazy(() => import("../pages/dashboard/Categories/Details"));
const UsersListPage = lazy(() => import("../pages/dashboard/Users/List"));
const UsersDetailsPage = lazy(() => import("../pages/dashboard/Users/Details"));
const PlacesListPage = lazy(() => import("../pages/dashboard/Places/List"));
const PlacesDetailsPage = lazy(() => import("../pages/dashboard/Places/Details"));
const TechnicalSupportListPage = lazy(() => import("../pages/dashboard/TechnicalSupport/List"));
const TechnicalSupportDetailsPage = lazy(() => import("../pages/dashboard/TechnicalSupport/Details"));
const SettingsPage = lazy(() => import("../pages/dashboard/Settings"));
export const routers = createBrowserRouter([
  {
    path: paths.home,
    element: <Navigate to={paths.auth.signIn} />,
  },
  {
    path: paths.auth.root,
    element: (
      <SuspenseWrapper>
        <AuthLayout />
      </SuspenseWrapper>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={paths.auth.signIn} replace />,
      },
      {
        path: "sign-in",
        element: <SignIn />,
      },
      {
        path: "reset-password",
        element: <ResetPassword />,
      },
      {
        path: "create-new-password",
        element: <CreateNewPassword />,
      },
    ],
  },
  {
    path: paths.dashboard.root,
    element: (
      <SuspenseWrapper>
        <DashboardLayout />
      </SuspenseWrapper>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: paths.dashboard.products.root,
        children: [
          {
            index: true,
            element: <ProductsListPage />,
          },
          {
            path: paths.dashboard.products.view(":id"),
            element: <ProductsDetailsPage />,
          },
          {
            path: paths.dashboard.products.create,
            element: <ProductsCreatePage />,
          },
        ],
      },
      {
        path: paths.dashboard.categories.root,
        children: [
          {
            index: true,
            element: <CategoriesListPage />,
          },
          {
            path: paths.dashboard.categories.view(":id"),
            element: <CategoriesDetailsPage />,
          },
        ],
      },
      {
        path: paths.dashboard.users.root,
        children: [
          {
            index: true,
            element: <UsersListPage />,
          },
          {
            path: paths.dashboard.users.view(":id"),
            element: <UsersDetailsPage />,
          },
        ],
      },
      {
        path: paths.dashboard.places.root,
        children: [
          {
            index: true,
            element: <PlacesListPage />,
          },
          {
            path: paths.dashboard.places.view(":id"),
            element: <PlacesDetailsPage />,
          },
        ],
      },
      {
        path: paths.dashboard.technicalSupport.root,
        children: [
          {
            index: true,
            element: <TechnicalSupportListPage />,
          },
          {
            path: paths.dashboard.technicalSupport.view(":id"),
            element: <TechnicalSupportDetailsPage />,
          },
        ],
      },
      {
        path: paths.dashboard.settings.root,
        children: [
          {
            index: true,
            element: <SettingsPage />,
          },
        ],
      },
    ],
  },
]);
