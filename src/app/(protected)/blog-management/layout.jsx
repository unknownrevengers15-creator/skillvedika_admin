export const metadata = {
  title: "Blog Management",
  description: "manage all blogs.",
};

const Layout = ({ children }) => {
  return (
    <div className="blog_managent_wrapper flex min-h-screen">{children}</div>
  );
};

export default Layout;
