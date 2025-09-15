import { useEffect, useState } from "react";
import { getUsers, deleteUser, createUser, updateUser } from "../services/users";

const useUsers = () => {
    const [userList, setUserList] = useState();
    const [isLoading, setIsLoading] = useState(true);
    const [shouldReload, setShouldReload] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        getUsers()
            .then((response) => setUserList(response.data))
            .finally(() => setIsLoading(false));
    }, [shouldReload]);

    function save(data) {
        setIsLoading(true);
        createUser(data)
            .then(() => setShouldReload(prev => !prev))
            .finally(() => setIsLoading(false));
    }

    function destroy(id) {
        setIsLoading(true);
        deleteUser(id)
            .then(() => {
                setShouldReload(prev => !prev)
            })
            .finally(() => setIsLoading(false));
    }

    function update(id, data) {
        setIsLoading(true);
        updateUser(id, data)
            .then(() => setShouldReload(prev => !prev))
            .finally(() => setIsLoading(false));
    }

    return { userList, save, destroy, update, isLoading };
};

export default useUsers;