const Settings = ({ data, setData }) => {
  const { theme } = data;

  const handleData = (e) => {
    setData((prevState) => ({
      ...prevState,
      theme: e.target.value,
    }));
  };

  return (
    <div>
      <div>
        <label>
          <input
            type="radio"
            value="dark"
            checked={theme === "dark"}
            onChange={handleData}
          />{" "}
          Dark
        </label>
      </div>
      <div>
        <label>
          <input
            type="radio"
            value="light"
            checked={theme === "light"}
            onChange={handleData}
          />{" "}
          Light
        </label>
      </div>
    </div>
  );
};

export default Settings;
