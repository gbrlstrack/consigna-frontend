import { useCallback, useEffect, useState } from "react";
import { getUsers, deleteUser, createUser, updateUser, getCurrentUser } from "../services/users";

const useUsers = () => {
    const [userList, setUserList] = useState([]);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [isLoading, setIsLoading] = useState(true);
    const [totalElements, setTotalElements] = useState(0);
    const [currentUser, setCurrentUser] = useState(null);
    const [erro, setErro] = useState(null)

    const loadUsers = useCallback( () => {
        setIsLoading(true);
        getUsers(page, size)
            .then((resp) => {
                setUserList(resp.data.content);
                setTotalElements(resp.data.totalElements); 
            })
            .catch(setErro('Erro ao listar Usuarios'))
            .finally(() => setIsLoading(false));
    }, [page, size]);

    const loadCurrentUser = useCallback(() => {
        getCurrentUser()
            .then(resp => {
                setCurrentUser(resp.data);
            })
            .catch(err => console.error("Erro ao buscar usuário logado", err));
    }, []);

    useEffect(() => {
        loadUsers();
        loadCurrentUser();
    },[loadUsers, loadCurrentUser]);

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

    return { 
        userList, 
        page, 
        setPage, 
        size, 
        setSize, 
        totalElements, 
        save, 
        destroy, 
        update, 
        isLoading, 
        loadUsers, 
        currentUser, 
        erro, 
        setErro
    };

};

export default useUsers;
