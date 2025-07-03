import dynamic from "next/dynamic";
import LoadingSvg from "@/app/_components/LoadingSvg";
const AllCategoryClient = dynamic(
  () => import("@/app/_components/AllPages/AllCategoryClient"),
  {
    loading: () => <LoadingSvg />,
    ssr: false,
  }
);

const page = () => {
  return (
    <div>
      <AllCategoryClient />
    </div>
  );
};

export default page;
