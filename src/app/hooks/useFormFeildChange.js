const useFormFieldChange = () => {
  const handleFormChange = (event, setter, state) => {
    const { name, value } = event.target;
    setter({
      ...state,
      [name]: value,
    });
  };
  return { handleFormChange };
};

export default useFormFieldChange;
