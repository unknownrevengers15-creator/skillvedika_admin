import dynamic from "next/dynamic";
import LoadingSvg from "@/app/_components/LoadingSvg";
const AllCoursesClient = dynamic(
  () => import("@/app/_components/AllPages/AllCoursesClient"),
  {
    loading: () => <LoadingSvg />,
    ssr: false,
  }
);
const page = () => {
  return (
    <>
      <AllCoursesClient />
    </>
  );
};

export default page;
