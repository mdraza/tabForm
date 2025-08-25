const Interests = ({ data, setData, error }) => {
  const { interest } = data;

  const handleData = (e) => {
    // const alreadyChecked = interest.includes(e.target.name);
    setData((prevData) => ({
      ...prevData,
      interest: e.target.checked
        ? [...prevData.interest, e.target.value]
        : prevData.interest.filter((int) => int !== e.target.value),
    }));
  };
  console.log(interest);

  return (
    <div>
      <div>
        <label>
          <input
            type="checkbox"
            value="reading"
            checked={interest.includes("reading")}
            onChange={handleData}
          />{" "}
          Reading
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            value="riding"
            checked={interest.includes("riding")}
            onChange={handleData}
          />{" "}
          Riding
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            value="coding"
            checked={interest.includes("coding")}
            onChange={handleData}
          />{" "}
          Coding
        </label>
      </div>
      {error.interest && <span className="error">{error.interest}</span>}
    </div>
  );
};

export default Interests;
