export const metadata = {
    title: "Pages  Management",
    description: "Manage all pages",
};

const Layout = ({ children }) => {
    return (
        <div className="page_managent_wrapper flex min-h-screen">
            {children}
        </div>
    );
};

export default Layout;
