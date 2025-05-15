export const metadata = {
  title: "Section Management",
  description: "manage all common section of the page.",
};

const Layout = ({ children }) => {
  return (
    <div className="section_managent_wrapper flex min-h-screen">{children}</div>
  );
};

export default Layout;
