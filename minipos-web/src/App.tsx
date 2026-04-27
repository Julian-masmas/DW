import { useEffect, useMemo, useState } from "react";
import "./App.css";
import {
  clearAuthSession,
  loadAuthSession,
  saveAuthSession,
  type AuthSession,
} from "./api/auth";
import { useMenuOptions } from "./api/menu.queries";
import type { MenuOption } from "./api/menu";
import SidebarMenu from "./components/SidebarMenu";
import MainLayout from "./layouts/MainLayout";
import AuthPage from "./pages/AuthPage";
import CustomersPage from "./pages/CustomersPage";
import DepartamentPage from "./pages/DepartamentPage";
import TestMenuOptionPage from "./pages/TestMenuOptionPage";

const GUEST_MENU_OPTIONS: MenuOption[] = [
  { name: "login", content: "Login" },
  { name: "register", content: "Register" },
];

function App() {
  const [authSession, setAuthSession] = useState<AuthSession | null>(() => loadAuthSession());
  const [page, setPage] = useState("login");

  const roleId = authSession?.roleId ?? null;
  const { data: roleMenuOptions = [], isLoading, isError, error } = useMenuOptions(roleId);

  const sidebarOptions = useMemo(() => {
    if (!authSession) {
      return GUEST_MENU_OPTIONS;
    }

    return [...roleMenuOptions, { name: "logout", content: "Log out" }];
  }, [authSession, roleMenuOptions]);

  useEffect(() => {
    if (authSession && isLoading) {
      return;
    }

    if (sidebarOptions.length === 0) {
      return;
    }

    const availablePages = new Set(sidebarOptions.map((option) => option.name));
    if (!availablePages.has(page)) {
      setPage(sidebarOptions[0].name);
    }
  }, [authSession, isLoading, page, sidebarOptions]);

  function handleAuthSuccess(session: AuthSession) {
    saveAuthSession(session);
    setAuthSession(session);
  }

  function handleLogout() {
    clearAuthSession();
    setAuthSession(null);
    setPage("login");
  }

  function handleMenuChange(nextPage: string) {
    if (nextPage === "logout") {
      handleLogout();
      return;
    }

    setPage(nextPage);
  }

  function renderContent() {
    if (!authSession) {
      return (
        <AuthPage
          mode={page === "register" ? "register" : "login"}
          onAuthSuccess={handleAuthSuccess}
        />
      );
    }

    switch (page) {
      case "customers":
        return <CustomersPage />;
      case "departments":
        return <DepartamentPage />;
      case "tmo":
        return <TestMenuOptionPage />;
      default:
        return (
          <div className="rounded-xl border bg-white p-6 text-slate-600">
            La opcion seleccionada no tiene una vista asociada.
          </div>
        );
    }
  }

  if (authSession && isLoading) {
    return (
      <MainLayout
        sidebar={<div className="text-sm text-slate-600">Cargando menu del rol...</div>}
        content={<div className="text-sm text-slate-600">Preparando tu espacio de trabajo...</div>}
      />
    );
  }

  if (authSession && isError) {
    return (
      <MainLayout
        sidebar={
          <SidebarMenu
            current="logout"
            onChange={handleMenuChange}
            menuOptions={[{ name: "logout", content: "Log out" }]}
          />
        }
        content={<div className="text-sm text-red-600">{String(error)}</div>}
      />
    );
  }

  return (
    <MainLayout
      sidebar={<SidebarMenu current={page} onChange={handleMenuChange} menuOptions={sidebarOptions} />}
      content={renderContent()}
    />
  );
}

export default App;
