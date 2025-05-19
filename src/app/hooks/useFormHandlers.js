import useFormFieldChange from "./useFormFeildChange";
import useHandleFormDataSubmit from "./useHandleFormDataSubmit";
import useFetchFormDataFromAPI from "./useFetchFormDataFromAPI";

const useFormHandlers = () => {
  const { handleFormDataSubmit } = useHandleFormDataSubmit();
  const { handleFormChange } = useFormFieldChange();
  const { fetchFormDataFromAPI } = useFetchFormDataFromAPI();
  return { handleFormDataSubmit, handleFormChange, fetchFormDataFromAPI };
};

export default useFormHandlers;
