import { useCallback, useEffect, useState } from "react";
import { getUsers, deleteUser, createUser, updateUser } from "../services/users";

const useUsers = () => {
    const [userList, setUserList] = useState([]);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [isLoading, setIsLoading] = useState(true);
    const [totalElements, setTotalElements] = useState(0);

    const loadUsers = useCallback( () => {
        setIsLoading(true);
        getUsers(page, size)
            .then((resp) => {
                setUserList(resp.data.content);
                setTotalElements(resp.data.totalElements); 
            })
            .finally(() => setIsLoading(false));
    }, [page, size]);

    useEffect(() => {
        loadUsers();
    },[loadUsers]);

    function save(data) {
        setIsLoading(true);
        return createUser(data)
            .then(() => loadUsers())
            .finally(() => setIsLoading(false));
    }

    function destroy(id) {
        setIsLoading(true);
        return deleteUser(id)
            .then(() => loadUsers())
            .finally(() => setIsLoading(false));
    }

    function update(id, data) {
        setIsLoading(true);
        return updateUser(id, data)
            .then(() => loadUsers())
            .finally(() => setIsLoading(false));
    }

    return { userList, page, setPage, size, setSize, totalElements, save, destroy, update, isLoading, loadUsers };

};

export default useUsers;
