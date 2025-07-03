import dynamic from "next/dynamic";
import LoadingSvg from "@/app/_components/LoadingSvg";
const AllPopularTagClient = dynamic(
  () => import("@/app/_components/AllPages/AllPopularTagClient"),
  {
    loading: () => <LoadingSvg />,
    ssr: false,
  }
);

const page = () => {
  return (
    <div>
      <AllPopularTagClient />
    </div>
  );
};

export default page;
