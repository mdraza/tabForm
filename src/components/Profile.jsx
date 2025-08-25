const Profile = ({ data, setData, error }) => {
  const { name, age, email } = data;

  const handleData = (e, item) => {
    setData((prevData) => ({
      ...prevData,
      [item]: e.target.value,
    }));
  };

  return (
    <div>
      <div>
        <label>Name: </label>
        <input
          type="text"
          value={name}
          onChange={(e) => handleData(e, "name")}
        />
        {error.name && <span className="error">{error.name}</span>}
      </div>
      <div>
        <label>Age: </label>
        <input
          type="number"
          value={age}
          onChange={(e) => handleData(e, "age")}
        />
        {error.age && <span className="error">{error.age}</span>}
      </div>
      <div>
        <label>Email: </label>
        <input
          type="email"
          value={email}
          onChange={(e) => handleData(e, "email")}
        />
        {error.email && <span className="error">{error.email}</span>}
      </div>
    </div>
  );
};

export default Profile;
