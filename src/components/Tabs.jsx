import "./components.css";

function Tabs(props) {
  const tabs = ["All", "Open", "Completed"];
  return (
    <nav className="flex gap-4 mt-10 flex-wrap">
      {tabs.map((tab, tabIndex) => {
        let numOfTasks;

        if (tab === "All") numOfTasks = props.todos.length;
        else if (tab === "Completed")
          numOfTasks = props.todos.filter((ele) => ele.completed).length;
        else numOfTasks = props.todos.filter((ele) => !ele.completed).length;
        return (
          <button
            className={
              "border-teal-400 border-2 px-5 py-2 text-white rounded  shadow-teal-400 " +
              (tab === props.activeTab ? "bg-teal-500 transition-colors border-teal-900 duration-200" : "")
            }
            key={tabIndex}
            onClick={(e) => props.setTab(tab)}
          >
            {tab}
            <span
              className={
                "bg-teal-500  px-1.5 rounded ml-4 " +
                (tab === props.activeTab ? "bg-teal-900 transition-colors" : "")
              }
            >
              {numOfTasks}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default Tabs;
