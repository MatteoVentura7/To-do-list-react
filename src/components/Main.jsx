import AddForm from "./AddForm";
import ToDoList from "./ToDoList";

const Main = () => {
  return (
    <>
      <AddForm onSubmit={(value) => alert(value)} />
      <ToDoList/>  
    </>
  );
};

export default Main;
