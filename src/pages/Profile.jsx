import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

function Profile() {
  const [inpValue, setInputValue] = useState("");
  const fetchUsers = async () => {
    console.log("Fetching users in Profile...");
    const reponse = await fetch(
      `https://jsonplaceholder.typicode.com/users/${inpValue}`,
    );
    return reponse.json();
  };
  const {
    data: user = [],
    isLoading,
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: ["user", inpValue],
    queryFn: fetchUsers,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
  return (
    <div>
      <h2>Fetch users</h2>
      <input
        type="text"
        value={inpValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      {isFetching && <p>Data fetching...</p>}
      <p>{user.name}</p>
    </div>
  );
}

export default Profile;
