import styles from "./StudentTabs.module.css";

const tabs = [

  {
    id:"overview",
    label:"Overview"
  },

  {
    id:"applications",
    label:"Applications"
  },

  {
    id:"documents",
    label:"Documents"
  },

  {
    id:"notes",
    label:"Notes"
  },

  {
    id:"timeline",
    label:"Timeline"
  }

];

const StudentTabs = ({
  activeTab,
  setActiveTab
}) => {

  return (

    <div className={styles.tabs}>

      {tabs.map(tab=>(

        <button

          key={tab.id}

          className={
            activeTab===tab.id
            ? styles.active
            : ""
          }

          onClick={()=>
            setActiveTab(tab.id)
          }

        >

          {tab.label}

        </button>

      ))}

    </div>

  );

};

export default StudentTabs;