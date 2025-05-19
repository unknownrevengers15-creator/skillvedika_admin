import { toast } from "react-hot-toast";
import { fetchWithAuthFormdata } from "../_services/config";
import { useRouter } from "next/navigation";

const useHandleFormDataSubmit = () => {
  const router = useRouter();
  const handleFormDataSubmit = async ({
    event,
    API_PATH,
    FORM_OBJECT,
    LOADING_MSG = "Saving....",
    fetchUpdatedDataFromAPI,
    isRouterRequired,
    routerPath,
    isRefetchRequired,
  }) => {
    event.preventDefault();
    const formData = new FormData();
    const {
      id: _id,
      created_at: _created_at,
      updated_at: _updated_at,
      ...rest
    } = FORM_OBJECT;
    Object.entries(rest).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const loadingToast = toast.loading(LOADING_MSG);
    try {
      const response = await fetchWithAuthFormdata(API_PATH, {
        method: "POST",
        body: formData,
      });

      if (response.status === true) {
        toast.success(response.message, { id: loadingToast });
        if (isRouterRequired) {
          router.push(routerPath);
        }
        if (isRefetchRequired) {
          fetchUpdatedDataFromAPI();
        }
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      console.error(error);
      toast.error("Network request error", { id: loadingToast });
    }
  };

  return { handleFormDataSubmit };
};

export default useHandleFormDataSubmit;
