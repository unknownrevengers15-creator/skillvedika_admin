import dynamic from "next/dynamic";
import LoadingSvg from "@/app/_components/LoadingSvg";
const AllCourseFAQClient = dynamic(
  () => import("../../../_components/AllPages/AllCourseFAQClient"),
  {
    ssr: false,
    loading: () => <LoadingSvg />,
  }
);
const page = () => {
  return (
    <>
      <AllCourseFAQClient />
    </>
  );
};

export default page;
