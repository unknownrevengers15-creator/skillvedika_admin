import toast from "react-hot-toast";
import { fetchWithAuth } from "../_services/config";

const useFetchFormDataFromAPI = () => {
  const fetchFormDataFromAPI = async (setterLoading, API_PATH, setterForm) => {
    setterLoading(true);
    try {
      const response = await fetchWithAuth(API_PATH, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status) {
        setterForm(response.data);
      } else {
        toast.error(response.message);
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.log(err);
    } finally {
      setterLoading(false);
    }
  };
  return { fetchFormDataFromAPI };
};
export default useFetchFormDataFromAPI;
