import dynamic from "next/dynamic";
import LoadingSvg from "@/app/_components/LoadingSvg";
const AllBlogClient = dynamic(
  () => import("../../../_components/AllPages/AllBlogClient"),
  {
    ssr: false,
    loading: () => <LoadingSvg />,
  }
);

const page = () => {
  return (
    <>
      <AllBlogClient />
    </>
  );
};

export default page;
