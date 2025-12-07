import { I18nProvider } from "@/locales/i18n.tsx";
import { RouterProvider } from "react-router-dom";
import { routers } from "@/routes/routers";

function App() {
  return (
    <I18nProvider>
      <RouterProvider router={routers} />
    </I18nProvider>
  );
}

export default App;
