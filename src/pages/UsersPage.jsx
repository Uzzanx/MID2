import React, { useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import UserCard from "../components/UserCard/UserCard";
import UserForm from "../components/UserForm/UserForm";
import "./UsersPage.css"

const UsersPage = () => {
  const { users, setUsers, loading, setLoading, error, setError } = useContext(UserContext);
  const { data, loading: fetchLoading, error: fetchError } = useFetch("https://dummyjson.com/users");
  const [search, setSearch] = React.useState("");
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (data) setUsers(data.users);
    setLoading(fetchLoading);
    setError(fetchError);
  }, [data, fetchLoading, fetchError, setUsers, setLoading, setError]);

  const filteredUsers = users.filter((user) =>
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div>
      <UserForm />
      <input
        className="search"
        type="text"
        placeholder="поиск полььзователя"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && filteredUsers.length === 0 && <p>Пользователь не не найден</p>}
      <div>
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UsersPage;