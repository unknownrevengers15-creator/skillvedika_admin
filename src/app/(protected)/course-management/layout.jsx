export const metadata = {
  title: "Course Management",
  description: "manage all courses.",
};

const Layout = ({ children }) => {
  return (
    <div className="course_managent_wrapper flex min-h-screen">{children}</div>
  );
};

export default Layout;
