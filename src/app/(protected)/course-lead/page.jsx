import dynamic from "next/dynamic";
import LoadingSvg from "@/app/_components/LoadingSvg";
const AllCourseLeadsClient = dynamic(
  () => import("@/app/_components/AllPages/AllCourseLeadsClient"),
  {
    ssr: false,
    loading: () => <LoadingSvg />,
  }
);

const page = () => {
  return (
    <div>
      <AllCourseLeadsClient />
    </div>
  );
};

export default page;
