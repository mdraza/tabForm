import { useState } from "react";
import Interests from "./Interests";
import Profile from "./Profile";
import Settings from "./Settings";

const TabForm = () => {
  const [data, setData] = useState({
    name: "Muhammad Razaullah",
    age: "18",
    email: "raza@gmail.com",
    interest: ["coding"],
    theme: "dark",
  });
  const [error, setError] = useState({});

  const tabs = [
    {
      id: 0,
      name: "Profile",
      component: Profile,
      validate: () => {
        const err = {};
        if (!data.name || data.name.length < 2) {
          err.name = "Name is not valid";
        }
        if (!data.age || data.age < 18) {
          err.age = "Age is not valid";
        }
        if (!data.email || data.email.length < 2) {
          err.email = "Email is not valid";
        }

        setError(err);
        console.log(err);
        return err.name || err.age || err.email ? false : true;
      },
    },
    {
      id: 1,
      name: "Interests",
      component: Interests,
      validate: () => {
        const err = {};
        if (data.interest.length < 1) {
          err.interest = "Select atleast one interest";
        }
        setError(err);
        return err.interest ? false : true;
      },
    },
    {
      id: 2,
      name: "Settings",
      component: Settings,
      validate: () => {
        return true;
      },
    },
  ];
  console.log(error);

  const [activeTab, setActiveTab] = useState(0);
  const ActiveComponent = tabs[activeTab].component;

  const handlePrev = () => {
    if (tabs[activeTab].validate()) {
      setActiveTab((prev) => prev - 1);
    }
  };
  const handleNext = () => {
    if (tabs[activeTab].validate()) {
      setActiveTab((prev) => prev + 1);
    }
  };
  const handleSubmit = () => {
    console.log(data);
  };
  const handleTab = (id) => {
    if (tabs[activeTab].validate()) {
      setActiveTab(id);
    }
  };

  return (
    <div>
      <div className="tab-container">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`tab ${tab.id === activeTab ? "bg-tab" : ""}`}
            onClick={() => handleTab(tab.id)}
          >
            {tab.name}
          </div>
        ))}
      </div>
      <div className="tab-body">
        <ActiveComponent data={data} setData={setData} error={error} />
        <div className="btn">
          {activeTab === tabs.length - 1 && (
            <button onClick={handleSubmit}>Submit</button>
          )}
        </div>
        <div>
          {activeTab > 0 && <button onClick={handlePrev}>Prev</button>}
          {activeTab < tabs.length - 1 && (
            <button onClick={handleNext}>Next</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TabForm;
