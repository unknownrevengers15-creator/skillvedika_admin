import MainLayout from "../_components/MainLayout";

export const metadata = {
  title: "Super Admin",
  description: "Super Admin Dashboard",
};

const Layout = ({ children }) => {
  return (
    <MainLayout children={children} />
  );
};

export default Layout;
