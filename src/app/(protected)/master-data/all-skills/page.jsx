import dynamic from "next/dynamic";
import LoadingSvg from "@/app/_components/LoadingSvg";
const AllSkillClient = dynamic(
  () => import("@/app/_components/AllPages/AllSkillClient"),
  {
    loading: () => <LoadingSvg />,
    ssr: false,
  }
);
const page = () => {
  return (
    <>
      <AllSkillClient />
    </>
  );
};

export default page;
