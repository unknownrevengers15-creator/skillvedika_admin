import dynamic from "next/dynamic";
import LoadingSvg from "@/app/_components/LoadingSvg";
const AllCourseReviewsClient = dynamic(
  () => import("@/app/_components/AllPages/AllCourseReviewsClient"),
  {
    ssr: false,
    loading: () => <LoadingSvg />,
  }
);
const page = () => {
  return (
    <>
      <AllCourseReviewsClient />
    </>
  );
};

export default page;
